
import { useState } from "react";
import { Trash2 } from "lucide-react";
import Button from "./button";

function IngredientSelector({
    ingredients,
    items,
    onChange,
    withChecked = false
}) {

    const [ingredientId, setIngredientId] = useState("");
    const [quantity, setQuantity] = useState(1);

    const selectedIngredient = ingredients.find(ingredient =>
        ingredient.id === ingredientId
    );

    function addItem() {

        const numericQuantity = Number(quantity);

        if (
            !selectedIngredient ||
            quantity === "" ||
            !Number.isFinite(numericQuantity) ||
            numericQuantity < 0
        ) {
            return;
        }

        const existingItem = items.find(item =>
            item.ingredientId === ingredientId
        );

        if (existingItem) {

            onChange(items.map(item =>
                item.ingredientId === ingredientId
                    ? {
                        ...item,
                        quantity: item.quantity + numericQuantity
                    }
                    : item
            ));

        } else {

            const newItem = {
                ingredientId: ingredientId,
                quantity: numericQuantity
            };

            if (withChecked) {
                newItem.checked = false;
            }

            onChange([...items, newItem]);
        }

        setIngredientId("");
        setQuantity(1);
    }

    function removeItem(id) {
        onChange(items.filter(item =>
            item.ingredientId !== id
        ));
    }

    function updateQuantity(id, value) {

        const numericQuantity = Number(value);

        if (
            value === "" ||
            !Number.isFinite(numericQuantity) ||
            numericQuantity < 0
        ) {
            return;
        }

        onChange(items.map(item =>
            item.ingredientId === id
                ? { ...item, quantity: numericQuantity }
                : item
        ));
    }

    return (
        <div className="ingredient-selector">

            <div className="ingredient-add-row">

                <div className="form-group">

                    <label>Ingrédient</label>

                    <select
                        value={ingredientId}
                        onChange={event =>
                            setIngredientId(event.target.value)
                        }
                    >

                        <option value="">
                            Choisir un ingrédient
                        </option>

                        {ingredients.map(ingredient => (
                            <option
                                key={ingredient.id}
                                value={ingredient.id}
                            >
                                {ingredient.name}
                            </option>
                        ))}

                    </select>

                </div>

                <div className="form-group quantity-field">

                    <label>
                        Quantité
                        {selectedIngredient
                            ? ` (${selectedIngredient.unit})`
                            : ""
                        }
                    </label>

                    <input
                        type="number"
                        min="0"
                        step="any"
                        value={quantity}
                        onChange={event =>
                            setQuantity(event.target.value)
                        }
                    />

                </div>

                <Button
                    content="Ajouter"
                    handleClick={addItem}
                />

            </div>

            <div className="selected-ingredients">

                {items.map(item => {

                    const ingredient = ingredients.find(element =>
                        element.id === item.ingredientId
                    );

                    return (
                        <div
                            className="selected-ingredient"
                            key={item.ingredientId}
                        >

                            <span>
                                {ingredient
                                    ? ingredient.name
                                    : "Ingrédient supprimé"
                                }
                            </span>

                            <div className="selected-quantity">

                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    value={item.quantity}
                                    onChange={event =>
                                        updateQuantity(
                                            item.ingredientId,
                                            event.target.value
                                        )
                                    }
                                />

                                <span>
                                    {ingredient?.unit}
                                </span>

                                <button
                                    type="button"
                                    className="icon-button delete-button"
                                    title="Retirer"
                                    onClick={() =>
                                        removeItem(item.ingredientId)
                                    }
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>

                        </div>
                    );
                })}

                {items.length === 0 && (
                    <p className="muted-text">
                        Aucun ingrédient ajouté.
                    </p>
                )}

            </div>

        </div>
    );
}

export default IngredientSelector;
