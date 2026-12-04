const { Model, DataTypes } = require("sequelize");
const connection = require("../config/db");

class ShoppingListItem extends Model { };

ShoppingListItem.init({
    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
            min: 0,
        },
    },
    checked: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    position: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
}, {
    sequelize: connection,
});

module.exports = ShoppingListItem;
