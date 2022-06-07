FROM node:18.2.0-alpine3.14 as builder

WORKDIR /app

COPY ["package.json", "pnpm-lock.yaml", "./"]

RUN corepack enable && pnpm i

COPY . .

RUN pnpm build

FROM node:18.2.0-alpine3.14

ENV NODE_ENV=production

WORKDIR /app

COPY ["package.json", "pnpm-lock.yaml", "./"]

RUN corepack enable && pnpm i

COPY --from=builder /app/build /app/build
COPY --from=builder /app/public /app/public

CMD ["pnpm", "start"]

# FROM node:18-alpine3.14 as base

# ENV NODE_ENV production

# FROM base as deps

# WORKDIR /chow

# ADD package.json yarn.lock ./
# RUN yarn

# FROM base as production-deps

# WORKDIR /chow

# COPY --from=deps /chow/node_modules /chow/node_modules
# ADD package.json yarn.lock ./
# RUN npm prune --production

# FROM base as build

# WORKDIR /chow

# COPY --from=deps /chow/node_modules /chow/node_modules

# ADD . .
# RUN yarn build

# FROM base

# WORKDIR /chow

# COPY --from=production-deps /chow/node_modules /chow/node_modules

# COPY --from=build /chow/build /chow/build
# COPY --from=build /chow/public /chow/public
# ADD . .

# CMD ["yarn", "start"]