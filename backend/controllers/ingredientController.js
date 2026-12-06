const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { isText, LIMITS } = require("../utils/validators");

const canManage = (user, ingredient) =>
  ingredient.userId === user.id || user.role === "ADMIN";


exports.getIngredients = asyncHandler(async (req, res) => {

  const ingredients = await db.ingredients.findVisibleToUser(req.user.id);

  const { search } = req.query;

  if (search === undefined) {
    return res.json(ingredients);
  }

  if (typeof search !== "string" || search.length > LIMITS.title) {
    return res.status(400).json({
      message: `Recherche invalide (max ${LIMITS.title} caractères)`
    });
  }

  const text = search.trim().toLowerCase();

  const results = ingredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(text)
  );

  res.json(results);
});


exports.getIngredientById = asyncHandler(async (req, res) => {

  const ingredient = await db.ingredients.findById(req.params.id);

  if (!ingredient) {
    return res.status(404).json({
      message: "Ingrédient introuvable"
    });
  }

  if (!ingredient.isPublic && !canManage(req.user, ingredient)) {
    return res.status(403).json({
      message: "Accès interdit"
    });
  }

  res.json(ingredient);
});


exports.createIngredient = asyncHandler(async (req, res) => {
  const { name, unit, isPublic } = req.body;

  if (!isText(name, LIMITS.title) || !isText(unit, LIMITS.unit)) {
    return res.status(400).json({
      message: `Nom (max ${LIMITS.title} caractères) et unité (max ${LIMITS.unit}) obligatoires`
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
      const max = field === "name" ? LIMITS.title : LIMITS.unit;

      if (!isText(req.body[field], max)) {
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
