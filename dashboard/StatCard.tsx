import type { LucideIcon } from "lucide-react";
import { formatAr } from "@/lib/meters";

type Props = {
  label: string;
  value: number;
  hint: string;
  icon: LucideIcon;
  tone?: "primary" | "neutral" | "danger";
};

const tones = {
  primary: "text-primary bg-primary/10 border-primary/25",
  neutral: "text-foreground bg-foreground/5 border-border",
  danger: "text-destructive bg-destructive/10 border-destructive/25",
} as const;

export function StatCard({ label, value, hint, icon: Icon, tone = "neutral" }: Props) {
  return (
    <div className="panel-gradient relative overflow-hidden rounded-2xl border border-border/70 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">{formatAr(value)}</p>
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        </div>
        <span className={`grid size-11 place-items-center rounded-xl border ${tones[tone]}`}>
          <Icon className="size-5" />
        </span>
      </div>
    </div>
  );
}
