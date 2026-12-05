
import { useParams, useNavigate } from "react-router-dom";
import {
    Clock,
    Users,
    Globe,
    Lock,
    ShoppingCart
} from "lucide-react";

import Button from "../components/button";

function RecipeDetails({
    recipes,
    ingredients,
    createListFromRecipe
}) {

    const { id } = useParams();
    const navigate = useNavigate();

    const recipe = recipes.find(recipe =>
        recipe.id === id
    );

    if (!recipe) {
        return <h1>Recette introuvable</h1>;
    }

    async function handleCreateList() {

        const success = await createListFromRecipe(recipe);

        if (success) {
            navigate("/shopping-lists");
        }
    }

    return (
        <div>

            <Button
                content="Retour aux recettes"
                handleClick={() => navigate("/recipes")}
            />

            <div className="recipe-details">

                <h1>{recipe.title}</h1>

                {recipe.author && (
                    <p className="muted-text">
                        Recette proposée par {recipe.author.name}
                    </p>
                )}

                <div className="recipe-info">

                    <span>
                        <Clock size={20} />
                        {recipe.duration} minutes
                    </span>

                    <span>
                        <Users size={20} />
                        {recipe.servings} personnes
                    </span>

                    <span>
                        {recipe.isPublic
                            ? <Globe size={20} />
                            : <Lock size={20} />
                        }

                        {recipe.isPublic ? "Publique" : "Privée"}
                    </span>

                </div>

                <h2>Description</h2>

                <p>{recipe.description}</p>

                <h2>Ingrédients</h2>

                <div className="recipe-ingredient-list">

                    {recipe.ingredients.map(item => {

                        const ingredient = ingredients.find(element =>
                            element.id === item.ingredientId
                        );

                        return (
                            <div
                                className="recipe-ingredient"
                                key={item.ingredientId}
                            >

                                <span>
                                    {ingredient?.name ||
                                        item.name ||
                                        "Ingrédient supprimé"}
                                </span>

                                <strong>
                                    {item.quantity}{" "}
                                    {ingredient?.unit || item.unit}
                                </strong>

                            </div>
                        );
                    })}

                    {recipe.ingredients.length === 0 && (
                        <p>Aucun ingrédient renseigné.</p>
                    )}

                </div>

                {recipe.ingredients.length > 0 &&
                    recipe.ingredients.every(line =>
                        ingredients.some(ingredient =>
                            ingredient.id === line.ingredientId
                        )
                    ) && (

                        <button
                            className="custom-button submit-button button-with-icon"
                            onClick={handleCreateList}
                        >
                            <ShoppingCart size={18} />
                            Générer une liste de courses
                        </button>

                    )}

                <h2>Instructions de préparation</h2>

                <p>{recipe.instructions}</p>

            </div>

        </div>
    );
}

export default RecipeDetails;
