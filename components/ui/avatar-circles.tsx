import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export function AvatarCircles({
  items,
  limit = items.length,
  className,
}: {
  items: { initials: string }[];
  limit?: number;
  className?: string;
}) {
  const visible = items.slice(0, limit);
  const remaining = Math.max(items.length - visible.length, 0);

  return (
    <div className={cn("flex items-center -space-x-3", className)}>
      {visible.map((item, index) => (
        <Avatar
          key={`${item.initials}-${index}`}
          initials={item.initials}
          size="md"
          className="border-[2px] border-[rgba(255,255,255,0.86)] shadow-[0_10px_24px_rgba(11,11,14,0.14)]"
        />
      ))}
      {remaining > 0 ? (
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border-[2px] border-[rgba(255,255,255,0.86)] bg-[rgba(255,255,255,0.7)] text-[11px] font-semibold text-muted shadow-[0_10px_24px_rgba(11,11,14,0.14)] dark:bg-[rgba(20,20,24,0.9)]">
          +{remaining}
        </div>
      ) : null}
    </div>
  );
}
