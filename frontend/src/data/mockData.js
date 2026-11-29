export const recipes = [
    {
        id: 1,
        title: "Pâtes carbonara",
        description: "Une recette italienne simple et rapide.",
        duration: 25,
        servings: 4,
        isPublic: true,
        userId: 1
    },
    {
        id: 2,
        title: "Pizza maison",
        description: "Pizza à la tomate et à la mozzarella.",
        duration: 40,
        servings: 2,
        isPublic: false,
        userId: 1
    },
    {
        id: 3,
        title: "Brownie au chocolat",
        description: "Un délicieux brownie fondant.",
        duration: 35,
        servings: 6,
        isPublic: true,
        userId: 1
    }
];

export const ingredients = [
    { id: 1, name: "Farine", unit: "g" },
    { id: 2, name: "Lait", unit: "ml" },
    { id: 3, name: "Oeufs", unit: "pièce" },
    { id: 4, name: "Chocolat", unit: "g" },
    { id: 5, name: "Tomates", unit: "g" }
];

export const shoppingLists = [
    { id: 1, name: "Courses de la semaine", userId: 1 },
    { id: 2, name: "Repas du dimanche", userId: 1 }
];