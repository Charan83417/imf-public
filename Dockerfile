# Build from the repository root:
#   docker build -f apps/public_web/Dockerfile \
#     --build-arg NEXT_PUBLIC_API_BASE_URL=http://localhost:3000 \
#     --build-arg NEXT_PUBLIC_SITE_URL=http://localhost:3002 .
FROM node:22-alpine AS build
WORKDIR /repo
RUN apk add --no-cache libc6-compat && npm install -g npm@11

COPY package.json package-lock.json tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/operations_web/package.json apps/operations_web/package.json
COPY apps/public_web/package.json apps/public_web/package.json
COPY packages/api-contracts/package.json packages/api-contracts/package.json
COPY packages/config/package.json packages/config/package.json
COPY packages/test-fixtures/package.json packages/test-fixtures/package.json

ARG NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3002
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL

RUN npm ci --workspace @mfp/public-web

COPY apps/public_web apps/public_web
COPY packages packages
RUN npm run build -w @mfp/public-web

FROM node:22-alpine AS runtime
ENV NODE_ENV=production
ENV PORT=3002
ENV HOSTNAME=0.0.0.0
WORKDIR /app
RUN apk add --no-cache libc6-compat && apk upgrade --no-cache

# Next.js standalone server and traced dependencies.
COPY --from=build --chown=node:node /repo/apps/public_web/.next/standalone ./
COPY --from=build --chown=node:node /repo/apps/public_web/.next/static apps/public_web/.next/static
COPY --from=build --chown=node:node /repo/apps/public_web/public apps/public_web/public

USER node
EXPOSE 3002
CMD ["node", "apps/public_web/server.js"]
