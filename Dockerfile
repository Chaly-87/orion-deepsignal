# ORION DeepSignal — backend (autonomous Solana research agent, paper-only)
# Multi-stage build; runtime image contains no build tools and no credentials.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.json ./
RUN npm ci
COPY src ./src
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS runtime
ENV NODE_ENV=production \
    PORT=8790 \
    SCAN_INTERVAL_MS=300000 \
    DATA_DIR=/app/data \
    EVIDENCE_DIR=/app/evidence
WORKDIR /app
RUN addgroup -S deepsignal && adduser -S deepsignal -G deepsignal \
 && mkdir -p /app/data /app/evidence && chown -R deepsignal:deepsignal /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER deepsignal
EXPOSE 8790
VOLUME ["/app/data", "/app/evidence"]
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8790/api/health || exit 1
# No secrets are baked in. COINGECKO_API_KEY (optional, Analyst) is injected
# at runtime via the orchestrator's secret store / a root-only env file.
CMD ["node", "dist/index.js", "serve"]
