const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { sanitizeUser } = require("../utils/serializers");

exports.getDashboard = asyncHandler(async (req, res) => {
  const [users, recipes, ingredients, shoppingLists] = await Promise.all([
    db.users.count(),
    db.recipes.count(),
    db.ingredients.count(),
    db.shoppingLists.count()
  ]);

  res.json({ users, recipes, ingredients, shoppingLists });
});

exports.getUsers = asyncHandler(async (req, res) => {
  const users = await db.users.list();

  res.json(users.map(sanitizeUser));
});

exports.changeUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!["USER", "ADMIN"].includes(role)) {
    return res.status(400).json({
      message: "Rôle invalide"
    });
  }

  if (req.params.id === req.user.id) {
    return res.status(400).json({
      message: "Vous ne pouvez pas modifier votre propre rôle"
    });
  }

  const user = await db.users.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "Utilisateur introuvable"
    });
  }

  const updated = await db.users.update(user.id, { role });

  res.json(sanitizeUser(updated));
});

exports.deleteUser = asyncHandler(async (req, res) => {
  if (req.params.id === req.user.id) {
    return res.status(400).json({
      message: "Vous ne pouvez pas supprimer votre propre compte"
    });
  }

  const user = await db.users.findById(req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "Utilisateur introuvable"
    });
  }

  await db.recipes.deleteByUser(user.id);
  await db.ingredients.deleteByUser(user.id);
  await db.shoppingLists.deleteByUser(user.id);
  await db.users.delete(user.id);

  res.json({ message: "Utilisateur et ses données supprimés" });
});
