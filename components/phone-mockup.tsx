import placeholderImage from "@/images/placeholder.jpeg";

import { Iphone } from "@/components/ui/iphone";
import { cn } from "@/lib/utils";
import type { MockScreenVariant } from "@/types";

export function PhoneMockup({
  variant,
  className,
  emphasized = false,
}: {
  variant: MockScreenVariant;
  className?: string;
  emphasized?: boolean;
}) {
  return (
    <Iphone
      src={placeholderImage.src}
      data-variant={variant}
      className={cn(
        "w-[300px] max-w-full drop-shadow-[0_32px_90px_rgba(15,15,18,0.24)] transition-transform duration-500",
        emphasized ? "rotate-[-5deg] scale-[1.02]" : "rotate-[4deg]",
        className
      )}
    />
  );
}
