
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ChefHat } from "lucide-react";

import { useAuth } from "../context/authContext";
import ThemeToggle from "../components/themeToggle";

function Register() {

    const { user, register } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {

        event.preventDefault();
        setError("");

        if (password !== confirmation) {

            setError("Les mots de passe ne correspondent pas.");
            return;
        }

        setLoading(true);

        try {

            await register(
                name.trim(),
                email.trim().toLowerCase(),
                password
            );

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

                <h1>Inscription</h1>

                <p className="subtitle">
                    Créez votre compte RecipeHub.
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label htmlFor="name">Nom</label>

                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            value={name}
                            onChange={event =>
                                setName(event.target.value)
                            }
                            required
                        />

                    </div>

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
                            autoComplete="new-password"
                            minLength={8}
                            maxLength={72}
                            value={password}
                            onChange={event =>
                                setPassword(event.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="confirmation">
                            Confirmer le mot de passe
                        </label>

                        <input
                            id="confirmation"
                            type="password"
                            autoComplete="new-password"
                            value={confirmation}
                            onChange={event =>
                                setConfirmation(event.target.value)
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
                            ? "Inscription..."
                            : "Créer mon compte"
                        }
                    </button>

                </form>

                <p className="auth-footer">
                    Déjà un compte ?{" "}
                    <Link to="/login">Se connecter</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;
