# --- STAGE 1: BUILDER (Compile TypeScript & Generate Prisma) ---
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
RUN npx prisma generate

COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN npm run build


# --- STAGE 2: RUNNER (Image Produksi yang Ringan) ---
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
# Install hanya production dependencies + prisma CLI global v6.19.3
RUN npm ci --omit=dev && npm install -g prisma@6.19.3

# Copy Prisma schema & hasil generate client dari stage builder
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma

# Copy hasil compile JS (dist/) dan dokumentasi Swagger (docs/openapi.yaml)
COPY --from=builder /app/dist ./dist
COPY docs ./docs

EXPOSE 5000

# Jalankan migrasi otomatis saat container nyala, lalu start server!
CMD ["sh", "-c", "prisma migrate deploy && node dist/server.js"]