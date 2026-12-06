const db = require("../database");

const sanitizeUser = (user) =>
  user && {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };

const enrichLines = async (lines) => {
  const ids = [...new Set(lines.map((line) => line.ingredientId))];
  const found = ids.length > 0 ? await db.ingredients.findByIds(ids) : [];
  const byId = new Map(found.map((ingredient) => [ingredient.id, ingredient]));

  return lines.map((line) => {
    const ingredient = byId.get(line.ingredientId);
    return {
      ...line,
      name: ingredient ? ingredient.name : null,
      unit: ingredient ? ingredient.unit : null
    };
  });
};

const enrichRecipe = async (recipe) => {
  const author = await db.users.findById(recipe.userId);

  return {
    ...recipe,
    author: author ? { id: author.id, name: author.name } : null,
    ingredients: await enrichLines(recipe.ingredients)
  };
};

const enrichShoppingList = async (list) => ({
  ...list,
  items: await enrichLines(list.items)
});

module.exports = { sanitizeUser, enrichRecipe, enrichShoppingList };
