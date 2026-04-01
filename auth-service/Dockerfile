# 1. Базовый образ (Node.js)
FROM node:18

# 2. Рабочая папка внутри контейнера
WORKDIR /app

# 3. Копируем package.json
COPY package*.json ./

# 4. Устанавливаем зависимости
RUN npm install

# 5. Копируем ВСЁ остальное
COPY . .

# 6. Открываем порт
EXPOSE 5000

# 7. Запуск сервера
CMD ["npm", "start"]