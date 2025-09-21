FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --production=false
COPY . .
RUN npm run build

FROM node:20-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
RUN npm ci --production=true
COPY --from=build /app/dist ./dist
COPY .env.example ./
EXPOSE 3000
CMD ["node", "dist/index.js"]
