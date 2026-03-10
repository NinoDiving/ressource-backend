# Ressource Backend

API REST construite avec FastAPI et SQLAlchemy, connectée à une base PostgreSQL Supabase.

## Prérequis

- [Docker](https://docs.docker.com/get-docker/)
- [Python](https://www.python.org/)

## Installation

1. Cloner le dépôt :

```bash
git clone <url-du-repo>
cd ressource-backend
```

2. Créer un Virtual env :
```bash
python -m venv venv
Windows : > venv\Scripts\activate.bat
Linux & MacOS : $ source venv/bin/activate
```

3. Créer le fichier `.env` à partir de l'exemple et renseigner les valeurs :

```bash
cp .env.example .env
```


| Variable            | Description                       |
| ------------------- | --------------------------------- |
| `SUPABASE_USER`     | Utilisateur de la base de données |
| `SUPABASE_PASSWORD` | Mot de passe                      |
| `SUPABASE_HOST`     | Hôte Supabase                     |
| `SUPABASE_PORT`     | Port (par défaut `5432`)          |
| `SUPABASE_DBNAME`   | Nom de la base de données         |


## Lancement

```bash
docker compose up --build
```

L'API est accessible sur [http://localhost:8000](http://localhost:8000).

La documentation interactive Swagger est disponible sur [http://localhost:8000/docs](http://localhost:8000/docs).

## Développement

Le volume Docker monte le dossier local dans le conteneur. FastAPI tourne en mode `dev` avec le hot reload activé : toute modification de fichier relance automatiquement le serveur.