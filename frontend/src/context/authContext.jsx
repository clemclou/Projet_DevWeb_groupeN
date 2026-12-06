
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { apiRequest } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        let active = true;

        function handleExpired() {
            setUser(null);
        }

        window.addEventListener(
            "auth-expired",
            handleExpired
        );

        async function restoreSession() {

            const token = sessionStorage.getItem("token");

            if (!token) {
                if (active) setLoading(false);
                return;
            }

            try {

                const data = await apiRequest("/auth/me");

                if (active) setUser(data.user);

            } catch {

                if (active) {
                    sessionStorage.removeItem("token");
                    setUser(null);
                }

            } finally {

                if (active) setLoading(false);

            }
        }

        restoreSession();

        return () => {
            active = false;

            window.removeEventListener(
                "auth-expired",
                handleExpired
            );
        };

    }, []);

    async function login(email, password) {

        const data = await apiRequest(
            "/auth/login",
            "POST",
            { email, password }
        );

        sessionStorage.setItem("token", data.token);
        setUser(data.user);
    }

    async function register(name, email, password) {

        const data = await apiRequest(
            "/auth/register",
            "POST",
            { name, email, password }
        );

        sessionStorage.setItem("token", data.token);
        setUser(data.user);
    }

    function logout() {

        sessionStorage.removeItem("token");
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
