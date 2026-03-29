import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function IPhoneDevice({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("device-shell relative mx-auto w-full max-w-[332px] rounded-[44px] p-[10px]", className)} {...props}>
      <div className="pointer-events-none absolute inset-x-1/2 top-[10px] z-[2] h-[26px] w-[126px] -translate-x-1/2 rounded-b-[18px] rounded-t-[22px] bg-[rgba(10,11,16,0.92)] shadow-[0_10px_25px_rgba(0,0,0,0.28)]" />
      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[var(--device-screen)] px-4 pb-5 pt-11 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
        {children}
      </div>
    </div>
  );
}
