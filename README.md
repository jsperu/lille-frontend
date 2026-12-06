# Nuxt Content Starter

Refonte lille-frontend - nuxt generate

Look at the [Nuxt Content documentation](https://content.nuxt.com) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## CI & Coolify

GitHub Actions (`.github/workflows/ci.yml`) runs on pull requests and pushes to `main`:

```bash
npm ci
npx nuxt prepare
npm run lint
npm run test
npm run build
```

Production on Coolify uses the root `Dockerfile` (`NITRO_PRESET=node-server`, port `3000`). After CI succeeds on `main`, the workflow can call a Coolify deploy webhook.

Required GitHub Actions secrets and Coolify UI steps: [.github/DEPLOY.md](.github/DEPLOY.md).
