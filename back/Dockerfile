FROM node:26-alpine AS base

WORKDIR /back

COPY package*.json ./


# ─────────────────────────────────────────────
# DEVELOPMENT
# ─────────────────────────────────────────────
FROM base AS dev_img

RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:dev"]


# ─────────────────────────────────────────────
# BUILD — compile the TypeScript project
# ─────────────────────────────────────────────
FROM base AS build

RUN npm install

COPY . .

RUN npm run build

RUN npm ci --omit=dev

