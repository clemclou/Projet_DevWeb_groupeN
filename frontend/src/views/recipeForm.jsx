
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Button from "../components/button";
import IngredientSelector from "../components/ingredientSelector";

function RecipeForm({
    recipes,
    ingredients,
    addRecipe,
    updateRecipe
}) {

    const navigate = useNavigate();
    const { id } = useParams();

    const existingRecipe = recipes.find(recipe =>
        recipe.id === id
    );

    const [title, setTitle] = useState(
        existingRecipe ? existingRecipe.title : ""
    );

    const [description, setDescription] = useState(
        existingRecipe ? existingRecipe.description : ""
    );

    const [instructions, setInstructions] = useState(
        existingRecipe ? existingRecipe.instructions : ""
    );

    const [duration, setDuration] = useState(
        existingRecipe ? existingRecipe.duration : 30
    );

    const [servings, setServings] = useState(
        existingRecipe ? existingRecipe.servings : 2
    );

    const [isPublic, setIsPublic] = useState(
        existingRecipe ? existingRecipe.isPublic : false
    );

    const [recipeIngredients, setRecipeIngredients] = useState(
        existingRecipe ? existingRecipe.ingredients : []
    );

    const [error, setError] = useState("");

    async function handleSubmit(event) {

        event.preventDefault();
        setError("");

        if (
            !title.trim() ||
            !description.trim() ||
            !instructions.trim()
        ) {
            setError("Veuillez remplir tous les champs obligatoires.");
            return;
        }

        const invalidIngredient = recipeIngredients.some(line =>
            !ingredients.some(ingredient =>
                ingredient.id === line.ingredientId
            )
        );

        if (invalidIngredient) {
            setError("Veuillez retirer les ingrédients supprimés.");
            return;
        }

        const recipe = {
            title: title.trim(),
            description: description.trim(),
            instructions: instructions.trim(),
            duration: Number(duration),
            servings: Number(servings),
            isPublic: isPublic,
            ingredients: recipeIngredients
        };

        const success = existingRecipe
            ? await updateRecipe(existingRecipe.id, recipe)
            : await addRecipe(recipe);

        if (success) {
            navigate("/recipes");
        }
    }

    if (id && !existingRecipe) {
        return <h1>Recette introuvable</h1>;
    }

    return (
        <div>

            <h1>
                {existingRecipe
                    ? "Modifier la recette"
                    : "Nouvelle recette"
                }
            </h1>

            <form
                className="recipe-form"
                onSubmit={handleSubmit}
            >

                <div className="form-group">

                    <label htmlFor="title">
                        Nom de la recette
                    </label>

                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={event =>
                            setTitle(event.target.value)
                        }
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="description">
                        Description
                    </label>

                    <textarea
                        id="description"
                        value={description}
                        onChange={event =>
                            setDescription(event.target.value)
                        }
                        rows={3}
                        required
                    />

                </div>

                <div className="form-row">

                    <div className="form-group">

                        <label htmlFor="duration">
                            Durée (minutes)
                        </label>

                        <input
                            id="duration"
                            type="number"
                            min="1"
                            value={duration}
                            onChange={event =>
                                setDuration(event.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="servings">
                            Nombre de personnes
                        </label>

                        <input
                            id="servings"
                            type="number"
                            min="1"
                            value={servings}
                            onChange={event =>
                                setServings(event.target.value)
                            }
                            required
                        />

                    </div>

                </div>

                <h2>Ingrédients</h2>

                <IngredientSelector
                    ingredients={ingredients}
                    items={recipeIngredients}
                    onChange={setRecipeIngredients}
                />

                <div className="form-group">

                    <label htmlFor="instructions">
                        Instructions de préparation
                    </label>

                    <textarea
                        id="instructions"
                        value={instructions}
                        onChange={event =>
                            setInstructions(event.target.value)
                        }
                        placeholder={"1. Première étape...\n2. Deuxième étape..."}
                        rows={8}
                        required
                    />

                </div>

                <label className="checkbox-group">

                    <input
                        type="checkbox"
                        checked={isPublic}
                        onChange={event =>
                            setIsPublic(event.target.checked)
                        }
                    />

                    Rendre cette recette publique

                </label>

                {error && (
                    <p className="form-error">{error}</p>
                )}

                <div className="form-actions">

                    <Button
                        content="Annuler"
                        color="var(--neutral-solid)"
                        handleClick={() => navigate("/recipes")}
                    />

                    <button
                        type="submit"
                        className="custom-button submit-button"
                    >
                        {existingRecipe
                            ? "Enregistrer"
                            : "Créer la recette"
                        }
                    </button>

                </div>

            </form>

        </div>
    );
}

export default RecipeForm;
