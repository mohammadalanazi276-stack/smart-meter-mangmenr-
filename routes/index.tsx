import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AlertTriangle, Bolt, ExternalLink, Gauge, Github, PlugZap, Radio, Search, Wifi } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { MeterCard } from "@/components/dashboard/MeterCard";
import { AiAssistant } from "@/components/dashboard/AiAssistant";
import { findMeter, meters, stats } from "@/lib/meters";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "لوحة مراقبة العدادات الذكية | هيئة الطاقة السعودية" },
      {
        name: "description",
        content:
          "لوحة تحكم عربية لمراقبة العدادات الذكية للطاقة في السعودية: حالة الشبكة، الاستعلام عن العدادات، والمساعد الذكي.",
      },
      { property: "og:title", content: "لوحة مراقبة العدادات الذكية" },
      {
        property: "og:description",
        content: "مراقبة لحظية لأكثر من ١.٢ مليون عداد ذكي مع مساعد ذكي للاستعلام والدعم الفني.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<ReturnType<typeof findMeter> | null>(null);
  const [searched, setSearched] = useState(false);

  const onSearch = (value: string) => {
    setQuery(value);
    setResult(findMeter(value) ?? null);
    setSearched(true);
  };

  return (
    <div dir="rtl" lang="ar" className="energy-shell min-h-screen bg-background font-sans">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="emerald-gradient grid size-11 place-items-center rounded-2xl text-primary-foreground">
              <Bolt className="size-6" />
            </span>
            <div>
              <h1 className="text-lg font-bold leading-tight">شبكة الطاقة الوطنية</h1>
              <p className="text-xs text-muted-foreground">منصة مراقبة العدادات الذكية</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              <span className="size-2 animate-pulse rounded-full bg-primary" />
              الشبكة متصلة
              <Wifi className="size-4" />
            </span>
            <span className="hidden items-center gap-2 rounded-full border border-border/70 px-4 py-1.5 text-xs text-muted-foreground sm:inline-flex">
              <Radio className="size-4" />
              تحديث لحظي كل ٥ ثوانٍ
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        <section className="hero-panel mb-8 overflow-hidden rounded-3xl border border-primary/20 px-6 py-8 sm:px-8">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span className="size-2 rounded-full bg-primary" />
              مركز العمليات · 24/7
            </p>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              رؤية أوضح لاستهلاك الطاقة
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              تابع أداء العدادات الذكية، اكتشف الانقطاعات، واتخذ القرار المناسب من شاشة واحدة.
            </p>
          </div>
          <div className="hero-orbit" aria-hidden="true" />
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard
            label="إجمالي العدادات"
            value={stats.total}
            hint="عداد ذكي مسجّل في الشبكة الوطنية"
            icon={Gauge}
            tone="neutral"
          />
          <StatCard
            label="العدادات المتصلة"
            value={stats.active}
            hint="تعمل وترسل قراءات لحظية"
            icon={PlugZap}
            tone="primary"
          />
          <StatCard
            label="الانقطاعات"
            value={stats.offline}
            hint="بحاجة إلى متابعة أو صيانة"
            icon={AlertTriangle}
            tone="danger"
          />
        </section>

        <section className="panel-gradient mt-8 rounded-2xl border border-border/70 p-6">
          <h2 className="text-lg font-bold">الاستعلام عن عداد</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            أدخل رقم العداد لعرض حالته وبياناته اللحظية.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch(query);
            }}
            className="mt-4 flex flex-wrap gap-3"
          >
            <div className="relative min-w-[15rem] flex-1">
              <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="مثال: 1001"
                className="h-12 w-full rounded-xl border border-border/70 bg-background/60 pe-4 ps-11 text-base outline-none placeholder:text-muted-foreground focus:border-primary/60"
              />
            </div>
            <button
              type="submit"
              className="emerald-gradient h-12 rounded-xl px-7 text-sm font-bold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              بحث
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">أرقام تجريبية:</span>
            {meters.map((m) => (
              <button
                key={m.id}
                onClick={() => onSearch(m.id)}
                className="rounded-full border border-border/70 bg-background/40 px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                {m.id}
              </button>
            ))}
          </div>
        </section>

        {searched && (
          <section className="mt-6">
            {result ? (
              <MeterCard meter={result} />
            ) : (
              <div className="rounded-2xl border border-destructive/25 bg-destructive/10 px-6 py-5 text-sm text-destructive">
                لا يوجد عداد مطابق لهذا الرقم. الرجاء التحقق من الرقم والمحاولة مرة أخرى.
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border/60 px-5 py-6 text-xs text-muted-foreground">
        <p>منصة بيانات الطاقة الذكية · إصدار تجريبي</p>
        <a
          href="https://github.com/SDAIAAcademy"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 font-semibold transition-colors hover:border-primary/60 hover:text-primary"
        >
          <Github className="size-4" />
          حساب SDAIA Academy
          <ExternalLink className="size-3.5" />
        </a>
      </footer>

      <AiAssistant />
    </div>
  );
}
