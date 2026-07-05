# syntax=docker/dockerfile:1
# ---- Dockerfile cho FE (Next.js 16, standalone output) ----

FROM node:24-alpine AS base

# 1. Cài dependencies (cache theo lockfile)
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2. Build production
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# 3. Runner — image gọn, chỉ chứa output standalone
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Chạy bằng user không phải root cho an toàn
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# public + static phải copy thủ công khi dùng standalone
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
CMD ["node", "server.js"]
