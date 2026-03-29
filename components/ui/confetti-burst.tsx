"use client";

import type { CSSProperties } from "react";
import { useMemo } from "react";

import { cn } from "@/lib/utils";

const colors = ["#f7d071", "#f29c77", "#d6c7ff", "#93d5c7", "#ffffff"];

export function ConfettiBurst({ active, className }: { active: boolean; className?: string }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, index) => ({
        id: index,
        left: `${10 + ((index * 13) % 80)}%`,
        delay: `${index * 35}ms`,
        duration: `${720 + (index % 5) * 90}ms`,
        rotate: `${(index % 2 === 0 ? 1 : -1) * (22 + index * 4)}deg`,
        color: colors[index % colors.length],
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 z-[6] h-24 overflow-visible transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={cn("absolute top-2 h-2.5 w-1.5 rounded-full confetti-piece", active && "confetti-piece--active")}
          style={{ left: piece.left, animationDelay: piece.delay, animationDuration: piece.duration, rotate: piece.rotate, background: piece.color } as CSSProperties}
        />
      ))}
    </div>
  );
}
