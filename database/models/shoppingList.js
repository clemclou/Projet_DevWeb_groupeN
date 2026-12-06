const { Model, DataTypes } = require("sequelize");
const connection = require("../config/db");

class ShoppingList extends Model { };

ShoppingList.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize: connection,
});

module.exports = ShoppingList;
