# 🔧 Backend - Projet (Re)ssource

Ce dépôt contient l'API et la base de données du projet (Re)ssource.

## 🚀 Lancement Rapide

1. **Pré-requis** : Avoir Docker Desktop installé et lancé.
2. **Configuration** :
   ```bash
   cp .env.example .env
   ```
3. **Démarrage** :
   ```bash
   docker-compose up -d
   ```
4. **Initialisation de la base de données** :
   ```bash
   docker exec ressource_backend npx prisma db push
   ```

## 🛠️ Commandes Utiles

- **Accéder à Prisma Studio** (Interface DB) :
  ```bash
  docker exec ressource_backend npx prisma studio
  ```
- **Voir les logs en direct** :
  ```bash
  docker logs -f ressource_backend
  ```
- **Redémarrer l'API** :
  ```bash
  docker-compose restart api
  ```

## 📋 Informations techniques
- **Framework** : NestJS
- **ORM** : Prisma
- **Base de données** : PostgreSQL
- **Port par défaut** : 3001
