FROM node:22-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS dev
COPY src ./src
CMD ["npm", "run", "dev:css"]

FROM base AS build
COPY src ./src
RUN npm run build:css

FROM nginx:1.27-alpine AS production
WORKDIR /app
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/src ./src
COPY --from=build /app/dist ./dist
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
