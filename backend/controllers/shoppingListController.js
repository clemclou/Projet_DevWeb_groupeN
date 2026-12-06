const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { isText, parseLines, LIMITS } = require("../utils/validators");
const { enrichShoppingList } = require("../utils/serializers");

exports.getShoppingLists = asyncHandler(async (req, res) => {
  const lists = await db.shoppingLists.findByUser(req.user.id);

  res.json(await Promise.all(lists.map(enrichShoppingList)));
});

exports.createShoppingList = asyncHandler(async (req, res) => {
  const { name, items = [] } = req.body;

  if (!isText(name, LIMITS.listName)) {
    return res.status(400).json({
      message: `Le nom de la liste est obligatoire (max ${LIMITS.listName} caractères)`
    });
  }

  const parsed = await parseLines(items, req.user.id, { withChecked: true });

  if (parsed.error) {
    return res.status(400).json({ message: parsed.error });
  }

  const list = await db.shoppingLists.create({
    name: name.trim(),
    items: parsed.lines,
    userId: req.user.id
  });

  res.status(201).json(await enrichShoppingList(list));
});

exports.updateShoppingList = asyncHandler(async (req, res) => {
  const list = await db.shoppingLists.findByIdAndUser(req.params.id, req.user.id);

  if (!list) {
    return res.status(404).json({
      message: "Liste introuvable"
    });
  }

  const fields = {};

  if (req.body.name !== undefined) {
    if (!isText(req.body.name, LIMITS.listName)) {
      return res.status(400).json({ message: "Nom invalide" });
    }
    fields.name = req.body.name.trim();
  }

  if (req.body.items !== undefined) {
    const parsed = await parseLines(req.body.items, req.user.id, {
      withChecked: true
    });

    if (parsed.error) {
      return res.status(400).json({ message: parsed.error });
    }

    fields.items = parsed.lines;
  }

  const updated = await db.shoppingLists.update(list.id, fields);

  res.json(await enrichShoppingList(updated));
});

exports.deleteShoppingList = asyncHandler(async (req, res) => {
  const list = await db.shoppingLists.findByIdAndUser(req.params.id, req.user.id);

  if (!list) {
    return res.status(404).json({
      message: "Liste introuvable"
    });
  }

  await db.shoppingLists.delete(list.id);

  res.json({ message: "Liste supprimée" });
});
