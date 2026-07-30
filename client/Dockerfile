FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5137

ENV VITE_API_URL=http://localhost:5555/api/v1

CMD ["npm", "run", "dev"]
