# Next.js is a build tool here; the deployed image contains no Node.js or React runtime.
FROM node:26-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine AS runner
COPY deploy/nginx.conf /etc/nginx/nginx.conf
COPY --from=builder /app/out /usr/share/nginx/html
# 앱 신고를 쌓는 곳 (운영에서는 이름 있는 볼륨을 붙여 배포해도 남게: deploy/compose.production.yml)
RUN mkdir -p /var/log/reports && chown nginx:nginx /var/log/reports && printf 'ok\n' > /etc/nginx/report-ok.txt && : > /etc/nginx/reports.htpasswd
USER nginx
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
ENTRYPOINT ["nginx"]
CMD ["-g", "daemon off;"]
