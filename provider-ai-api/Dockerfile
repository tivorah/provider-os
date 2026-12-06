# VivaWorkbench API. Build from the repository root (the npm workspaces share one lockfile):
#   docker build -f provider-ai-api/Dockerfile -t vivaworkbench-api .
FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY provider-ai-api/package.json provider-ai-api/
RUN npm ci --workspace @provider-ai/api --include-workspace-root=false --no-audit --no-fund
COPY provider-ai-api/tsconfig.json provider-ai-api/
COPY provider-ai-api/src provider-ai-api/src
RUN npm run build --workspace @provider-ai/api

FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4000
WORKDIR /app
COPY package.json package-lock.json ./
COPY provider-ai-api/package.json provider-ai-api/
RUN npm ci --workspace @provider-ai/api --include-workspace-root=false --omit=dev --no-audit --no-fund && npm cache clean --force
COPY --from=build /app/provider-ai-api/dist provider-ai-api/dist
COPY provider-ai-api/drizzle provider-ai-api/drizzle
COPY provider-ai-api/docker-entrypoint.sh provider-ai-api/docker-entrypoint.sh
RUN chmod +x provider-ai-api/docker-entrypoint.sh && chown -R node:node /app
USER node
WORKDIR /app/provider-ai-api
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||4000)+'/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
ENTRYPOINT ["./docker-entrypoint.sh"]
