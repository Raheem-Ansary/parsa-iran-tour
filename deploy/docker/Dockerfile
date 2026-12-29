FROM node:24.24.0-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
ADD --chown=0:0 preview.tar.gz ./
COPY check-preview.mjs /opt/check-preview.mjs
COPY health.mjs /opt/health.mjs
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD ["node", "/opt/health.mjs"]
CMD ["node", "server.js"]
