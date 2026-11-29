import { Sequelize, Model, DataTypes } from "sequelize";

const connection = new Sequelize(process.env.DATABASE_URL);

connection.authenticate().then(() => console.log("Database connected"));

class User extends Model { };

User.init({
    username: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.STRING,
        defaultValue: "user",
    },
}, {
    sequelize: connection,
});

class Recipe extends Model { };

Recipe.init({
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: DataTypes.TEXT,
    instructions: DataTypes.TEXT,
    prepTime: DataTypes.INTEGER,
    cookTime: DataTypes.INTEGER,
    servings: DataTypes.INTEGER,
    isPublic: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
}, {
    sequelize: connection,
});

class Ingredient extends Model { };

Ingredient.init({
    name: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
    },
    category: DataTypes.STRING,
    unit: DataTypes.STRING,
}, {
    sequelize: connection,
});

class ShoppingList extends Model { };

ShoppingList.init({
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize: connection,
});

class RecipeIngredient extends Model { };

RecipeIngredient.init({
    quantity: DataTypes.FLOAT,
    unit: DataTypes.STRING,
}, {
    sequelize: connection,
});

class ShoppingListIngredient extends Model { };

ShoppingListIngredient.init({
    quantity: DataTypes.FLOAT,
    unit: DataTypes.STRING,
    isChecked: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
}, {
    sequelize: connection,
});

export { connection, User, Recipe, Ingredient, ShoppingList, RecipeIngredient, ShoppingListIngredient };
