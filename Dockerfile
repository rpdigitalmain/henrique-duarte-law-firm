FROM node:24-bookworm-slim AS frontend
WORKDIR /build

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public/ ./public/
COPY src/ ./src/
ARG VITE_CMS_API_URL=/cms-api
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime
ENV CMS_UPSTREAM_URL=http://host.docker.internal:8081/wp-json/wp/v2 \
    CMS_CACHE_TTL=60s \
    CMS_DNS_RESOLVER=127.0.0.11 \
    NGINX_ENVSUBST_FILTER=^CMS_
COPY nginx.conf /etc/nginx/templates/default.conf.template
COPY --from=frontend /build/dist/ /usr/share/nginx/html/
EXPOSE 8080
