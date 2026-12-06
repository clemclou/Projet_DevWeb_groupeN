const bcrypt = require("bcryptjs");
const { connection } = require("../models");
const db = require("..");

const hash = (password) => bcrypt.hash(password, 12);

const seed = async () => {
    await connection.sync({ force: true });

    const admin = await db.users.create({
        name: "Administrateur",
        email: "admin@recipehub.com",
        password: await hash("Admin12345"),
        role: "ADMIN",
    });

    const alice = await db.users.create({
        name: "Alice",
        email: "alice@recipehub.com",
        password: await hash("Alice12345"),
        role: "USER",
    });

    const bob = await db.users.create({
        name: "Bob",
        email: "bob@recipehub.com",
        password: await hash("Bob1234567"),
        role: "USER",
    });

    const publicIngredients = [
        ["Farine", "g"], ["Sucre", "g"], ["Sel", "g"], ["Pâtes", "g"], ["Riz", "g"],
        ["Huile d'olive", "ml"], ["Chocolat noir", "g"], ["Œuf", "pièce"], ["Lait", "ml"],
        ["Beurre", "g"], ["Parmesan", "g"], ["Lardons", "g"], ["Poulet", "g"],
        ["Tomate", "pièce"], ["Oignon", "pièce"], ["Courgette", "pièce"], ["Pomme", "pièce"],
        ["Citron", "pièce"],
    ];

    const ingredients = {};

    for (const [name, unit] of publicIngredients) {
        ingredients[name] = await db.ingredients.create({ name, unit, isPublic: true, userId: admin.id });
    }

    ingredients["Épices de mamie"] = await db.ingredients.create({
        name: "Épices de mamie",
        unit: "g",
        isPublic: false,
        userId: alice.id,
    });

    const line = (name, quantity) => ({ ingredientId: ingredients[name].id, quantity });

    await db.recipes.create({
        title: "Pâtes carbonara",
        description: "Recette rapide pour le soir",
        duration: 22,
        servings: 2,
        instructions: "Cuire les pâtes. Faire revenir les lardons. Mélanger les œufs et le parmesan. Tout mélanger hors du feu.",
        ingredients: [line("Pâtes", 200), line("Lardons", 100), line("Œuf", 2), line("Parmesan", 50)],
        isPublic: true,
        userId: alice.id,
    });

    await db.recipes.create({
        title: "Gâteau au chocolat",
        description: "Recette de famille",
        duration: 40,
        servings: 6,
        instructions: "Faire fondre le chocolat et le beurre. Ajouter le sucre, les œufs puis la farine. Cuire 25 min à 180°C.",
        ingredients: [line("Chocolat noir", 200), line("Beurre", 150), line("Sucre", 120), line("Œuf", 4), line("Farine", 50), line("Épices de mamie", 2)],
        isPublic: false,
        userId: alice.id,
    });

    await db.recipes.create({
        title: "Poulet au citron et riz",
        description: "Plat simple et frais",
        duration: 30,
        servings: 2,
        instructions: "Cuire le riz. Dorer le poulet dans l'huile. Ajouter le jus de citron.",
        ingredients: [line("Poulet", 300), line("Riz", 150), line("Citron", 1), line("Huile d'olive", 15)],
        isPublic: true,
        userId: bob.id,
    });

    await db.recipes.create({
        title: "Ratatouille",
        description: "Légumes du soleil",
        duration: 35,
        servings: 4,
        instructions: "Couper les légumes. Faire revenir l'oignon. Ajouter la courgette et les tomates et laisser mijoter 20 min.",
        ingredients: [line("Courgette", 2), line("Tomate", 3), line("Oignon", 1)],
        isPublic: false,
        userId: bob.id,
    });

    await db.recipes.create({
        title: "Crumble aux pommes",
        description: "Dessert facile",
        duration: 45,
        servings: 4,
        instructions: "Couper les pommes. Mélanger farine, sucre et beurre. Recouvrir les pommes et cuire 30 min.",
        ingredients: [line("Pomme", 4), line("Farine", 150), line("Sucre", 100), line("Beurre", 100)],
        isPublic: true,
        userId: admin.id,
    });

    await db.shoppingLists.create({
        name: "Courses de la semaine",
        items: [
            { ...line("Pâtes", 500), checked: false },
            { ...line("Œuf", 6), checked: true },
            { ...line("Lait", 1000), checked: false },
        ],
        userId: alice.id,
    });

    await db.shoppingLists.create({
        name: "Marché du samedi",
        items: [
            { ...line("Tomate", 6), checked: false },
            { ...line("Courgette", 3), checked: false },
        ],
        userId: bob.id,
    });

    console.log("Données de test ajoutées");
};

seed()
    .catch((error) => {
        console.error("Erreur pendant le seed :", error.message);
        process.exitCode = 1;
    })
    .finally(() => connection.close());
