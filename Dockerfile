FROM node:20-alpine

WORKDIR /app

# Сначала копируем только package.json — этот слой кешируется
COPY package*.json ./

# Устанавливаем зависимости (кешируется, пока не изменится package.json)
RUN npm ci --omit=dev

# Потом копируем остальной код (меняется чаще)
COPY . .

ENV PORT=3000
EXPOSE 3000

CMD ["node", "index.js"]
