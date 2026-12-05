
import { useState, useEffect } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Sidebar from "./components/sidebar";
import ProtectedRoute from "./components/protectedRoute";

import Dashboard from "./views/dashboard";
import Recipes from "./views/recipes";
import Ingredients from "./views/ingredients";
import ShoppingLists from "./views/shoppingLists";
import ShoppingListForm from "./views/shoppingListForm";
import Explore from "./views/explore";
import RecipeForm from "./views/recipeForm";
import RecipeDetails from "./views/recipeDetails";
import Login from "./views/login";
import Register from "./views/register";
import Admin from "./views/admin";

import { useAuth } from "./context/authContext";
import { apiRequest } from "./services/api";

import "./App.css";

function Workspace() {

    const { user } = useAuth();

    const [recipes, setRecipes] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    const [shoppingLists, setShoppingLists] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    async function loadData() {

        const [
            recipeData,
            ingredientData,
            shoppingListData
        ] = await Promise.all([
            apiRequest("/recipes"),
            apiRequest("/ingredients"),
            apiRequest("/shopping-lists")
        ]);

        setRecipes(recipeData);
        setIngredients(ingredientData);
        setShoppingLists(shoppingListData);
    }

    useEffect(() => {

        async function initialize() {

            try {

                await loadData();

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);
            }
        }

        initialize();

    }, []);

    async function performRequest(endpoint, method, body = null) {

        setError("");

        try {

            await apiRequest(endpoint, method, body);

        } catch (error) {

            setError(error.message);
            return false;
        }

        try {

            await loadData();

        } catch (error) {

            setError(
                "Modification enregistrée, mais actualisation impossible : "
                + error.message
            );
        }

        return true;
    }

    // Recettes

    async function addRecipe(recipe) {
        return performRequest("/recipes", "POST", recipe);
    }

    async function updateRecipe(id, recipe) {
        return performRequest(`/recipes/${id}`, "PUT", recipe);
    }

    async function deleteRecipe(id) {
        return performRequest(`/recipes/${id}`, "DELETE");
    }

    // Ingrédients

    async function addIngredient(ingredient) {
        return performRequest(
            "/ingredients",
            "POST",
            ingredient
        );
    }

    async function updateIngredient(id, ingredient) {
        return performRequest(
            `/ingredients/${id}`,
            "PUT",
            ingredient
        );
    }

    async function deleteIngredient(id) {
        return performRequest(
            `/ingredients/${id}`,
            "DELETE"
        );
    }

    // Listes de courses

    async function addShoppingList(list) {
        return performRequest(
            "/shopping-lists",
            "POST",
            list
        );
    }

    async function updateShoppingList(id, list) {
        return performRequest(
            `/shopping-lists/${id}`,
            "PUT",
            list
        );
    }

    async function deleteShoppingList(id) {
        return performRequest(
            `/shopping-lists/${id}`,
            "DELETE"
        );
    }

    async function toggleShoppingItem(listId, ingredientId) {

        const list = shoppingLists.find(element =>
            element.id === listId
        );

        if (!list) return false;

        const items = list.items.map(item => ({
            ingredientId: item.ingredientId,
            quantity: item.quantity,
            checked: item.ingredientId === ingredientId
                ? !item.checked
                : item.checked
        }));

        return updateShoppingList(listId, { items });
    }

    async function createListFromRecipe(recipe) {

        const inaccessible = recipe.ingredients.some(line =>
            !ingredients.some(ingredient =>
                ingredient.id === line.ingredientId
            )
        );

        if (inaccessible) {

            setError(
                "Certains ingrédients de cette recette ne sont pas accessibles."
            );

            return false;
        }

        const items = recipe.ingredients.map(line => ({
            ingredientId: line.ingredientId,
            quantity: line.quantity,
            checked: false
        }));

        return addShoppingList({
            name: `Courses : ${recipe.title}`,
            items: items
        });
    }

    // Recettes appartenant à l'utilisateur connecté

    const myRecipes = recipes.filter(recipe =>
        recipe.userId === user.id
    );

    const myIngredients = ingredients.filter(ingredient =>
        ingredient.userId === user.id
    );

    return (
        <div className="app">

            <Sidebar />

            <main className="main-content">

                {error && (
                    <div className="global-error">

                        <span>{error}</span>

                        <button onClick={() => setError("")}>
                            Fermer
                        </button>

                    </div>
                )}

                {loading ? (

                    <p>Chargement des données...</p>

                ) : (

                    <Routes>

                        <Route path="/" element={
                            <Dashboard
                                recipes={myRecipes}
                                ingredients={myIngredients}
                                shoppingLists={shoppingLists}
                            />
                        } />

                        <Route path="/recipes" element={
                            <Recipes
                                recipes={myRecipes}
                                deleteRecipe={deleteRecipe}
                            />
                        } />

                        <Route path="/recipes/new" element={
                            <RecipeForm
                                key="new"
                                recipes={myRecipes}
                                ingredients={ingredients}
                                addRecipe={addRecipe}
                                updateRecipe={updateRecipe}
                            />
                        } />

                        <Route path="/recipes/:id/edit" element={
                            <RecipeForm
                                key="edit"
                                recipes={myRecipes}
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

                        <Route path="/admin" element={
                            <ProtectedRoute adminOnly={true}>
                                <Admin />
                            </ProtectedRoute>
                        } />

                        <Route path="*" element={
                            <h1>Page introuvable</h1>
                        } />

                    </Routes>

                )}

            </main>

        </div>
    );
}

function App() {

    const { user, loading } = useAuth();

    if (loading) {
        return <p>Chargement...</p>;
    }

    return (
        <BrowserRouter>

            <Routes>

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/*" element={
                    user ? (
                        <ProtectedRoute>
                            <Workspace key={user.id} />
                        </ProtectedRoute>
                    ) : (
                        <Navigate to="/login" replace />
                    )
                } />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
