FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5555

ENV PORT=5555
ENV NODE_ENV=development
ENV JWT_SECRET=jwt_secret_key_change_in_production

CMD ["npm", "start"]
