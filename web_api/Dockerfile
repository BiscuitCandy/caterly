# ---------------------
# Stage 1: Builder
# ---------------------
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Enable corepack & pnpm
RUN corepack enable \
 && corepack prepare pnpm@10.30.3 --activate

# Copy root files for caching
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY web_api/package.json web_api/

# Install all dependencies
ENV CI=true
RUN pnpm install --frozen-lockfile

# Copy the rest of the repo
COPY . .

# Generate Prisma client
RUN pnpm --filter ./web_api exec prisma generate

# Build NestJS app
RUN pnpm --filter ./web_api build

# ---------------------
# Stage 2: Runner
# ---------------------
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

# Enable corepack & pnpm
RUN corepack enable \
 && corepack prepare pnpm@10.30.3 --activate

# Copy production-ready or debug app
COPY --from=builder /app/web_api ./

# Expose port
EXPOSE 3000

# Run migrations, seed, and start app
CMD sh -c "pnpm exec prisma migrate deploy && pnpm exec ts-node scripts/seed-users.ts && node dist/main.js"
