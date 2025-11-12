FROM node:18-alpine
WORKDIR /usr/src/app
COPY package.json package.json
RUN npm install -g pnpm
RUN pnpm install
COPY . .
CMD ["pnpm", "dev"]
EXPOSE 4000
