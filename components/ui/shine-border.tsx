import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function ShineBorder({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("shine-border relative overflow-hidden rounded-[30px] p-[1px]", className)} {...props}>
      <div className="relative rounded-[inherit] bg-panel/88 backdrop-blur-2xl">{children}</div>
    </div>
  );
}
