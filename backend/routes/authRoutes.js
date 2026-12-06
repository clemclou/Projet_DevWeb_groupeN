const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.LOGIN_RATE_LIMIT) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    message: "Trop de tentatives de connexion, réessayez dans 15 minutes"
  }
});

const {
  register,
  login,
  getMe
} = require("../controllers/authController");

const authMiddleware = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", loginLimiter, login);
router.get("/me", authMiddleware, getMe);

module.exports = router;
