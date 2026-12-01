
FROM node:24-bookworm-slim

WORKDIR /transaction

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

CMD ["npm", "run", "start:prod"]
