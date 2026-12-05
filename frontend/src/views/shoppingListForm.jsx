
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Button from "../components/button";
import IngredientSelector from "../components/ingredientSelector";

function ShoppingListForm({
    shoppingLists,
    ingredients,
    addShoppingList,
    updateShoppingList
}) {

    const navigate = useNavigate();
    const { id } = useParams();

    const existingList = shoppingLists.find(list =>
        list.id === id
    );

    const [name, setName] = useState(
        existingList ? existingList.name : ""
    );

    const [items, setItems] = useState(
        existingList ? existingList.items : []
    );

    const [error, setError] = useState("");

    async function handleSubmit(event) {

        event.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Le nom de la liste est obligatoire.");
            return;
        }

        const invalidIngredient = items.some(item =>
            !ingredients.some(ingredient =>
                ingredient.id === item.ingredientId
            )
        );

        if (invalidIngredient) {
            setError("Veuillez retirer les ingrédients supprimés.");
            return;
        }

        const list = {
            name: name.trim(),
            items: items
        };

        const success = existingList
            ? await updateShoppingList(existingList.id, list)
            : await addShoppingList(list);

        if (success) {
            navigate("/shopping-lists");
        }
    }

    if (id && !existingList) {
        return <h1>Liste introuvable</h1>;
    }

    return (
        <div>

            <h1>
                {existingList
                    ? "Modifier la liste"
                    : "Nouvelle liste de courses"
                }
            </h1>

            <form
                className="recipe-form"
                onSubmit={handleSubmit}
            >

                <div className="form-group">

                    <label htmlFor="list-name">
                        Nom de la liste
                    </label>

                    <input
                        id="list-name"
                        type="text"
                        value={name}
                        onChange={event =>
                            setName(event.target.value)
                        }
                        placeholder="Ex : Courses du week-end"
                        required
                    />

                </div>

                <h2>Ingrédients à acheter</h2>

                <IngredientSelector
                    ingredients={ingredients}
                    items={items}
                    onChange={setItems}
                    withChecked={true}
                />

                {error && (
                    <p className="form-error">{error}</p>
                )}

                <div className="form-actions">

                    <Button
                        content="Annuler"
                        color="var(--neutral-solid)"
                        handleClick={() =>
                            navigate("/shopping-lists")
                        }
                    />

                    <button
                        type="submit"
                        className="custom-button submit-button"
                    >
                        {existingList
                            ? "Enregistrer"
                            : "Créer la liste"
                        }
                    </button>

                </div>

            </form>

        </div>
    );
}

export default ShoppingListForm;
