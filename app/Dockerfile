FROM node:26-alpine AS base

WORKDIR /app

COPY package.json package-lock.json ./

# ─────────────────────────────────────────────
# DEVELOPMENT
# ─────────────────────────────────────────────
FROM base AS dev_img

RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]


# ─────────────────────────────────────────────
# BUILD — compile the assets with Vite
# ─────────────────────────────────────────────
FROM base AS build

RUN npm install

COPY . .

RUN npm run build
