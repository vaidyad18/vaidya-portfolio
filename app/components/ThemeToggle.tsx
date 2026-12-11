"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`theme-toggle group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${compact ? "h-10 w-10" : "h-10 gap-2 px-3"}`}
    >
      <span className="theme-toggle-icon relative flex h-5 w-5 items-center justify-center">
        <FiSun className={`absolute transition-all duration-500 ease-out ${isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} size={17} />
        <FiMoon className={`absolute transition-all duration-500 ease-out ${isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} size={17} />
      </span>
      {!compact && <span className="text-[10px] font-bold uppercase tracking-wider">{isDark ? "Dark" : "Light"}</span>}
    </button>
  );
}
