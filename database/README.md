# RecipeHub - Base de données

Base PostgreSQL + Sequelize. Ce dossier respecte le contrat décrit dans
`backend/database/README.md` : le back-end l'utilise avec `DB_DRIVER=postgres`.

## Lancement

```
docker compose up -d
npm install
cp .env.example .env
npm run migrate
npm run seed
```

Puis dans `backend/.env` : `DB_DRIVER=postgres` et `DATABASE_URL=...` (même adresse).

## Comptes de test (après `npm run seed`)

| Rôle | Email | Mot de passe |
|---|---|---|
| ADMIN | admin@recipehub.com | Admin12345 |
| USER | alice@recipehub.com | Alice12345 |
| USER | bob@recipehub.com | Bob1234567 |

## Fichiers

```
config/db.js       connexion à PostgreSQL
models/            les 6 tables + relations (models/index.js)
index.js           implémentation du contrat utilisé par le back-end
migrations/        création des tables
seeders/           données de test
docs/              MCD et MLD
```
