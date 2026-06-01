# # develop stage
# FROM node:13.14-alpine
# WORKDIR /app
# COPY package*.json ./
# RUN yarn global add @quasar/cli
# COPY . .
# RUN yarn
# RUN quasar build


# develop stage
# FROM node:13.14-alpine as develop-stage
# WORKDIR /app
# COPY package*.json ./
# RUN yarn global add @quasar/cli
# COPY . .
# # build stage
# FROM develop-stage as build-stage
# RUN yarn && quasar build


# develop stage
FROM node:18-alpine as develop-stage
WORKDIR /app
COPY package*.json ./
RUN yarn global add @quasar/cli
COPY . .
# build stage
FROM develop-stage as build-stage
RUN yarn
RUN quasar build
# production stage
FROM nginx:1.17.5-alpine as production-stage
COPY --from=build-stage /app/dist/spa /var/www/lk.ekpa.ru
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]