# VivaWorkbench API. Build from the repository root (the npm workspaces share one lockfile):
#   docker build -f vivaworkbench-api/Dockerfile -t vivaworkbench-api .
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY vivaworkbench-api/package.json vivaworkbench-api/
RUN npm ci --workspace @vivaworkbench/api --include-workspace-root=false --no-audit --no-fund
COPY vivaworkbench-api/tsconfig.json vivaworkbench-api/
COPY vivaworkbench-api/src vivaworkbench-api/src
RUN npm run build --workspace @vivaworkbench/api

FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4000
WORKDIR /app
COPY package.json package-lock.json ./
COPY vivaworkbench-api/package.json vivaworkbench-api/
RUN npm ci --workspace @vivaworkbench/api --include-workspace-root=false --omit=dev --no-audit --no-fund && npm cache clean --force
COPY --from=build /app/vivaworkbench-api/dist vivaworkbench-api/dist
COPY vivaworkbench-api/drizzle vivaworkbench-api/drizzle
COPY vivaworkbench-api/docker-entrypoint.sh vivaworkbench-api/docker-entrypoint.sh
RUN chmod +x vivaworkbench-api/docker-entrypoint.sh && chown -R node:node /app
USER node
WORKDIR /app/vivaworkbench-api
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||4000)+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["./docker-entrypoint.sh"]
