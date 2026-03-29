import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { portfolioData } from "../data/content";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const getStoredTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return portfolioData.site.defaultTheme;
  }

  const stored = window.localStorage.getItem(portfolioData.site.themeStorageKey);

  return stored === "light" || stored === "dark"
    ? stored
    : portfolioData.site.defaultTheme;
};

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [theme, setTheme] = useState<ThemeMode>(getStoredTheme);

  useEffect(() => {
    const root = document.documentElement;
    document.body.classList.add("theme-changing");
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    window.localStorage.setItem(portfolioData.site.themeStorageKey, theme);

    const timeoutId = window.setTimeout(() => {
      document.body.classList.remove("theme-changing");
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("Theme context unavailable.");
  }

  return context;
};
