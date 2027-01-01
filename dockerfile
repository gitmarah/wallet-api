# Stage 1: build
FROM node:26-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                        
COPY . .
RUN npm run build                 

# Stage 2: run
FROM node:26-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/main.js"]