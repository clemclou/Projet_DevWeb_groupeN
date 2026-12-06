const jwt = require("jsonwebtoken");
const db = require("../database");
const { sanitizeUser } = require("../utils/serializers");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentification requise"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await db.users.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "Utilisateur introuvable"
      });
    }

    req.user = sanitizeUser(user);
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Token invalide ou expiré"
    });
  }
};

module.exports = authMiddleware;
