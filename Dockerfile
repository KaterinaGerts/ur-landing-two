FROM node:22-alpine AS build

WORKDIR /app

ARG VITE_STRAPI_URL
ENV VITE_STRAPI_URL=${VITE_STRAPI_URL}

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS production

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
