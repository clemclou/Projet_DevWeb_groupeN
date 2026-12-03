
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/sidebar";

import Dashboard from "./views/dashboard";
import Recipes from "./views/recipes";
import Ingredients from "./views/ingredients";
import ShoppingLists from "./views/shoppingLists";
import ShoppingListForm from "./views/shoppingListForm";
import Explore from "./views/explore";
import RecipeForm from "./views/recipeForm";
import RecipeDetails from "./views/recipeDetails";

import {
    recipes as initialRecipes,
    ingredients as initialIngredients,
    shoppingLists as initialShoppingLists
} from "./data/mockData";

import "./App.css";

function App() {

    const [recipes, setRecipes] = useState(initialRecipes);
    const [ingredients, setIngredients] = useState(initialIngredients);
    const [shoppingLists, setShoppingLists] = useState(initialShoppingLists);

    // Gestion des recettes

    function addRecipe(recipe) {
        setRecipes(previous => [
            ...previous,
            {
                ...recipe,
                id: crypto.randomUUID(),
                userId: "1"
            }
        ]);
    }

    function updateRecipe(id, updatedRecipe) {
        setRecipes(previous => previous.map(recipe =>
            recipe.id === id
                ? { ...recipe, ...updatedRecipe }
                : recipe
        ));
    }

    function deleteRecipe(id) {
        setRecipes(previous => previous.filter(recipe =>
            recipe.id !== id
        ));
    }

    // Gestion des ingrédients

    function addIngredient(ingredient) {
        setIngredients(previous => [
            ...previous,
            {
                ...ingredient,
                id: crypto.randomUUID(),
                userId: "1"
            }
        ]);
    }

    function updateIngredient(id, updatedIngredient) {
        setIngredients(previous => previous.map(ingredient =>
            ingredient.id === id
                ? { ...ingredient, ...updatedIngredient }
                : ingredient
        ));
    }

    function deleteIngredient(id) {
        setIngredients(previous => previous.filter(ingredient =>
            ingredient.id !== id
        ));
    }

    // Gestion des listes de courses

    function addShoppingList(list) {
        setShoppingLists(previous => [
            ...previous,
            {
                ...list,
                id: crypto.randomUUID(),
                userId: "1"
            }
        ]);
    }

    function updateShoppingList(id, updatedList) {
        setShoppingLists(previous => previous.map(list =>
            list.id === id
                ? { ...list, ...updatedList }
                : list
        ));
    }

    function deleteShoppingList(id) {
        setShoppingLists(previous => previous.filter(list =>
            list.id !== id
        ));
    }

    function toggleShoppingItem(listId, ingredientId) {
        setShoppingLists(previous => previous.map(list =>
            list.id === listId
                ? {
                    ...list,
                    items: list.items.map(item =>
                        item.ingredientId === ingredientId
                            ? { ...item, checked: !item.checked }
                            : item
                    )
                }
                : list
        ));
    }

    function createListFromRecipe(recipe) {

        const items = recipe.ingredients
            .filter(line => ingredients.some(ingredient =>
                ingredient.id === line.ingredientId
            ))
            .map(line => ({
                ingredientId: line.ingredientId,
                quantity: line.quantity,
                checked: false
            }));

        addShoppingList({
            name: `Courses : ${recipe.title}`,
            items: items
        });
    }

    return (
        <BrowserRouter>
            <div className="app">

                <Sidebar />

                <main className="main-content">
                    <Routes>

                        <Route path="/" element={
                            <Dashboard
                                recipes={recipes}
                                ingredients={ingredients}
                                shoppingLists={shoppingLists}
                            />
                        } />

                        <Route path="/recipes" element={
                            <Recipes
                                recipes={recipes}
                                deleteRecipe={deleteRecipe}
                            />
                        } />

                        <Route path="/recipes/new" element={
                            <RecipeForm
                                key="new"
                                recipes={recipes}
                                ingredients={ingredients}
                                addRecipe={addRecipe}
                                updateRecipe={updateRecipe}
                            />
                        } />

                        <Route path="/recipes/:id/edit" element={
                            <RecipeForm
                                key="edit"
                                recipes={recipes}
                                ingredients={ingredients}
                                addRecipe={addRecipe}
                                updateRecipe={updateRecipe}
                            />
                        } />

                        <Route path="/recipes/:id" element={
                            <RecipeDetails
                                recipes={recipes}
                                ingredients={ingredients}
                                createListFromRecipe={createListFromRecipe}
                            />
                        } />

                        <Route path="/ingredients" element={
                            <Ingredients
                                ingredients={ingredients}
                                addIngredient={addIngredient}
                                updateIngredient={updateIngredient}
                                deleteIngredient={deleteIngredient}
                            />
                        } />

                        <Route path="/shopping-lists" element={
                            <ShoppingLists
                                shoppingLists={shoppingLists}
                                ingredients={ingredients}
                                deleteShoppingList={deleteShoppingList}
                                toggleShoppingItem={toggleShoppingItem}
                            />
                        } />

                        <Route path="/shopping-lists/new" element={
                            <ShoppingListForm
                                key="new"
                                shoppingLists={shoppingLists}
                                ingredients={ingredients}
                                addShoppingList={addShoppingList}
                                updateShoppingList={updateShoppingList}
                            />
                        } />

                        <Route path="/shopping-lists/:id/edit" element={
                            <ShoppingListForm
                                key="edit"
                                shoppingLists={shoppingLists}
                                ingredients={ingredients}
                                addShoppingList={addShoppingList}
                                updateShoppingList={updateShoppingList}
                            />
                        } />

                        <Route path="/explore" element={
                            <Explore recipes={recipes} />
                        } />

                        <Route path="*" element={
                            <h1>Page introuvable</h1>
                        } />

                    </Routes>
                </main>

            </div>
        </BrowserRouter>
    );
}

export default App;
