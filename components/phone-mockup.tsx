import type { ReactElement } from "react";
import { Check, Flame, MoreHorizontal, ShieldAlert } from "lucide-react";

import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Badge } from "@/components/ui/badge";
import { IPhoneDevice } from "@/components/ui/iphone-device";
import { cn } from "@/lib/utils";
import type { MockScreenVariant } from "@/types";

function GridCell({ state = "empty" }: { state?: "empty" | "pending" | "stamped" | "self" | "rejected" }) {
  const classes = {
    empty: "border border-[color:var(--cell-border)] bg-[color:var(--cell-empty)]",
    pending: "pending-cell border border-dashed border-foreground/45 bg-[color:var(--cell-empty)]",
    stamped: "stamp-cell bg-[color:var(--cell-stamped)]",
    self: "bg-[color:var(--cell-self)]",
    rejected: "rejected-cell bg-[color:var(--cell-empty)]",
  };

  return <div className={cn("relative h-[12px] w-[12px] rounded-[3px]", classes[state])} />;
}

function PhoneHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div>
        <p className="text-[10px] uppercase tracking-[0.26em] text-muted">{subtitle}</p>
        <h3 className="mt-1 text-[1.08rem] font-semibold tracking-[-0.04em] text-foreground">{title}</h3>
      </div>
      <button className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(255,255,255,0.6)] text-muted dark:bg-[rgba(255,255,255,0.06)]">
        <MoreHorizontal className="h-4 w-4" />
      </button>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="space-y-3">
      <PhoneHeader title="Today: 2 / 3" subtitle="Habits" />
      <div className="rounded-[24px] border border-white/40 bg-[rgba(255,255,255,0.82)] p-4 shadow-[0_14px_40px_rgba(10,11,16,0.08)] dark:bg-[rgba(20,20,24,0.7)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--hero-surface-strong)] text-xl">🏃</div>
            <div>
              <p className="text-sm font-semibold text-foreground">Morning run</p>
              <p className="text-[11px] text-muted">needs one more approval</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold text-background">
            <Flame className="h-3 w-3 fill-current" />
            12
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["stamped", "stamped", "self", "pending", "stamped", "stamped", "empty", "stamped", "stamped", "stamped", "stamped", "empty", "stamped", "stamped"].map((cell, index) => (
            <GridCell key={`${cell}-${index}`} state={cell as Parameters<typeof GridCell>[0]["state"]} />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <AvatarCircles items={[{ initials: "LI" }, { initials: "KA" }, { initials: "MI" }, { initials: "AR" }]} limit={3} />
          <div className="rounded-full bg-foreground px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-background">
            Send proof
          </div>
        </div>
      </div>
    </div>
  );
}

function ApprovalScreen() {
  return (
    <div className="space-y-3">
      <PhoneHeader title="Selin logged meditation" subtitle="Witness approval" />
      <div className="rounded-[22px] border border-black/6 bg-[rgba(247,211,132,0.24)] p-3 dark:bg-[rgba(247,211,132,0.12)]">
        <p className="text-[12px] leading-5 text-foreground">“Sat for 20 minutes without touching my phone. Photo attached. Calm but hard.”</p>
      </div>
      <div className="h-36 rounded-[24px] bg-[linear-gradient(160deg,#d5cec7,#f8f4ee_38%,#c9b39a)] p-3">
        <div className="flex h-full items-end rounded-[20px] border border-white/60 bg-[rgba(255,255,255,0.28)] p-3 text-[11px] text-foreground/72">
          proof preview
        </div>
      </div>
      <div className="flex gap-2">
        <div className="flex flex-1 items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-background">
          <Check className="h-3.5 w-3.5" />
          Approve
        </div>
        <div className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">
          <ShieldAlert className="h-3.5 w-3.5" />
          Ask proof
        </div>
      </div>
    </div>
  );
}

function FeedScreen() {
  return (
    <div className="space-y-3">
      <PhoneHeader title="Keep approvals moving" subtitle="Feed" />
      <div className="rounded-[20px] border border-[rgba(247,211,132,0.36)] bg-[rgba(249,232,189,0.48)] p-3 dark:bg-[rgba(247,211,132,0.09)]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">Selin · Meditation</span>
          <span className="text-muted">12m ago</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["pending", "stamped", "stamped", "empty", "stamped", "stamped", "stamped", "stamped"].map((cell, index) => (
            <GridCell key={`${cell}-${index}`} state={cell as Parameters<typeof GridCell>[0]["state"]} />
          ))}
        </div>
      </div>
      <div className="rounded-[20px] border border-border bg-[rgba(255,255,255,0.76)] p-3 dark:bg-[rgba(20,20,24,0.72)]">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">Ahmet · Reading</span>
          <span className="text-muted">2h ago</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["empty", "empty", "stamped", "stamped", "stamped", "self", "stamped", "stamped"].map((cell, index) => (
            <GridCell key={`${cell}-${index}`} state={cell as Parameters<typeof GridCell>[0]["state"]} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-[linear-gradient(145deg,#fff8ec,#dfc8a8)] text-sm font-semibold text-foreground">
          WC
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.26em] text-muted">Profile</p>
          <h3 className="mt-1 text-[1.08rem] font-semibold tracking-[-0.04em] text-foreground">@witnessclub</h3>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          ["4", "Active habits"],
          ["28", "Total stamps"],
          ["12", "Longest streak"],
          ["82%", "This month"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-[18px] border border-border bg-[rgba(255,255,255,0.76)] p-3 dark:bg-[rgba(20,20,24,0.72)]">
            <p className="font-display text-[1.4rem] tracking-[-0.05em] text-foreground">{value}</p>
            <p className="mt-1 text-[11px] text-muted">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5 rounded-[18px] border border-border bg-[rgba(255,255,255,0.76)] p-3 dark:bg-[rgba(20,20,24,0.72)]">
        {Array.from({ length: 35 }).map((_, index) => (
          <GridCell key={index} state={index % 5 === 0 ? "stamped" : index % 7 === 0 ? "self" : "empty"} />
        ))}
      </div>
    </div>
  );
}

const screenMap: Record<MockScreenVariant, () => ReactElement> = {
  home: HomeScreen,
  approval: ApprovalScreen,
  feed: FeedScreen,
  profile: ProfileScreen,
};

export function PhoneMockup({
  variant,
  className,
  emphasized = false,
}: {
  variant: MockScreenVariant;
  className?: string;
  emphasized?: boolean;
}) {
  const Component = screenMap[variant];

  return (
    <IPhoneDevice className={cn(emphasized ? "rotate-[-5deg]" : "rotate-[4deg]", className)}>
      <div className="mb-3 flex items-center justify-between px-1">
        <p className="text-[11px] font-semibold text-foreground">9:41</p>
        <Badge className="rounded-full border-white/40 bg-[rgba(255,255,255,0.45)] px-2 py-0.5 text-[9px] dark:bg-[rgba(255,255,255,0.06)]">
          beta
        </Badge>
      </div>
      <Component />
    </IPhoneDevice>
  );
}
