import { Activity, Building2, Clock, Gauge, MapPin, Zap } from "lucide-react";
import type { Meter } from "@/lib/meters";
import { formatAr } from "@/lib/meters";
import { MeterCharts } from "./MeterCharts";


function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/40 px-4 py-3">
      <Icon className="size-4 text-primary" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

export function MeterCard({ meter }: { meter: Meter }) {
  const online = meter.status === "online";
  return (
    <div className="panel-gradient rounded-2xl border border-border/70 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs text-muted-foreground">رقم العداد</p>
          <p className="font-mono text-2xl font-bold tracking-widest">{meter.id}</p>
          <p className="mt-1 text-sm text-muted-foreground">{meter.owner}</p>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${
            online
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          <span
            className={`size-2 rounded-full ${online ? "animate-pulse bg-primary" : "bg-destructive"}`}
          />
          {online ? "متصل" : "غير متصل"}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Row icon={MapPin} label="المنطقة" value={meter.region} />
        <Row icon={Building2} label="القطاع" value={meter.sector} />
        <Row icon={Gauge} label="نوع العداد" value={meter.type} />
        <Row icon={Clock} label="آخر اتصال" value={meter.lastPing} />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-primary/25 bg-primary/10 px-4 py-4">
          <div className="flex items-center gap-2 text-primary">
            <Zap className="size-4" />
            <p className="text-xs font-medium">الاستهلاك اللحظي</p>
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {formatAr(meter.consumption)}{" "}
            <span className="text-sm font-normal text-muted-foreground">كيلوواط/ساعة</span>
          </p>
        </div>
        <div className="rounded-xl border border-border/60 bg-background/40 px-4 py-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Activity className="size-4" />
            <p className="text-xs font-medium">الجهد الكهربائي</p>
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {formatAr(meter.voltage)} <span className="text-sm font-normal text-muted-foreground">فولت</span>
          </p>
        </div>
      </div>

      <MeterCharts meter={meter} />



      {!online && (
        <p className="mt-4 rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          تنبيه: انقطاع في الاتصال — يوصى بإرسال بلاغ صيانة ميداني للقطاع المذكور.
        </p>
      )}
      <p className="mt-3 text-xs text-muted-foreground">تاريخ التركيب: {meter.installedAt}</p>
    </div>
  );
}
