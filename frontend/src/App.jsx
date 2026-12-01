
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/sidebar";

import Dashboard from "./views/dashboard";
import Recipes from "./views/recipes";
import Ingredients from "./views/ingredients";
import ShoppingLists from "./views/shoppingLists";
import Explore from "./views/explore";
import RecipeForm from "./views/recipeForm";
import RecipeDetails from "./views/recipeDetails";

import { recipes as initialRecipes } from "./data/mockData";

import "./App.css";

function App() {

    const [recipes, setRecipes] = useState(initialRecipes);

    function addRecipe(recipe) {
        const newRecipe = {
            ...recipe,
            id: Date.now(),
            userId: 1
        };

        setRecipes(previous => [...previous, newRecipe]);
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

    return (
        <BrowserRouter>
            <div className="app">

                <Sidebar />

                <main className="main-content">
                    <Routes>

                        <Route path="/" element={
                            <Dashboard recipes={recipes} />
                        } />

                        <Route path="/recipes" element={
                            <Recipes
                                recipes={recipes}
                                deleteRecipe={deleteRecipe}
                            />
                        } />

                        <Route path="/recipes/new" element={
                            <RecipeForm
                                recipes={recipes}
                                addRecipe={addRecipe}
                                updateRecipe={updateRecipe}
                            />
                        } />

                        <Route path="/recipes/:id/edit" element={
                            <RecipeForm
                                recipes={recipes}
                                addRecipe={addRecipe}
                                updateRecipe={updateRecipe}
                            />
                        } />

                        <Route path="/recipes/:id" element={
                            <RecipeDetails recipes={recipes} />
                        } />

                        <Route path="/ingredients" element={
                            <Ingredients />
                        } />

                        <Route path="/shopping-lists" element={
                            <ShoppingLists />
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
