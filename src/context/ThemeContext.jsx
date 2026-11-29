import { createContext, useState } from "react";
import { setDBData } from "../controllers/user.controller";

const isDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const initialTheme = (isDark ? "dark" : "light");

export const ThemeContext = createContext(initialTheme)

export const ThemeProvider = ({ children }) => {
    const themeDB = localStorage.getItem("theme") || "dark"
    const [theme, setTheme] = useState(themeDB)
    const toggleTheme = () => {
        const Theme = theme === "dark" ? "ligth" : "dark"
        localStorage.setItem("theme", Theme)
        setTheme(Theme)
        document.documentElement.classList.toggle(
            "dark",
            Theme === "dark"
        );
    }

    const value = {toggleTheme,theme}
    
    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}
