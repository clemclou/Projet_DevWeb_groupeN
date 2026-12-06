const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { isText, toPositiveInteger, parseLines, LIMITS } = require("../utils/validators");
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
    !isText(title, LIMITS.title) ||
    !isText(description, LIMITS.longText) ||
    !isText(instructions, LIMITS.longText)
  ) {
    return res.status(400).json({
      message: `Titre (max ${LIMITS.title} caractères), description et instructions (max ${LIMITS.longText}) obligatoires`
    });
  }

  const durationNumber = toPositiveInteger(duration);
  const servingsNumber = toPositiveInteger(servings);

  if (Number.isNaN(durationNumber) || Number.isNaN(servingsNumber)) {
    return res.status(400).json({
      message: "La durée et le nombre de portions doivent être des nombres entiers positifs"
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

  const maxLength = {
    title: LIMITS.title,
    description: LIMITS.longText,
    instructions: LIMITS.longText
  };

  for (const field of ["title", "description", "instructions"]) {
    if (body[field] !== undefined) {
      if (!isText(body[field], maxLength[field])) {
        return res.status(400).json({ message: `Champ invalide : ${field}` });
      }
      fields[field] = body[field].trim();
    }
  }

  for (const field of ["duration", "servings"]) {
    if (body[field] !== undefined) {
      const value = toPositiveInteger(body[field]);

      if (Number.isNaN(value)) {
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
