# ── Estágio de build ──────────────────────────────────────────────────────────
FROM node:24-alpine AS builder

WORKDIR /app

# Copia apenas os manifests para aproveitar cache de camadas
COPY package*.json ./
RUN npm ci --omit=dev

# ── Imagem final ──────────────────────────────────────────────────────────────
FROM node:24-alpine

WORKDIR /app

# Copia dependências instaladas no estágio anterior
COPY --from=builder /app/node_modules ./node_modules

# Copia o restante do código
COPY . .

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "src/server.js"]
