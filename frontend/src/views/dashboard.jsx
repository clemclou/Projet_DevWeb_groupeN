import {
    BookOpen,
    Carrot,
    ShoppingCart,
    Utensils
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import {
    recipes,
    ingredients,
    shoppingLists
} from "../data/mockData";

import Button from "../components/button";

function Dashboard() {

    const navigate = useNavigate();

    return (
        <div>

            <h1>Bienvenue sur RecipeHub</h1>

            <p className="subtitle">
                Organisez vos recettes et vos listes de courses.
            </p>

            <div className="stats-grid">

                <div className="stat-card">
                    <BookOpen size={28} />
                    <h2>{recipes.length}</h2>
                    <p>Mes recettes</p>
                </div>

                <div className="stat-card">
                    <Carrot size={28} />
                    <h2>{ingredients.length}</h2>
                    <p>Ingrédients</p>
                </div>

                <div className="stat-card">
                    <ShoppingCart size={28} />
                    <h2>{shoppingLists.length}</h2>
                    <p>Listes de courses</p>
                </div>

            </div>

            <h2>Mes dernières recettes</h2>

            <div className="recent-recipes">

                {recipes.map((recipe) => (
                    <div className="recent-recipe" key={recipe.id}>

                        <Utensils size={20} />

                        <span>{recipe.title}</span>

                        <span className="duration">
                            {recipe.duration} min
                        </span>

                    </div>
                ))}

            </div>

            <Button
                content="Voir mes recettes"
                handleClick={() => navigate("/recipes")}
            />

        </div>
    );
}

export default Dashboard;