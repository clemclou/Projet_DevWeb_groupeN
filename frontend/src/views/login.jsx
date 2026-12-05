
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ChefHat } from "lucide-react";

import { useAuth } from "../context/authContext";
import ThemeToggle from "../components/themeToggle";

function Login() {

    const { user, login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setLoading(true);

        try {

            await login(email.trim().toLowerCase(), password);

        } catch (error) {

            setError(error.message);

        } finally {

            setLoading(false);
        }
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="auth-page">

            <ThemeToggle floating />

            <div className="auth-card">

                <div className="auth-logo">
                    <ChefHat size={38} />
                    RecipeHub
                </div>

                <h1>Connexion</h1>

                <p className="subtitle">
                    Retrouvez vos recettes et listes de courses.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="email">
                            Adresse email
                        </label>

                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={event =>
                                setEmail(event.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="password">
                            Mot de passe
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={event =>
                                setPassword(event.target.value)
                            }
                            required
                        />

                    </div>

                    {error && (
                        <p className="form-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="custom-button submit-button auth-button"
                        disabled={loading}
                    >
                        {loading
                            ? "Connexion..."
                            : "Se connecter"
                        }
                    </button>

                </form>

                <p className="auth-footer">
                    Pas encore de compte ?{" "}
                    <Link to="/register">S'inscrire</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
