# MCD - RecipeHub

## Entités

- **User** : id, name, email, password, role
- **Ingredient** : id, name, unit, isPublic
- **Recipe** : id, title, description, duration, servings, instructions, isPublic
- **ShoppingList** : id, name

## Associations

| Association | Entité 1 | Card. | Card. | Entité 2 | Attributs |
|---|---|---|---|---|---|
| Écrire | User | 0,n | 1,1 | Recipe | |
| Créer | User | 0,n | 1,1 | Ingredient | |
| Posséder | User | 0,n | 1,1 | ShoppingList | |
| Contenir | Recipe | 0,n | 0,n | Ingredient | quantity, position |
| Comprendre | ShoppingList | 0,n | 0,n | Ingredient | quantity, checked, position |

## Règles de gestion

- Un utilisateur a le rôle `USER` (par défaut) ou `ADMIN`.
- L'email est unique et enregistré en minuscules.
- Le mot de passe est stocké haché (bcrypt), le hachage est fait par le back-end.
- Une recette ou un ingrédient est privé par défaut (`isPublic = false`) :
  visible seulement par son créateur, et par tout le monde s'il est public.
- Une liste de courses est toujours privée.
- Supprimer un utilisateur supprime ses recettes, ses ingrédients et ses listes.
- Supprimer un ingrédient le retire des recettes et des listes qui l'utilisent.
- Une quantité est toujours positive.
