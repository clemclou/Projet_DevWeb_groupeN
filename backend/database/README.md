# Contrat de la couche database

Le backend ne parle **jamais** directement a une base de donnees : tout passe par
`require("../database")` (fichier `database/index.js`).
Celui qui gere la base de donnees doit fournir une implementation de ce contrat
(dossier `database/<mon-driver>/index.js`), puis l'enregistrer dans
`database/index.js` et mettre `DB_DRIVER=<mon-driver>` dans `.env`.

Une implementation de reference en memoire est fournie dans `database/memory/index.js`
(copier sa structure, elle a exactement les memes fonctions).

## Regles generales

- Toutes les fonctions sont **asynchrones** (elles renvoient une Promise).
- Les identifiants sont des **chaines de caracteres**, dans un champ nomme `id`
  (pas `_id`). Les references (`userId`, `ingredientId`) sont aussi des chaines.
- Les fonctions de lecture renvoient des **objets simples** (pas de types propres a un ORM),
  `null` si rien n'est trouve, `[]` pour une liste vide.
- `create` / `update` renvoient le document complet apres ecriture
  (`update` renvoie `null` si l'`id` n'existe pas).
- `delete` renvoie `true` si quelque chose a ete supprime, sinon `false`.
- `createdAt` et `updatedAt` sont geres par la couche database.
- Un id inexistant ou mal forme doit simplement donner `null`, **jamais** une exception.

## Export attendu

```js
module.exports = {
  connect,       
  users,
  ingredients,
  recipes,
  shoppingLists
};
```

## Formes des documents

```
User          { id, name, email (minuscules, UNIQUE), password (hash bcrypt), role: "USER" | "ADMIN", createdAt, updatedAt }
Ingredient    { id, name, unit, userId, isPublic, createdAt, updatedAt }
Recipe        { id, title, description, duration, servings, instructions,
                ingredients: [{ ingredientId, quantity }], isPublic, userId, createdAt, updatedAt }
ShoppingList  { id, name, userId, items: [{ ingredientId, quantity, checked }], createdAt, updatedAt }
```

## Fonctions par collection

### Communes aux 4 collections (`users`, `ingredients`, `recipes`, `shoppingLists`)

| Fonction | Role |
|---|---|
| `findById(id)` | un document ou `null` |
| `create(data)` | cree le document (l'`id` est genere par la database) |
| `update(id, fields)` | met a jour uniquement les champs fournis |
| `delete(id)` | supprime un document |
| `count()` | nombre de documents |

### `users` (en plus)

| Fonction | Role |
|---|---|
| `findByEmail(email)` | utilisateur ou `null` |
| `list()` | tous les utilisateurs |

### `ingredients` (en plus)

| Fonction | Role |
|---|---|
| `findVisibleToUser(userId)` | ingredients publics **OU** crees par `userId` |
| `findByIds(ids)` | ingredients correspondant a ces ids (sans filtre de visibilite) |
| `findVisibleByIds(ids, userId)` | idem, mais seulement ceux publics ou crees par `userId` |
| `deleteByUser(userId)` | supprime tous ses ingredients, renvoie le nombre supprime |

### `recipes` (en plus)

| Fonction | Role |
|---|---|
| `findVisibleToUser(userId)` | recettes publiques **OU** creees par `userId` |
| `deleteByUser(userId)` | supprime toutes ses recettes |

### `shoppingLists` (en plus)

| Fonction | Role |
|---|---|
| `findByUser(userId)` | les listes de cet utilisateur uniquement |
| `findByIdAndUser(id, userId)` | une liste, seulement si elle appartient a `userId` |
| `deleteByUser(userId)` | supprime toutes ses listes |

## Conseils

- Base relationnelle : `ingredients` d'une recette et `items` d'une liste = tables de relation
  (recipe_ingredients, shopping_list_items). L'implementation doit reconstruire les tableaux
  `ingredients` / `items` tels que decrits ci-dessus.
- Les controllers verifient eux-memes les droits (proprietaire / admin) : la database ne fait
  que lire et ecrire.
