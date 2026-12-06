FROM node:22-alpine

ENV NODE_ENV=production \
    PORT=3000

WORKDIR /app

RUN apk upgrade --no-cache \
 && addgroup -S appgroup \
 && adduser -S appuser -G appgroup

COPY package.json ./
COPY server.js ./

USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/healthz').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["node", "server.js"]
