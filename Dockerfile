# FROM node:18-alpine3.14 as build

# WORKDIR /usr/src/app

# ARG NODE_ENV=production
# ENV NODE_ENV=${NODE_ENV}

# COPY package.json ./
# COPY yarn.lock ./

# RUN yarn

# COPY . .

# RUN yarn build

# CMD ["yarn", "start"]



FROM node:18-alpine3.14 as base

ENV NODE_ENV production

FROM base as deps

WORKDIR /chow

ADD package.json yarn.lock ./
RUN yarn

FROM base as production-deps

WORKDIR /chow

COPY --from=deps /chow/node_modules /chow/node_modules
ADD package.json yarn.lock ./
RUN npm prune --production

FROM base as build

WORKDIR /chow

COPY --from=deps /chow/node_modules /chow/node_modules

ADD . .
RUN yarn build

FROM base

WORKDIR /chow

COPY --from=production-deps /chow/node_modules /chow/node_modules

COPY --from=build /chow/build /chow/build
COPY --from=build /chow/public /chow/public
ADD . .

CMD ["yarn", "start"]