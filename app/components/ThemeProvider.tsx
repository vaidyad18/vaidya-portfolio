"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Theme = "light" | "dark";
type ThemeOrigin = { x: number; y: number };
type ThemeContextValue = { theme: Theme; toggleTheme: (origin?: ThemeOrigin) => void };

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-theme");
    const initial: Theme = stored === "dark" || stored === "light" ? stored : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggleTheme = (origin?: ThemeOrigin) => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    if (origin) {
      root.style.setProperty("--theme-origin-x", `${origin.x}px`);
      root.style.setProperty("--theme-origin-y", `${origin.y}px`);
    }

    const applyTheme = () => {
      setTheme(next);
      root.dataset.theme = next;
      window.localStorage.setItem("portfolio-theme", next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute(
        "content",
        next === "dark" ? "#0B1020" : "#FFFFFF",
      );
    };

    const viewTransitionDocument = document as ViewTransitionDocument;
    if (viewTransitionDocument.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      viewTransitionDocument.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
