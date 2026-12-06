const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("../database");
const asyncHandler = require("../utils/asyncHandler");
const { isNonEmptyString, isEmail, isText, LIMITS } = require("../utils/validators");
const { sanitizeUser } = require("../utils/serializers");



const generateToken = (user) =>
  jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (
    !isNonEmptyString(name) ||
    !isNonEmptyString(email) ||
    typeof password !== "string" ||
    password === ""
  ) {
    return res.status(400).json({
      message: "Tous les champs sont obligatoires"
    });
  }

  if (!isText(name, LIMITS.name)) {
    return res.status(400).json({
      message: `Le nom ne doit pas dépasser ${LIMITS.name} caractères`
    });
  }

  if (!isEmail(email) || email.trim().length > LIMITS.email) {
    return res.status(400).json({
      message: "Adresse email invalide"
    });
  }

  if (password.length < 8 || password.length > 72) {
    return res.status(400).json({
      message: "Le mot de passe doit contenir entre 8 et 72 caractères"
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await db.users.findByEmail(normalizedEmail);

  if (existingUser) {
    return res.status(409).json({
      message: "Cette adresse email est déjà utilisée"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await db.users.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: "USER"
  });

  res.status(201).json({
    message: "Compte créé avec succès",
    token: generateToken(user),
    user: sanitizeUser(user)
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Email et mot de passe obligatoires"
    });
  }

  const user = await db.users.findByEmail(email);

  if (!user) {
    return res.status(401).json({
      message: "Email ou mot de passe incorrect"
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({
      message: "Email ou mot de passe incorrect"
    });
  }

  res.json({
    message: "Connexion réussie",
    token: generateToken(user),
    user: sanitizeUser(user)
  });
});

exports.getMe = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});
