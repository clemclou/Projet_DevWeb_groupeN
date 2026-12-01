
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../components/button";

function RecipeForm({ recipes, addRecipe, updateRecipe }) {

    const navigate = useNavigate();
    const { id } = useParams();

    const existingRecipe = recipes.find(recipe =>
        recipe.id === Number(id)
    );

    const [title, setTitle] = useState(
        existingRecipe ? existingRecipe.title : ""
    );

    const [description, setDescription] = useState(
        existingRecipe ? existingRecipe.description : ""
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

    function handleSubmit(event) {

        event.preventDefault();

        if (title.trim() === "" || description.trim() === "") {
            return;
        }

        const recipe = {
            title: title.trim(),
            description: description.trim(),
            duration: Number(duration),
            servings: Number(servings),
            isPublic: isPublic
        };

        if (existingRecipe) {
            updateRecipe(existingRecipe.id, recipe);
        } else {
            addRecipe(recipe);
        }

        navigate("/recipes");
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
                    <label htmlFor="title">Nom de la recette</label>

                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={event => setTitle(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>

                    <textarea
                        id="description"
                        value={description}
                        onChange={event =>
                            setDescription(event.target.value)
                        }
                        rows={5}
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

                <div className="form-actions">

                    <Button
                        content="Annuler"
                        color="#7a8980"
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
