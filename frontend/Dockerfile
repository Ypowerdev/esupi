# Базовый образ
FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

ENV HOST=0.0.0.0

# Команда запуска
CMD ["npm", "run", "dev"]
