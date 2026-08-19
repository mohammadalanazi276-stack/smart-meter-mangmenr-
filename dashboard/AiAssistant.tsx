import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { findMeter, formatAr, meters, stats } from "@/lib/meters";

type Msg = { role: "user" | "bot"; text: string };

const suggestions = [
  "ما حالة العداد ١٠٠٢؟",
  "كم عدد العدادات المنقطعة؟",
  "تقرير الاستهلاك",
  "كيف أعالج انقطاع الاتصال؟",
];

function reply(input: string): string {
  const q = input.trim();
  const num = q.match(/(\d{4})/)?.[1];
  const meter = num ? findMeter(num) : undefined;

  if (meter) {
    return meter.status === "online"
      ? `العداد ${meter.id} (${meter.owner}) متصل حالياً في ${meter.region} — ${meter.sector}. الاستهلاك اللحظي ${formatAr(meter.consumption)} ك.و.س والجهد ${formatAr(meter.voltage)} فولت، وآخر اتصال ${meter.lastPing}.`
      : `العداد ${meter.id} (${meter.owner}) غير متصل منذ ${meter.lastPing} في ${meter.region}. أوصي بفتح بلاغ صيانة والتحقق من قاطع التغذية ووحدة الاتصال اللاسلكي.`;
  }
  if (num) return `لم أعثر على العداد رقم ${num}. جرّب أحد الأرقام التجريبية: ${meters.map((m) => m.id).join("، ")}.`;
  if (/منقطع|انقطاع|offline|معطل/.test(q) && !/كيف|حل|عالج/.test(q))
    return `عدد العدادات المنقطعة حالياً ${formatAr(stats.offline)} عداد، أي ما نسبته ${((stats.offline / stats.total) * 100).toFixed(1)}٪ من الشبكة. أعلى تركّز للانقطاعات في المنطقة الشرقية.`;
  if (/كيف|حل|عالج|صيانة|استكشاف/.test(q))
    return "خطوات استكشاف الأعطال:\n١) تأكد من وصول التيار للقاطع الرئيسي.\n٢) افحص إشارة وحدة الاتصال (LTE/RF).\n٣) أعد تشغيل وحدة الاتصال لمدة ٣٠ ثانية.\n٤) إذا استمر الانقطاع أكثر من ساعة، أنشئ بلاغاً ميدانياً بأولوية متوسطة.";
  if (/تقرير|استهلاك|إحصائ|احصائ/.test(q))
    return `ملخص الشبكة: إجمالي ${formatAr(stats.total)} عداد، منها ${formatAr(stats.active)} متصل و ${formatAr(stats.offline)} منقطع. متوسط الاستهلاك للعدادات المتصلة في العينة ${formatAr(21.7)} ك.و.س.`;
  if (/مرحب|سلام|هلا|اهلا|أهلا/.test(q))
    return "أهلاً بك في المساعد الذكي لشبكة العدادات. يمكنك سؤالي عن حالة أي عداد أو طلب تقرير عن الشبكة.";
  return "يمكنني مساعدتك في: الاستعلام عن حالة عداد برقمه، تقارير الشبكة والانقطاعات، وإرشادات استكشاف الأعطال. اكتب سؤالك أو اختر من الاقتراحات.";
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "مرحباً 👋 أنا المساعد الذكي لشبكة العدادات. كيف أستطيع مساعدتك اليوم؟" },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value) return;
    setMessages((m) => [...m, { role: "user", text: value }]);
    setInput("");
    setTimeout(() => setMessages((m) => [...m, { role: "bot", text: reply(value) }]), 450);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      {open && (
        <div className="panel-gradient flex h-[30rem] w-[min(24rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border border-border/70 glow-ring">
          <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="emerald-gradient grid size-9 place-items-center rounded-xl text-primary-foreground">
                <Bot className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">المساعد الذكي</p>
                <p className="text-xs text-primary">متصل الآن</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="إغلاق المحادثة"
              className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-start" : "flex justify-end"}>
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "border border-border/60 bg-background/50 text-foreground"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="border-t border-border/60 px-3 py-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-border/70 bg-background/40 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اكتب سؤالك هنا..."
                className="h-10 flex-1 rounded-xl border border-border/70 bg-background/60 px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50"
              />
              <button
                type="submit"
                aria-label="إرسال"
                className="emerald-gradient grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground"
              >
                <Send className="size-4 rtl:-scale-x-100" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="emerald-gradient glow-ring flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        {open ? "إخفاء المساعد" : "المساعد الذكي"}
      </button>
    </div>
  );
}
