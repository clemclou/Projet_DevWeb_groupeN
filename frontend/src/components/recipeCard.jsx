
import {
    Utensils,
    Clock,
    Users,
    Globe,
    Lock,
    Pencil,
    Trash2
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Button from "./button";

function RecipeCard({ recipe, onDelete, editable = false }) {

    const navigate = useNavigate();

    return (
        <div className="recipe-card">

            <div className="recipe-card-header">
                <Utensils size={28} />

                <span className="recipe-visibility">
                    {recipe.isPublic
                        ? <Globe size={16} />
                        : <Lock size={16} />
                    }

                    {recipe.isPublic ? "Publique" : "Privée"}
                </span>
            </div>

            <h2>{recipe.title}</h2>

            <p className="recipe-description">
                {recipe.description}
            </p>

            <div className="recipe-info">

                <span>
                    <Clock size={17} />
                    {recipe.duration} min
                </span>

                <span>
                    <Users size={17} />
                    {recipe.servings} pers.
                </span>

            </div>

            <div className="recipe-actions">

                <Button
                    content="Voir"
                    handleClick={() =>
                        navigate(`/recipes/${recipe.id}`)
                    }
                />

                {editable && (
                    <div className="recipe-edit-actions">

                        <button
                            className="icon-button"
                            title="Modifier"
                            onClick={() =>
                                navigate(`/recipes/${recipe.id}/edit`)
                            }
                        >
                            <Pencil size={20} />
                        </button>

                        <button
                            className="icon-button delete-button"
                            title="Supprimer"
                            onClick={() => onDelete(recipe)}
                        >
                            <Trash2 size={20} />
                        </button>

                    </div>
                )}

            </div>

        </div>
    );
}

export default RecipeCard;
