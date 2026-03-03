# ---------------------
# Stage 1: Builder
# ---------------------
FROM node:20-alpine AS builder
WORKDIR /app

RUN corepack enable
RUN corepack prepare pnpm@10.30.3 --activate

# Copy root files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./

# Copy package.json first for caching
COPY web_api/package.json web_api/

# Install deps
ENV CI=true
RUN pnpm install --frozen-lockfile

# Copy full repo
COPY . .

# Generate prisma client
RUN pnpm --filter @cartly/web_api exec prisma generate

# Build NestJS
RUN pnpm --filter @cartly/web_api build

# Prune to production deps only
RUN pnpm --filter @cartly/web_api deploy --prod /prod/web_api

# ---------------------
# Stage 2: Runner
# ---------------------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN corepack enable
RUN corepack prepare pnpm@10.30.3 --activate

# Copy only production-ready app
COPY --from=builder /prod/web_api ./

EXPOSE 3000

CMD sh -c "pnpm exec prisma migrate deploy && pnpm exec ts-node scripts/seed-users.ts && node dist/main.js"
