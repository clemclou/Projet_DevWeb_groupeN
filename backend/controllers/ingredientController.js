const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { isNonEmptyString } = require("../utils/validators");

const canManage = (user, ingredient) =>
  ingredient.userId === user.id || user.role === "ADMIN";

exports.getIngredients = asyncHandler(async (req, res) => {
  const ingredients = await db.ingredients.findVisibleToUser(req.user.id);

  res.json(ingredients);
});

exports.createIngredient = asyncHandler(async (req, res) => {
  const { name, unit, isPublic } = req.body;

  if (!isNonEmptyString(name) || !isNonEmptyString(unit)) {
    return res.status(400).json({
      message: "Nom et unité obligatoires"
    });
  }

  const ingredient = await db.ingredients.create({
    name: name.trim(),
    unit: unit.trim(),
    isPublic: isPublic === true,
    userId: req.user.id
  });

  res.status(201).json(ingredient);
});

exports.updateIngredient = asyncHandler(async (req, res) => {
  const ingredient = await db.ingredients.findById(req.params.id);

  if (!ingredient) {
    return res.status(404).json({
      message: "Ingrédient introuvable"
    });
  }

  if (!canManage(req.user, ingredient)) {
    return res.status(403).json({
      message: "Modification interdite"
    });
  }

  const fields = {};

  for (const field of ["name", "unit"]) {
    if (req.body[field] !== undefined) {
      if (!isNonEmptyString(req.body[field])) {
        return res.status(400).json({ message: `Champ invalide : ${field}` });
      }
      fields[field] = req.body[field].trim();
    }
  }

  if (req.body.isPublic !== undefined) {
    fields.isPublic = req.body.isPublic === true;
  }

  const updated = await db.ingredients.update(ingredient.id, fields);

  res.json(updated);
});

exports.deleteIngredient = asyncHandler(async (req, res) => {
  const ingredient = await db.ingredients.findById(req.params.id);

  if (!ingredient) {
    return res.status(404).json({
      message: "Ingrédient introuvable"
    });
  }

  if (!canManage(req.user, ingredient)) {
    return res.status(403).json({
      message: "Suppression interdite"
    });
  }

  await db.ingredients.delete(ingredient.id);

  res.json({ message: "Ingrédient supprimé" });
});
