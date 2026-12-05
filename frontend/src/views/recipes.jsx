
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

import Button from "../components/button";
import RecipeCard from "../components/recipeCard";
import ConfirmModal from "../components/confirmModal";

function Recipes({ recipes, deleteRecipe }) {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    const filteredRecipes = recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(search.toLowerCase())
    );

    async function confirmDelete() {

        const success = await deleteRecipe(selectedRecipe.id);

        if (success) {
            setSelectedRecipe(null);
        }
    }

    return (
        <div>

            <div className="page-header">

                <div>
                    <h1>Mes recettes</h1>
                    <p className="subtitle">
                        Créez et gérez vos recettes.
                    </p>
                </div>

                <Button
                    content="+ Nouvelle recette"
                    handleClick={() => navigate("/recipes/new")}
                />

            </div>

            <div className="search-bar">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Rechercher une recette..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />

            </div>

            <p className="results-count">
                {filteredRecipes.length} recette(s)
            </p>

            <div className="recipes-grid">

                {filteredRecipes.map(recipe => (
                    <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        editable={true}
                        onDelete={setSelectedRecipe}
                    />
                ))}

            </div>

            {filteredRecipes.length === 0 && (
                <div className="empty-state">
                    Aucune recette trouvée.
                </div>
            )}

            {selectedRecipe !== null && (
                <ConfirmModal
                    title="Supprimer la recette"
                    message={
                        `Voulez-vous vraiment supprimer ${selectedRecipe.title} ?`
                    }
                    onConfirm={confirmDelete}
                    onCancel={() => setSelectedRecipe(null)}
                />
            )}

        </div>
    );
}

export default Recipes;
