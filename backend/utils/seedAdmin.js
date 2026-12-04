const bcrypt = require("bcryptjs");
const db = require("../database");

module.exports = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD non définis : aucun administrateur créé");
    return;
  }

  const existing = await db.users.findByEmail(email);

  if (existing) {
    return;
  }

  await db.users.create({
    name: "Administrateur",
    email: email.trim().toLowerCase(),
    password: await bcrypt.hash(password, 12),
    role: "ADMIN"
  });

  console.log(`Compte administrateur créé (${email})`);
};
