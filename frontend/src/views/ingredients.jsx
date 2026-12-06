
import { useState, useEffect } from "react";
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
import { useAuth } from "../context/authContext";
import { apiRequest } from "../services/api";

function Ingredients({
    ingredients,
    addIngredient,
    updateIngredient,
    deleteIngredient
}) {

    const { user } = useAuth();

    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editingIngredient, setEditingIngredient] = useState(null);
    const [selectedIngredient, setSelectedIngredient] = useState(null);

    const [results, setResults] = useState([]);
    const [error, setError] = useState("");
    const [searching, setSearching] = useState(false);

    // Recherche des ingrédients côté serveur

    useEffect(() => {

        if (search.trim() === "") {
            setError("");
            setResults([]);
            setSearching(false);
            return;
        }

        let cancelled = false;

        setSearching(true);
        setError("");
        setResults([]);

        async function searchIngredients() {

            try {

                const data = await apiRequest(
                    `/ingredients?search=${encodeURIComponent(search.trim())}`
                );

                if (!cancelled) {
                    setResults(data);
                }

            } catch (error) {

                if (!cancelled) {
                    setError(error.message);
                }

            } finally {

                if (!cancelled) {
                    setSearching(false);
                }
            }
        }

        const timer = setTimeout(searchIngredients, 300);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };

    }, [search, ingredients]);

    const filteredIngredients = search.trim() === ""
        ? ingredients
        : results;

    // Création et modification

    function openCreateForm() {
        setEditingIngredient(null);
        setShowForm(true);
    }

    function openEditForm(ingredient) {
        setEditingIngredient(ingredient);
        setShowForm(true);
    }

    async function saveIngredient(ingredient) {

        const success = editingIngredient
            ? await updateIngredient(
                editingIngredient.id,
                ingredient
            )
            : await addIngredient(ingredient);

        if (success) {
            setShowForm(false);
        }
    }

    // Suppression

    async function confirmDelete() {

        const success = await deleteIngredient(
            selectedIngredient.id
        );

        if (success) {
            setSelectedIngredient(null);
        }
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

            {error && (
                <p className="global-error">
                    {error}
                </p>
            )}

            {searching && (
                <p className="muted-text">
                    Recherche en cours...
                </p>
            )}

            {!searching && !error && (
                <p className="results-count">
                    {filteredIngredients.length} ingrédient(s)
                </p>
            )}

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

                                    {(ingredient.userId === user.id ||
                                        user.role === "ADMIN") && (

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

                {!searching &&
                    !error &&
                    filteredIngredients.length === 0 && (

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
