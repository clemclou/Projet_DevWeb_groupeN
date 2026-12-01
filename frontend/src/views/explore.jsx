
import RecipeCard from "../components/recipeCard";

function Explore({ recipes }) {

    const publicRecipes = recipes.filter(recipe =>
        recipe.isPublic === true
    );

    return (
        <div>

            <h1>Découvrir</h1>

            <p className="subtitle">
                Découvrez les recettes partagées par les utilisateurs.
            </p>

            <div className="recipes-grid">

                {publicRecipes.map(recipe => (
                    <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                    />
                ))}

            </div>

            {publicRecipes.length === 0 && (
                <div className="empty-state">
                    Aucune recette publique disponible.
                </div>
            )}

        </div>
    );
}

export default Explore;
