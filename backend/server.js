require("dotenv").config();

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET manquant dans le fichier .env");
  process.exit(1);
}

const app = require("./app");
const db = require("./database");
const seedAdmin = require("./utils/seedAdmin");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await db.connect();
  await seedAdmin();

  app.listen(PORT, () => {
    console.log(`RecipeHub API running on http://localhost:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Impossible de démarrer le serveur :", error.message);
  process.exit(1);
});
