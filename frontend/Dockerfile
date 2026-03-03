# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm@10.30.3
RUN corepack enable
RUN corepack prepare pnpm@10.30.3 --activate

# Copy monorepo files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./

# Copy frontend app package.json
COPY frontend/package.json ./frontend/

# Copy all files
COPY . .

# Install all dependencies (workspace-aware)
ENV CI=true
RUN pnpm install --frozen-lockfile

# Build the frontend (workspace-aware)
RUN pnpm --filter @caterly/frontend build

# Stage 2: Production
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Install pnpm in runner
RUN npm install -g pnpm@10.30.3
RUN corepack enable
RUN corepack prepare pnpm@10.30.3 --activate

# Copy only frontend files and build output
COPY --from=builder /app/frontend/.next ./.next
COPY --from=builder /app/frontend/public ./public
COPY --from=builder /app/frontend/package.json ./package.json

# Install only production deps for frontend
RUN pnpm install --prod

EXPOSE 3001

# Start Next.js in production
CMD ["pnpm", "start"]
