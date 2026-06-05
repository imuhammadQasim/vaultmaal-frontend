"use client";
import { createContext, useContext, useEffect, useState } from "react";
const ThemeCtx = createContext({
  theme: "light",
  setTheme: () => {},
  toggle: () => {}
});
export function ThemeProvider({
  children
}) {
  const [theme, setThemeState] = useState("light");
  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("ls-theme") || "light";
    setThemeState(stored);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("ls-theme", theme);
    } catch {}
  }, [theme]);
  return <ThemeCtx.Provider value={{
    theme,
    setTheme: setThemeState,
    toggle: () => setThemeState(theme === "dark" ? "light" : "dark")
  }}>
      {children}
    </ThemeCtx.Provider>;
}
export const useTheme = () => useContext(ThemeCtx);