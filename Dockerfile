# specific version of deno to make vite working
FROM denoland/deno:2.7.11

WORKDIR /app

COPY . .

RUN deno install --entrypoint vendor/honovel/framework/src/hono/run-server.ts

# add env variables for deno
ENV APP_ENV=production
ENV APP_DEBUG=false


CMD ["deno", "run", "-A", "vendor/honovel/framework/src/hono/run-server.ts"]
