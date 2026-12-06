/**
 * Point d'entree unique vers la base de donnees.
 *
 * Le reste du backend (controllers, middlewares...) n'importe QUE ce fichier
 * et ne connait aucune technologie de base de donnees.
 * Le contrat a respecter est decrit dans database/README.md.
 *
 * Pour brancher la vraie base de donnees :
 *   1. creer database/<mon-driver>/index.js qui respecte le contrat
 *   2. ajouter un "case" ci-dessous
 *   3. mettre DB_DRIVER=<mon-driver> dans le fichier .env
 */
const driver = process.env.DB_DRIVER || "memory";

let db;

switch (driver) {
  case "memory":
    db = require("./memory");
    break;

  case "postgres":
    db = require("./postgres");
    break;

  // case "mon-driver":
  //   db = require("./mon-driver");
  //   break;

  default:
    throw new Error(`DB_DRIVER inconnu : "${driver}" (voir database/index.js)`);
}

module.exports = db;
