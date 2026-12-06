# RecipeHub

Application web pour gérer ses recettes, ses ingrédients et ses listes de courses.

Projet de développement web : React (front-end), Node.js / Express (back-end) et PostgreSQL / Sequelize (base de données).

## Équipe

| Membre | Partie |
|---|---|
| clemclou | back-end (API, authentification, sécurité) |
| Nolan BOISSEAU | front-end (React) + recherche d'ingrédients |
| Quentin | base de données (modèles, connexion, données de test) + page admin |

## Fonctionnalités

- Inscription et connexion (mot de passe haché, jeton JWT)
- Recettes : créer, modifier, supprimer, rendre publique ou privée
- Ingrédients : créer, modifier, supprimer, rechercher, publics ou privés
- Listes de courses : créer une liste à la main ou à partir d'une recette, cocher les articles
- Découvrir les recettes publiques des autres utilisateurs
- Page admin : statistiques, liste des utilisateurs, changer un rôle, supprimer un compte
- Mode clair / mode sombre

## Prérequis

- Node.js 20 ou plus
- PostgreSQL (installé sur le PC) **ou** Docker pour le lancer dans un conteneur

## Installation

### 1. Récupérer le projet

```
git clone https://github.com/clemclou/Projet_DevWeb_groupeN.git
cd Projet_DevWeb_groupeN
```

### 2. Base de données

```
cd database
npm install
```

Lancer PostgreSQL :

- avec Docker : `docker compose up -d` (crée une base `recipehub`, utilisateur `user`, mot de passe `password`)
- sans Docker : créer une base `recipehub` dans PostgreSQL

Créer le fichier `.env` à partir de l'exemple :

```
cp .env.example .env
```

(sous Windows : `copy .env.example .env`)

Si PostgreSQL n'utilise pas `user` / `password`, modifier `DATABASE_URL` dans `database/.env` :

```
DATABASE_URL=postgres://utilisateur:motdepasse@localhost:5432/recipehub
```

Créer les tables puis ajouter les données de test :

```
npm run migrate
npm run seed
```

### 3. Back-end

```
cd ../backend
npm install
cp .env.example .env
```

Dans `backend/.env` :

- mettre la **même** `DATABASE_URL` que dans `database/.env`
- remplacer `JWT_SECRET` par une longue chaîne aléatoire

Lancer l'API :

```
npm start
```

Le terminal doit afficher `Base de données PostgreSQL connectée` et `RecipeHub API running on http://localhost:5000`.

### 4. Front-end

Dans un deuxième terminal :

```
cd frontend
npm install
npm run dev
```

Le site est disponible sur http://localhost:5173

## Comptes de test

Créés par `npm run seed` :

| Rôle | Email | Mot de passe |
|---|---|---|
| ADMIN | admin@recipehub.com | Admin12345 |
| USER | alice@recipehub.com | Alice12345 |
| USER | bob@recipehub.com | Bob1234567 |

Alice possède un ingrédient privé (« Épices de mamie ») : Bob ne peut pas le voir.

## Structure du projet

```
database/    PostgreSQL + Sequelize : connexion, modèles, migration, données de test, MCD / MLD
backend/     API Express : routes, contrôleurs, middlewares (auth, admin), validation
frontend/    application React (Vite) : pages, composants, appels à l'API
```

Le back-end n'utilise la base de données qu'à travers `backend/database/index.js`.
Avec `DB_DRIVER=postgres` il utilise le dossier `database/`, avec `DB_DRIVER=memory` il garde les données en mémoire (pratique pour tester sans PostgreSQL, mais tout est perdu à l'arrêt).

## Routes de l'API

Toutes les routes commencent par `/api`. Sauf inscription et connexion, il faut envoyer le jeton : `Authorization: Bearer <token>`.

| Méthode | Route | Rôle |
|---|---|---|
| POST | /auth/register | inscription |
| POST | /auth/login | connexion |
| GET | /auth/me | utilisateur connecté |
| GET / POST | /recipes | lister / créer une recette |
| GET / PUT / DELETE | /recipes/:id | voir / modifier / supprimer une recette |
| GET / POST | /ingredients | lister (`?search=...` pour chercher) / créer un ingrédient |
| GET / PUT / DELETE | /ingredients/:id | voir / modifier / supprimer un ingrédient |
| GET / POST | /shopping-lists | lister / créer une liste de courses |
| PUT / DELETE | /shopping-lists/:id | modifier / supprimer une liste |
| GET | /admin/dashboard | statistiques (admin) |
| GET | /admin/users | liste des utilisateurs (admin) |
| PATCH | /admin/users/:id/role | changer le rôle (admin) |
| DELETE | /admin/users/:id | supprimer un utilisateur et ses données (admin) |

## Sécurité

- Mots de passe hachés avec bcrypt, jamais renvoyés par l'API
- Jeton JWT valable 1 jour, le serveur refuse de démarrer sans `JWT_SECRET`
- Connexion bloquée après 10 essais ratés en 15 minutes
- Chaque utilisateur ne peut modifier ou supprimer que ses propres données (sauf admin)
- Les ingrédients et recettes privés ne sont visibles que par leur propriétaire
- Routes `/admin` réservées au rôle ADMIN
- Validation des données envoyées (types, longueurs, nombres)
- En-têtes de sécurité avec helmet, CORS limité au front-end
- Les fichiers `.env` ne sont pas envoyés sur Git
