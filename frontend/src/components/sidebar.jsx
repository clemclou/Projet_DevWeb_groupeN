import { NavLink } from "react-router-dom";

import {
    ChefHat,
    LayoutDashboard,
    BookOpen,
    Carrot,
    ShoppingCart,
    Globe
} from "lucide-react";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="logo">
                <ChefHat size={32} />
                <span>RecipeHub</span>
            </div>

            <p className="menu-title">MENU</p>

            <nav>
                <NavLink to="/" end>
                    <LayoutDashboard size={20} />
                    Accueil
                </NavLink>

                <NavLink to="/recipes">
                    <BookOpen size={20} />
                    Mes recettes
                </NavLink>

                <NavLink to="/ingredients">
                    <Carrot size={20} />
                    Ingrédients
                </NavLink>

                <NavLink to="/shopping-lists">
                    <ShoppingCart size={20} />
                    Mes courses
                </NavLink>

                <NavLink to="/explore">
                    <Globe size={20} />
                    Découvrir
                </NavLink>
            </nav>

        </aside>
    );
}

export default Sidebar;