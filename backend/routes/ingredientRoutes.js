const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
  getIngredients,
  createIngredient,
  updateIngredient,
  deleteIngredient
} = require("../controllers/ingredientController");

router.use(authMiddleware);

router.get("/", getIngredients);
router.post("/", createIngredient);
router.put("/:id", updateIngredient);
router.delete("/:id", deleteIngredient);

module.exports = router;
