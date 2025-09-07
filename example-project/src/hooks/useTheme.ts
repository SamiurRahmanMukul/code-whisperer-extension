import { DEFAULT_THEME, STORAGE_KEYS, THEME_OPTIONS } from "@/utils/constants";
import { useCallback, useEffect, useState } from "react";

type Theme = (typeof THEME_OPTIONS)[number];

interface UseThemeReturn {
  theme: Theme;
  isDark: boolean;
  isLight: boolean;
  isAuto: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  systemTheme: Theme;
}

/**
 * Custom hook for theme management
 */
export function useTheme(): UseThemeReturn {
  // Get system theme preference
  const getSystemTheme = useCallback((): "light" | "dark" => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
  }, []);

  // Get stored theme or default
  const getStoredTheme = useCallback((): Theme => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME) as Theme;
      if (stored && THEME_OPTIONS.includes(stored)) {
        return stored;
      }
    }
    return DEFAULT_THEME;
  }, []);

  const [theme, setThemeState] = useState<Theme>(getStoredTheme);
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(getSystemTheme);

  // Determine effective theme
  const effectiveTheme = theme === "auto" ? systemTheme : theme;

  /**
   * Apply theme to document
   */
  const applyTheme = useCallback((themeToApply: "light" | "dark") => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", themeToApply);

      // Also update CSS custom properties for compatibility
      const root = document.documentElement;
      if (themeToApply === "dark") {
        root.classList.add("dark");
        root.classList.remove("light");
      } else {
        root.classList.add("light");
        root.classList.remove("dark");
      }
    }
  }, []);

  /**
   * Set theme and persist to storage
   */
  const setTheme = useCallback(
    (newTheme: Theme) => {
      setThemeState(newTheme);
      localStorage.setItem(STORAGE_KEYS.THEME, newTheme);

      const themeToApply = newTheme === "auto" ? systemTheme : newTheme;
      applyTheme(themeToApply);
    },
    [systemTheme, applyTheme]
  );

  /**
   * Toggle between light and dark themes
   */
  const toggleTheme = useCallback(() => {
    const newTheme = effectiveTheme === "light" ? "dark" : "light";
    setTheme(newTheme);
  }, [effectiveTheme, setTheme]);

  /**
   * Listen for system theme changes
   */
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      const handleChange = (e: MediaQueryListEvent) => {
        const newSystemTheme = e.matches ? "dark" : "light";
        setSystemTheme(newSystemTheme);

        // If theme is set to auto, apply the new system theme
        if (theme === "auto") {
          applyTheme(newSystemTheme);
        }
      };

      mediaQuery.addEventListener("change", handleChange);

      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    }
  }, [theme, applyTheme]);

  /**
   * Apply theme on mount and when theme changes
   */
  useEffect(() => {
    applyTheme(effectiveTheme);
  }, [effectiveTheme, applyTheme]);

  /**
   * Sync theme with localStorage changes from other tabs
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.THEME && e.newValue) {
        const newTheme = e.newValue as Theme;
        if (THEME_OPTIONS.includes(newTheme)) {
          setThemeState(newTheme);
          const themeToApply = newTheme === "auto" ? systemTheme : newTheme;
          applyTheme(themeToApply);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [systemTheme, applyTheme]);

  return {
    theme,
    isDark: effectiveTheme === "dark",
    isLight: effectiveTheme === "light",
    isAuto: theme === "auto",
    toggleTheme,
    setTheme,
    systemTheme,
  };
}
