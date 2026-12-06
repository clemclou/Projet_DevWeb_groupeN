const { Model, DataTypes } = require("sequelize");
const connection = require("../config/db");

class User extends Model { };

User.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "USER",
        validate: {
            isIn: [["USER", "ADMIN"]],
        },
    },
}, {
    sequelize: connection,
});

module.exports = User;
