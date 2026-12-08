# VivaWorkbench web app. Build from the repository root (the npm workspaces share one lockfile):
#   docker build -f vivaworkbench-web/Dockerfile --build-arg VITE_API_URL=https://api.vivaworkbench.com -t vivaworkbench-web .
# VITE_* values are baked in at build time, so set them as build variables in Coolify.
FROM node:22-bookworm-slim AS build
ARG VITE_API_URL
ARG VITE_DATA_MODE=api
ENV VITE_API_URL=$VITE_API_URL VITE_DATA_MODE=$VITE_DATA_MODE
WORKDIR /app
COPY package.json package-lock.json ./
COPY vivaworkbench-web/package.json vivaworkbench-web/
RUN npm ci --workspace @vivaworkbench/web --include-workspace-root=false --no-audit --no-fund
COPY vivaworkbench-web vivaworkbench-web
RUN test -n "$VITE_API_URL" || (echo "VITE_API_URL build variable is required (the API's public address)" && exit 1)
RUN npm run build --workspace @vivaworkbench/web

FROM nginx:1.27-alpine AS runtime
COPY vivaworkbench-web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/vivaworkbench-web/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
