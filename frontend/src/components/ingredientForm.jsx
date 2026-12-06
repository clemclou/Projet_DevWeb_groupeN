
import { useState } from "react";
import Button from "./button";

function IngredientForm({ ingredient, onSave, onCancel }) {

    const [name, setName] = useState(
        ingredient ? ingredient.name : ""
    );

    const [unit, setUnit] = useState(
        ingredient ? ingredient.unit : "g"
    );

    const [isPublic, setIsPublic] = useState(
        ingredient ? ingredient.isPublic : false
    );

    function handleSubmit(event) {

        event.preventDefault();

        if (!name.trim() || !unit.trim()) {
            return;
        }

        onSave({
            name: name.trim(),
            unit: unit.trim(),
            isPublic: isPublic
        });
    }

    return (
        <div className="modal-overlay">

            <form
                className="modal"
                onSubmit={handleSubmit}
                role="dialog"
                aria-modal="true"
                aria-label="Formulaire ingrédient"
            >

                <h2>
                    {ingredient
                        ? "Modifier l'ingrédient"
                        : "Nouvel ingrédient"
                    }
                </h2>

                <div className="form-group">
                    <label htmlFor="ingredient-name">Nom</label>

                    <input
                        id="ingredient-name"
                        type="text"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        placeholder="Ex : Chocolat"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="ingredient-unit">Unité</label>

                    <input
                        id="ingredient-unit"
                        list="ingredient-units"
                        value={unit}
                        onChange={event => setUnit(event.target.value)}
                        required
                    />

                    <datalist id="ingredient-units">
                        <option value="g" />
                        <option value="kg" />
                        <option value="ml" />
                        <option value="L" />
                        <option value="pièce" />
                        <option value="cuillère" />
                    </datalist>
                </div>

                <label className="checkbox-group">
                    <input
                        type="checkbox"
                        checked={isPublic}
                        onChange={event =>
                            setIsPublic(event.target.checked)
                        }
                    />

                    Rendre cet ingrédient public
                </label>

                <div className="modal-actions">

                    <Button
                        content="Annuler"
                        color="var(--neutral-solid)"
                        handleClick={onCancel}
                    />

                    <button
                        type="submit"
                        className="custom-button submit-button"
                    >
                        Enregistrer
                    </button>

                </div>

            </form>

        </div>
    );
}

export default IngredientForm;
