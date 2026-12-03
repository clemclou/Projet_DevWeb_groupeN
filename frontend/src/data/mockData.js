
export const ingredients = [
    { id: "1", name: "Farine", unit: "g", isPublic: true, userId: "1" },
    { id: "2", name: "Lait", unit: "ml", isPublic: true, userId: "1" },
    { id: "3", name: "Œufs", unit: "pièce", isPublic: true, userId: "1" },
    { id: "4", name: "Chocolat", unit: "g", isPublic: true, userId: "1" },
    { id: "5", name: "Tomates", unit: "g", isPublic: true, userId: "1" },
    { id: "6", name: "Beurre", unit: "g", isPublic: true, userId: "1" },
    { id: "7", name: "Sucre", unit: "g", isPublic: true, userId: "1" },
    { id: "8", name: "Pâtes", unit: "g", isPublic: true, userId: "1" },
    { id: "9", name: "Guanciale", unit: "g", isPublic: true, userId: "1" },
    { id: "10", name: "Pecorino", unit: "g", isPublic: true, userId: "1" },
    { id: "11", name: "Mozzarella", unit: "g", isPublic: true, userId: "1" },
    { id: "12", name: "Pâte à pizza", unit: "pièce", isPublic: true, userId: "1" },
    { id: "13", name: "Sauce tomate", unit: "g", isPublic: true, userId: "1" },
    { id: "14", name: "Poivre", unit: "g", isPublic: true, userId: "1" }
];

export const recipes = [
    {
        id: "1",
        title: "Pâtes carbonara",
        description: "Une recette italienne simple et rapide.",
        instructions: "1. Faire cuire les pâtes.\n2. Faire revenir le guanciale.\n3. Mélanger les jaunes d'œufs avec le pecorino.\n4. Ajouter les pâtes et le guanciale.\n5. Hors du feu, ajouter la préparation aux œufs.\n6. Poivrer et servir.",
        duration: 25,
        servings: 4,
        isPublic: true,
        userId: "1",
        ingredients: [
            { ingredientId: "8", quantity: 400 },
            { ingredientId: "9", quantity: 150 },
            { ingredientId: "3", quantity: 4 },
            { ingredientId: "10", quantity: 100 },
            { ingredientId: "14", quantity: 2 }
        ]
    },
    {
        id: "2",
        title: "Pizza maison",
        description: "Pizza à la tomate et à la mozzarella.",
        instructions: "1. Préchauffer le four à 220°C.\n2. Étaler la pâte.\n3. Répartir la sauce tomate.\n4. Ajouter les tomates et la mozzarella.\n5. Enfourner pendant 15 à 20 minutes.",
        duration: 40,
        servings: 2,
        isPublic: false,
        userId: "1",
        ingredients: [
            { ingredientId: "12", quantity: 1 },
            { ingredientId: "13", quantity: 100 },
            { ingredientId: "5", quantity: 100 },
            { ingredientId: "11", quantity: 150 }
        ]
    },
    {
        id: "3",
        title: "Brownie au chocolat",
        description: "Un délicieux brownie fondant.",
        instructions: "1. Préchauffer le four à 180°C.\n2. Faire fondre le chocolat et le beurre.\n3. Mélanger les œufs et le sucre.\n4. Ajouter le chocolat fondu puis la farine.\n5. Verser dans un moule.\n6. Enfourner pendant 20 à 25 minutes.\n7. Laisser refroidir.",
        duration: 35,
        servings: 6,
        isPublic: true,
        userId: "1",
        ingredients: [
            { ingredientId: "4", quantity: 200 },
            { ingredientId: "6", quantity: 150 },
            { ingredientId: "3", quantity: 3 },
            { ingredientId: "1", quantity: 80 },
            { ingredientId: "7", quantity: 120 }
        ]
    }
];

export const shoppingLists = [
    {
        id: "1",
        name: "Courses de la semaine",
        userId: "1",
        items: [
            { ingredientId: "1", quantity: 500, checked: false },
            { ingredientId: "2", quantity: 1000, checked: true },
            { ingredientId: "3", quantity: 6, checked: false }
        ]
    },
    {
        id: "2",
        name: "Repas du dimanche",
        userId: "1",
        items: [
            { ingredientId: "8", quantity: 400, checked: false },
            { ingredientId: "5", quantity: 200, checked: false }
        ]
    }
];
