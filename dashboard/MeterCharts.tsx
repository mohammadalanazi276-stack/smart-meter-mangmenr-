import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, TrendingUp } from "lucide-react";
import type { Meter } from "@/lib/meters";
import { buildMeterSeries, formatAr } from "@/lib/meters";

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Activity;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/40 p-4">
      <div className="mb-3 flex items-center gap-2 text-muted-foreground">
        <Icon className="size-4 text-primary" />
        <p className="text-xs font-medium">{title}</p>
      </div>
      <div className="h-48 w-full">{children}</div>
    </div>
  );
}

const tooltipStyle = {
  background: "var(--color-card)",
  border: "1px solid var(--color-border)",
  borderRadius: "0.75rem",
  color: "var(--color-foreground)",
  fontSize: "0.75rem",
  direction: "rtl" as const,
};

export function MeterCharts({ meter }: { meter: Meter }) {
  const data = buildMeterSeries(meter);

  return (
    <div className="mt-4 grid gap-3 lg:grid-cols-2">
      <Panel title="استهلاك الطاقة خلال ١٢ ساعة (كيلوواط/ساعة)" icon={TrendingUp}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="meterConsumption" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
            <XAxis
              dataKey="label"
              reversed
              tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={false}
              orientation="right"
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(v: number) => [formatAr(v), "الاستهلاك"]}
              labelFormatter={(l: string) => `الساعة ${l}`}
            />
            <Area
              type="monotone"
              dataKey="consumption"
              stroke="var(--color-primary)"
              strokeWidth={2}
              fill="url(#meterConsumption)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Panel>

      <Panel title="معدل الانقطاع خلال ١٢ ساعة (٪)" icon={Activity}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
            <XAxis
              dataKey="label"
              reversed
              tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={false}
              orientation="right"
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(v: number) => [`${formatAr(v)}٪`, "الانقطاع"]}
              labelFormatter={(l: string) => `الساعة ${l}`}
              cursor={{ fill: "var(--color-muted)", opacity: 0.3 }}
            />
            <Bar dataKey="outage" fill="var(--color-destructive)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Panel>
    </div>
  );
}
