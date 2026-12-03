
import { useState } from "react";
import {
    Search,
    Pencil,
    Trash2,
    Globe,
    Lock
} from "lucide-react";

import Button from "../components/button";
import ConfirmModal from "../components/confirmModal";
import IngredientForm from "../components/ingredientForm";

function Ingredients({
    ingredients,
    addIngredient,
    updateIngredient,
    deleteIngredient
}) {

    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingIngredient, setEditingIngredient] = useState(null);
    const [selectedIngredient, setSelectedIngredient] = useState(null);

    const filteredIngredients = ingredients.filter(ingredient =>
        ingredient.name.toLowerCase().includes(search.toLowerCase())
    );

    function openCreateForm() {
        setEditingIngredient(null);
        setShowForm(true);
    }

    function openEditForm(ingredient) {
        setEditingIngredient(ingredient);
        setShowForm(true);
    }

    function saveIngredient(ingredient) {

        if (editingIngredient) {
            updateIngredient(editingIngredient.id, ingredient);
        } else {
            addIngredient(ingredient);
        }

        setShowForm(false);
    }

    function confirmDelete() {
        deleteIngredient(selectedIngredient.id);
        setSelectedIngredient(null);
    }

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Ingrédients</h1>

                    <p className="subtitle">
                        Gérez les ingrédients de vos recettes.
                    </p>
                </div>

                <Button
                    content="+ Nouvel ingrédient"
                    handleClick={openCreateForm}
                />

            </div>

            <div className="search-bar">
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Rechercher un ingrédient..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />
            </div>

            <p className="results-count">
                {filteredIngredients.length} ingrédient(s)
            </p>

            <div className="table-container">

                <table className="data-table">

                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Unité</th>
                            <th>Visibilité</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredIngredients.map(ingredient => (
                            <tr key={ingredient.id}>

                                <td>{ingredient.name}</td>
                                <td>{ingredient.unit}</td>

                                <td>
                                    <span className="recipe-visibility">
                                        {ingredient.isPublic
                                            ? <Globe size={16} />
                                            : <Lock size={16} />
                                        }

                                        {ingredient.isPublic
                                            ? "Public"
                                            : "Privé"
                                        }
                                    </span>
                                </td>

                                <td>
                                    {ingredient.userId === "1" && (
                                        <div className="table-actions">

                                            <button
                                                className="icon-button"
                                                title="Modifier"
                                                onClick={() =>
                                                    openEditForm(ingredient)
                                                }
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            <button
                                                className="icon-button delete-button"
                                                title="Supprimer"
                                                onClick={() =>
                                                    setSelectedIngredient(ingredient)
                                                }
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>
                                    )}
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

                {filteredIngredients.length === 0 && (
                    <p className="empty-table">
                        Aucun ingrédient trouvé.
                    </p>
                )}

            </div>

            {showForm && (
                <IngredientForm
                    ingredient={editingIngredient}
                    onSave={saveIngredient}
                    onCancel={() => setShowForm(false)}
                />
            )}

            {selectedIngredient && (
                <ConfirmModal
                    title="Supprimer l'ingrédient"
                    message={`Voulez-vous vraiment supprimer ${selectedIngredient.name} ?`}
                    onConfirm={confirmDelete}
                    onCancel={() => setSelectedIngredient(null)}
                />
            )}

        </div>
    );
}

export default Ingredients;
