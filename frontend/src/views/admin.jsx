
import { useEffect, useState } from "react";
import {
    Users,
    BookOpen,
    Carrot,
    ShoppingCart,
    Search,
    Shield,
    User,
    ShieldPlus,
    ShieldMinus,
    Trash2
} from "lucide-react";

import ConfirmModal from "../components/confirmModal";
import { useAuth } from "../context/authContext";
import { apiRequest } from "../services/api";

function Admin() {

    const { user: currentUser } = useAuth();

    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedUser, setSelectedUser] = useState(null);

    async function loadData() {

        const [dashboard, userList] = await Promise.all([
            apiRequest("/admin/dashboard"),
            apiRequest("/admin/users")
        ]);

        setStats(dashboard);
        setUsers(userList);
    }

    useEffect(() => {

        async function initialize() {

            try {

                await loadData();

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);
            }
        }

        initialize();

    }, []);

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    async function toggleRole(user) {

        setError("");

        try {

            await apiRequest(
                `/admin/users/${user.id}/role`,
                "PATCH",
                { role: user.role === "ADMIN" ? "USER" : "ADMIN" }
            );

            await loadData();

        } catch (error) {

            setError(error.message);
        }
    }

    async function confirmDelete() {

        const user = selectedUser;

        setSelectedUser(null);
        setError("");

        try {

            await apiRequest(`/admin/users/${user.id}`, "DELETE");

            await loadData();

        } catch (error) {

            setError(error.message);
        }
    }

    if (loading) {
        return <p>Chargement des données...</p>;
    }

    return (
        <div>

            <h1>Administration</h1>

            <p className="subtitle">
                Supervisez les utilisateurs et les données de RecipeHub.
            </p>

            {error && (
                <div className="global-error">

                    <span>{error}</span>

                    <button onClick={() => setError("")}>
                        Fermer
                    </button>

                </div>
            )}

            {stats && (
                <div className="stats-grid admin-stats">

                    <div className="stat-card">
                        <Users size={28} />
                        <h2>{stats.users}</h2>
                        <p>Utilisateurs</p>
                    </div>

                    <div className="stat-card">
                        <BookOpen size={28} />
                        <h2>{stats.recipes}</h2>
                        <p>Recettes</p>
                    </div>

                    <div className="stat-card">
                        <Carrot size={28} />
                        <h2>{stats.ingredients}</h2>
                        <p>Ingrédients</p>
                    </div>

                    <div className="stat-card">
                        <ShoppingCart size={28} />
                        <h2>{stats.shoppingLists}</h2>
                        <p>Listes de courses</p>
                    </div>

                </div>
            )}

            <h2>Utilisateurs</h2>

            <div className="search-bar">
                <Search size={20} />

                <input
                    type="text"
                    placeholder="Rechercher un utilisateur..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />
            </div>

            <p className="results-count">
                {filteredUsers.length} utilisateur(s)
            </p>

            <div className="table-container">

                <table className="data-table">

                    <thead>
                        <tr>
                            <th>Nom</th>
                            <th>Email</th>
                            <th>Rôle</th>
                            <th>Inscrit le</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredUsers.map(user => (
                            <tr key={user.id}>

                                <td>{user.name}</td>
                                <td>{user.email}</td>

                                <td>
                                    <span className={
                                        user.role === "ADMIN"
                                            ? "role-badge role-admin"
                                            : "role-badge"
                                    }>
                                        {user.role === "ADMIN"
                                            ? <Shield size={16} />
                                            : <User size={16} />
                                        }

                                        {user.role === "ADMIN"
                                            ? "Admin"
                                            : "Utilisateur"
                                        }
                                    </span>
                                </td>

                                <td>
                                    {new Date(user.createdAt)
                                        .toLocaleDateString("fr-FR")}
                                </td>

                                <td>
                                    {user.id === currentUser.id ? (
                                        <span className="muted-text">
                                            Vous
                                        </span>
                                    ) : (
                                        <div className="table-actions">

                                            <button
                                                className="icon-button"
                                                title={user.role === "ADMIN"
                                                    ? "Retirer le rôle admin"
                                                    : "Passer admin"
                                                }
                                                onClick={() => toggleRole(user)}
                                            >
                                                {user.role === "ADMIN"
                                                    ? <ShieldMinus size={18} />
                                                    : <ShieldPlus size={18} />
                                                }
                                            </button>

                                            <button
                                                className="icon-button delete-button"
                                                title="Supprimer"
                                                onClick={() =>
                                                    setSelectedUser(user)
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

                {filteredUsers.length === 0 && (
                    <p className="empty-table">
                        Aucun utilisateur trouvé.
                    </p>
                )}

            </div>

            {selectedUser && (
                <ConfirmModal
                    title="Supprimer l'utilisateur"
                    message={`Voulez-vous vraiment supprimer ${selectedUser.name} ? Ses recettes, ingrédients et listes seront aussi supprimés.`}
                    onConfirm={confirmDelete}
                    onCancel={() => setSelectedUser(null)}
                />
            )}

        </div>
    );
}

export default Admin;
