FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

ENV CI=true
ENV HOME=/root

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

CMD ["npx", "playwright", "test"]
