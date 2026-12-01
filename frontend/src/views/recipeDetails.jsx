
import { useParams, useNavigate } from "react-router-dom";
import { Clock, Users, Globe, Lock } from "lucide-react";

import Button from "../components/button";

function RecipeDetails({ recipes }) {

    const { id } = useParams();
    const navigate = useNavigate();

    const recipe = recipes.find(recipe =>
        recipe.id === Number(id)
    );

    if (!recipe) {
        return <h1>Recette introuvable</h1>;
    }

    return (
        <div>

            <Button
                content="Retour aux recettes"
                handleClick={() => navigate("/recipes")}
            />

            <div className="recipe-details">

                <h1>{recipe.title}</h1>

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

            </div>

        </div>
    );
}

export default RecipeDetails;
