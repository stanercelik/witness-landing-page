"use client";

import { useEffect, useState } from "react";
import { MoonStar, SunMedium } from "lucide-react";

import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.dataset.theme = theme;
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("witness-theme");
    const initialTheme =
      savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
    window.localStorage.setItem("witness-theme", nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className={cn(
        "group inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-panel/82 text-foreground shadow-[0_10px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-accent/35",
        className
      )}
    >
      <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
        <SunMedium
          className={cn(
            "absolute h-4.5 w-4.5 transition duration-300",
            theme === "dark" ? "translate-y-6 rotate-90 opacity-0" : "translate-y-0 opacity-100"
          )}
        />
        <MoonStar
          className={cn(
            "absolute h-4.5 w-4.5 transition duration-300",
            theme === "dark" ? "translate-y-0 opacity-100" : "-translate-y-6 -rotate-90 opacity-0"
          )}
        />
      </span>
    </button>
  );
}
