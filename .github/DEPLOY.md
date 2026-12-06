# Coolify deploy setup

GitHub Actions runs lint, tests, and build on pull requests and on pushes to `main`. After a successful `main` push, the workflow can trigger a Coolify deploy via webhook.

## GitHub secrets

Set these in **Settings → Secrets and variables → Actions** (never commit real values):

| Secret | Required | Description |
| --- | --- | --- |
| `COOLIFY_WEBHOOK_URL` | Yes (for auto-deploy) | Deploy webhook URL from Coolify (Application → Webhooks / Deploy). Treat the full URL as secret if it embeds a token. |
| `COOLIFY_TOKEN` | Optional | Coolify API token (`Bearer`) when the webhook endpoint requires Authorization. Leave unset if the webhook URL alone is enough. |

If `COOLIFY_WEBHOOK_URL` is missing, CI still passes and the deploy job skips the webhook call.

## Coolify application

1. Create a new **Application** (or Docker build) pointing at `jsperu/lille-frontend`.
2. Build pack: **Dockerfile** (repo root). The image builds with `NITRO_PRESET=node-server` and starts `node .output/server/index.mjs`.
3. Port: **3000** (container exposes `3000`; Coolify should map that publicly).
4. Optional env vars in Coolify (not GitHub): `NUXT_PUBLIC_SITE_URL`, or other runtime config you need in production.
5. Copy the **Deploy webhook** URL into GitHub secret `COOLIFY_WEBHOOK_URL`.
6. Preferred flow: Coolify builds from git **or** GitHub triggers redeploy after green CI. Avoid putting deploy tokens in the repository.
7. Keep auto-deploy-on-push in Coolify **off** if GitHub Actions should be the only deploy trigger (prevents double deploys).

## Local image smoke check

```bash
docker build -t lille-frontend:local .
docker run --rm -p 3000:3000 lille-frontend:local
```

## Notes

- `nuxt.config.ts` still defaults Nitro to the `vercel` preset for other hosts. CI and the Dockerfile override with `NITRO_PRESET=node-server` for Coolify.
- Existing `.gitlab-ci.yml` is unchanged; GitHub Actions is the path for this GitHub remote.
