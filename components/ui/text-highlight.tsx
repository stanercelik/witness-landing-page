import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function TextHighlight({
  children,
  className,
  tone = "gold",
}: {
  children: ReactNode;
  className?: string;
  tone?: "gold" | "rose" | "mint";
}) {
  const toneMap = {
    gold: "from-[#f7d071]/75 via-[#f4b844]/65 to-[#f7d071]/78 dark:from-[#e6be59]/40 dark:via-[#c9922b]/35 dark:to-[#e6be59]/40",
    rose: "from-[#f8c6cb]/82 via-[#f1a8b1]/70 to-[#f8c6cb]/82 dark:from-[#6c3f4f]/55 dark:via-[#8f5565]/42 dark:to-[#6c3f4f]/55",
    mint: "from-[#bbebdd]/82 via-[#8ad4bc]/70 to-[#bbebdd]/82 dark:from-[#255046]/55 dark:via-[#2f7465]/42 dark:to-[#255046]/55",
  };

  return (
    <span className={cn("relative inline-block px-1.5 pb-0.5", className)}>
      <span className={cn("absolute inset-x-0 bottom-[0.02em] top-[48%] -rotate-[1.4deg] rounded-[0.7em] bg-gradient-to-r", toneMap[tone])} />
      <span className="relative z-[1]">{children}</span>
    </span>
  );
}
