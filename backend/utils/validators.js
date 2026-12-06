const db = require("../database");

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim() !== "";

const isEmail = (value) =>
  typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const toNumber = (value) =>
  typeof value === "number" || (typeof value === "string" && value.trim() !== "")
    ? Number(value)
    : NaN;


const LIMITS = {
  name: 100,
  email: 254,
  title: 255,
  unit: 50,
  listName: 255,
  longText: 10000,
  maxInteger: 100000
};

const isText = (value, max) =>
  isNonEmptyString(value) && value.trim().length <= max;

const toPositiveInteger = (value, max = LIMITS.maxInteger) => {
  const number = toNumber(value);
  return Number.isInteger(number) && number >= 1 && number <= max ? number : NaN;
};

const parseLines = async (lines, ownerId, { withChecked = false } = {}) => {
  if (!Array.isArray(lines)) {
    return { error: "La liste doit être un tableau" };
  }

  const clean = [];

  for (const line of lines) {
    if (!line || typeof line !== "object" || typeof line.ingredientId !== "string") {
      return { error: "Chaque ligne doit contenir un ingredientId" };
    }

    const quantity = toNumber(line.quantity);

    if (!Number.isFinite(quantity) || quantity < 0) {
      return { error: "Quantité invalide" };
    }

    const item = { ingredientId: line.ingredientId, quantity };

    if (withChecked) {
      item.checked = line.checked === true;
    }

    clean.push(item);
  }

  const ids = [...new Set(clean.map((line) => line.ingredientId))];

  if (ids.length > 0) {
    const visible = await db.ingredients.findVisibleByIds(ids, ownerId);

    if (visible.length !== ids.length) {
      return { error: "Un ou plusieurs ingrédients sont invalides" };
    }
  }

  return { lines: clean };
};

module.exports = {
  isNonEmptyString,
  isEmail,
  toNumber,
  parseLines,
  LIMITS,
  isText,
  toPositiveInteger
};
