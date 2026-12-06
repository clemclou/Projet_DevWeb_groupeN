const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  getShoppingLists,
  createShoppingList,
  updateShoppingList,
  deleteShoppingList
} = require("../controllers/shoppingListController");

router.use(authMiddleware);

router.get("/", getShoppingLists);
router.post("/", createShoppingList);
router.put("/:id", updateShoppingList);
router.delete("/:id", deleteShoppingList);

module.exports = router;
