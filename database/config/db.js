require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
const { Sequelize } = require("sequelize");

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL manquant (voir database/.env.example)");
}

const connection = new Sequelize(process.env.DATABASE_URL, {
    logging: false,
});

module.exports = connection;
