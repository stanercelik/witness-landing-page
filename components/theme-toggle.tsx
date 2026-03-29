"use client";

import { cn } from "@/lib/utils";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <AnimatedThemeToggler
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-panel/82 text-foreground shadow-[0_10px_35px_rgba(0,0,0,0.08)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-accent/35 [&_svg]:h-[1.125rem] [&_svg]:w-[1.125rem]",
        className
      )}
    />
  );
}
