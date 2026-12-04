const connection = require("../config/db");
const User = require("./user");
const Ingredient = require("./ingredient");
const Recipe = require("./recipe");
const ShoppingList = require("./shoppingList");
const RecipeIngredient = require("./recipeIngredient");
const ShoppingListItem = require("./shoppingListItem");

const userKey = { name: "userId", allowNull: false };

User.hasMany(Recipe, { foreignKey: userKey, onDelete: "CASCADE" });
Recipe.belongsTo(User, { foreignKey: userKey });

User.hasMany(Ingredient, { foreignKey: userKey, onDelete: "CASCADE" });
Ingredient.belongsTo(User, { foreignKey: userKey });

User.hasMany(ShoppingList, { foreignKey: userKey, onDelete: "CASCADE" });
ShoppingList.belongsTo(User, { foreignKey: userKey });

Recipe.hasMany(RecipeIngredient, { as: "lines", foreignKey: { name: "recipeId", allowNull: false }, onDelete: "CASCADE" });
RecipeIngredient.belongsTo(Recipe, { foreignKey: { name: "recipeId", allowNull: false } });

Ingredient.hasMany(RecipeIngredient, { foreignKey: { name: "ingredientId", allowNull: false }, onDelete: "CASCADE" });
RecipeIngredient.belongsTo(Ingredient, { foreignKey: { name: "ingredientId", allowNull: false } });

ShoppingList.hasMany(ShoppingListItem, { as: "lines", foreignKey: { name: "shoppingListId", allowNull: false }, onDelete: "CASCADE" });
ShoppingListItem.belongsTo(ShoppingList, { foreignKey: { name: "shoppingListId", allowNull: false } });

Ingredient.hasMany(ShoppingListItem, { foreignKey: { name: "ingredientId", allowNull: false }, onDelete: "CASCADE" });
ShoppingListItem.belongsTo(Ingredient, { foreignKey: { name: "ingredientId", allowNull: false } });

module.exports = { connection, User, Ingredient, Recipe, ShoppingList, RecipeIngredient, ShoppingListItem };
