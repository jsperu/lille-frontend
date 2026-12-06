# Coolify / Node hosting for Nuxt 4 (Nitro node-server)
# Overrides nuxt.config nitro.preset (vercel) at image build time.

FROM node:22-bookworm-slim AS deps
WORKDIR /app

# node-gyp / better-sqlite3 need a compiler toolchain on slim images.
# Runtime stage stays slim: only .output is copied (native Node SQLite via Nuxt Content).
RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json .npmrc ./
RUN npm ci --prefer-offline --no-audit

FROM deps AS build
WORKDIR /app
COPY . .
ENV NITRO_PRESET=node-server
RUN npm run build

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
ENV NITRO_HOST=0.0.0.0
ENV NITRO_PORT=3000

COPY --from=build /app/.output ./.output

EXPOSE 3000
USER node
CMD ["node", ".output/server/index.mjs"]
