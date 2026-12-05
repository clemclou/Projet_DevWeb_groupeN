import { Moon, Sun } from "lucide-react";

import { useTheme } from "../context/themeContext";

function ThemeToggle({ floating = false }) {

    const { theme, toggleTheme } = useTheme();

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            className={
                floating
                    ? "theme-toggle theme-toggle-floating"
                    : "theme-toggle"
            }
            onClick={toggleTheme}
            aria-label={
                isDark
                    ? "Activer le mode clair"
                    : "Activer le mode sombre"
            }
        >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            {isDark ? "Mode clair" : "Mode sombre"}
        </button>
    );
}

export default ThemeToggle;
