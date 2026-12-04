const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const {
  getDashboard,
  getUsers,
  changeUserRole,
  deleteUser
} = require("../controllers/adminController");

router.use(authMiddleware, adminMiddleware);

router.get("/dashboard", getDashboard);
router.get("/users", getUsers);
router.patch("/users/:id/role", changeUserRole);
router.delete("/users/:id", deleteUser);

module.exports = router;
