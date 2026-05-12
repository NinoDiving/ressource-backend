FROM node:22-alpine

WORKDIR /app

# 1. Optimisation du cache : Installation des dépendances uniquement si package.json change
COPY package*.json ./
RUN npm install

# 2. Copie du schéma Prisma et génération du client
COPY prisma ./prisma/
RUN npx prisma generate

# 3. Copie de tout le reste du code
COPY . .

# 4. Build de l'application
RUN npm run build

# 5. Exposition et démarrage
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
