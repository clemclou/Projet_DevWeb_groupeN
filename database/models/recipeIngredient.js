const { Model, DataTypes } = require("sequelize");
const connection = require("../config/db");

class RecipeIngredient extends Model { };

RecipeIngredient.init({
    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
            min: 0,
        },
    },
    position: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
}, {
    sequelize: connection,
});

module.exports = RecipeIngredient;
