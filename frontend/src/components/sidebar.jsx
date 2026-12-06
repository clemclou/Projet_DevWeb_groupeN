
import { NavLink } from "react-router-dom";

import {
    ChefHat,
    LayoutDashboard,
    BookOpen,
    Carrot,
    ShoppingCart,
    Globe,
    Shield,
    LogOut,
    User
} from "lucide-react";

import { useAuth } from "../context/authContext";
import ThemeToggle from "./themeToggle";

function Sidebar() {

    const { user, logout } = useAuth();

    return (
        <aside className="sidebar">

            <div className="logo">
                <ChefHat size={30} />
                RecipeHub
            </div>

            <p className="menu-title">MENU PRINCIPAL</p>

            <nav>

                <NavLink to="/" end>
                    <LayoutDashboard size={20} />
                    Tableau de bord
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
                    Listes de courses
                </NavLink>

                <NavLink to="/explore">
                    <Globe size={20} />
                    Découvrir
                </NavLink>

                {user.role === "ADMIN" && (
                    <NavLink to="/admin">
                        <Shield size={20} />
                        Administration
                    </NavLink>
                )}

            </nav>

            <div className="sidebar-bottom">

                <div className="user-profile">

                    <div className="user-avatar">
                        <User size={22} />
                    </div>

                    <div className="user-information">

                        <strong>{user.name}</strong>

                        <span>
                            {user.role === "ADMIN"
                                ? "Administrateur"
                                : "Utilisateur"
                            }
                        </span>

                    </div>

                </div>

                <ThemeToggle />

                <button
                    className="logout-button"
                    onClick={logout}
                >
                    <LogOut size={20} />
                    Déconnexion
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;
