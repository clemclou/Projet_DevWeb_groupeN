const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173").split(",");

app.use(helmet());

app.use(cors({
  origin: (origin, callback) => {
    const isLocal = origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

    callback(null, !origin || isLocal || allowedOrigins.includes(origin));
  }
}));

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue sur l'API RecipeHub"
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/recipes", require("./routes/recipeRoutes"));
app.use("/api/ingredients", require("./routes/ingredientRoutes"));
app.use("/api/shopping-lists", require("./routes/shoppingListRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

app.use((req, res) => {
  res.status(404).json({
    message: "Route introuvable"
  });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "JSON invalide" });
  }

  console.error(error);
  res.status(500).json({ message: "Erreur interne du serveur" });
});

module.exports = app;
