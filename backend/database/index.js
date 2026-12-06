const driver = process.env.DB_DRIVER || "memory";

let db;

switch (driver) {
  case "memory":
    db = require("./memory");
    break;

  case "postgres":
    db = require("./postgres");
    break;
  default:
    throw new Error(`DB_DRIVER inconnu : "${driver}" (voir database/index.js)`);
}

module.exports = db;
