# MLD - RecipeHub

Clé primaire en **gras**, clé étrangère avec un #. Les id sont des UUID.

- Users (**id**, name, email, password, role, createdAt, updatedAt)
- Ingredients (**id**, name, unit, isPublic, #userId, createdAt, updatedAt)
- Recipes (**id**, title, description, duration, servings, instructions, isPublic, #userId, createdAt, updatedAt)
- ShoppingLists (**id**, name, #userId, createdAt, updatedAt)
- RecipeIngredients (**id**, #recipeId, #ingredientId, quantity, position, createdAt, updatedAt)
- ShoppingListItems (**id**, #shoppingListId, #ingredientId, quantity, checked, position, createdAt, updatedAt)

## Passage MCD -> MLD

- Les associations 1,n (Écrire, Créer, Posséder) deviennent une clé étrangère `userId`.
- Les associations n,n (Contenir, Comprendre) deviennent des tables de liaison.
  `position` garde l'ordre des lignes dans la recette ou la liste.

## Clés étrangères

Toutes en `ON DELETE CASCADE` :
supprimer un utilisateur, une recette, une liste ou un ingrédient supprime les lignes qui en dépendent.
