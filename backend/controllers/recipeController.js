const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { isNonEmptyString, toNumber, parseLines } = require("../utils/validators");
const { enrichRecipe } = require("../utils/serializers");

const canManage = (user, recipe) =>
  recipe.userId === user.id || user.role === "ADMIN";

exports.getRecipes = asyncHandler(async (req, res) => {
  const recipes = await db.recipes.findVisibleToUser(req.user.id);

  res.json(await Promise.all(recipes.map(enrichRecipe)));
});

exports.getRecipeById = asyncHandler(async (req, res) => {
  const recipe = await db.recipes.findById(req.params.id);

  if (!recipe) {
    return res.status(404).json({
      message: "Recette introuvable"
    });
  }

  if (!recipe.isPublic && !canManage(req.user, recipe)) {
    return res.status(403).json({
      message: "Accès interdit"
    });
  }

  res.json(await enrichRecipe(recipe));
});

exports.createRecipe = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    duration,
    servings,
    instructions,
    ingredients = [],
    isPublic
  } = req.body;

  if (
    !isNonEmptyString(title) ||
    !isNonEmptyString(description) ||
    !isNonEmptyString(instructions)
  ) {
    return res.status(400).json({
      message: "Informations de recette manquantes"
    });
  }

  const durationNumber = toNumber(duration);
  const servingsNumber = toNumber(servings);

  if (!(durationNumber >= 1) || !(servingsNumber >= 1)) {
    return res.status(400).json({
      message: "Durée et nombre de portions invalides"
    });
  }

  const parsed = await parseLines(ingredients, req.user.id);

  if (parsed.error) {
    return res.status(400).json({ message: parsed.error });
  }

  const recipe = await db.recipes.create({
    title: title.trim(),
    description: description.trim(),
    duration: durationNumber,
    servings: servingsNumber,
    instructions: instructions.trim(),
    ingredients: parsed.lines,
    isPublic: isPublic === true,
    userId: req.user.id
  });

  res.status(201).json(await enrichRecipe(recipe));
});

exports.updateRecipe = asyncHandler(async (req, res) => {
  const recipe = await db.recipes.findById(req.params.id);

  if (!recipe) {
    return res.status(404).json({
      message: "Recette introuvable"
    });
  }

  if (!canManage(req.user, recipe)) {
    return res.status(403).json({
      message: "Modification interdite"
    });
  }

  const body = req.body;
  const fields = {};

  for (const field of ["title", "description", "instructions"]) {
    if (body[field] !== undefined) {
      if (!isNonEmptyString(body[field])) {
        return res.status(400).json({ message: `Champ invalide : ${field}` });
      }
      fields[field] = body[field].trim();
    }
  }

  for (const field of ["duration", "servings"]) {
    if (body[field] !== undefined) {
      const value = toNumber(body[field]);

      if (!(value >= 1)) {
        return res.status(400).json({ message: `Champ invalide : ${field}` });
      }
      fields[field] = value;
    }
  }

  if (body.isPublic !== undefined) {
    fields.isPublic = body.isPublic === true;
  }

  if (body.ingredients !== undefined) {
    const parsed = await parseLines(body.ingredients, recipe.userId);

    if (parsed.error) {
      return res.status(400).json({ message: parsed.error });
    }

    fields.ingredients = parsed.lines;
  }

  const updated = await db.recipes.update(recipe.id, fields);

  res.json(await enrichRecipe(updated));
});

exports.deleteRecipe = asyncHandler(async (req, res) => {
  const recipe = await db.recipes.findById(req.params.id);

  if (!recipe) {
    return res.status(404).json({
      message: "Recette introuvable"
    });
  }

  if (!canManage(req.user, recipe)) {
    return res.status(403).json({
      message: "Suppression interdite"
    });
  }

  await db.recipes.delete(recipe.id);

  res.json({ message: "Recette supprimée" });
});
