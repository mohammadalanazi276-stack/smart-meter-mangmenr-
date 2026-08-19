export type Meter = {
  id: string;
  owner: string;
  status: "online" | "offline";
  region: string;
  sector: string;
  type: string;
  lastPing: string;
  consumption: number;
  voltage: number;
  installedAt: string;
};

export const meters: Meter[] = [
  {
    id: "1001",
    owner: "مجمع النخيل السكني",
    status: "online",
    region: "الرياض",
    sector: "قطاع الملقا - ١٢",
    type: "عداد ذكي ثلاثي الأطوار",
    lastPing: "قبل ٤ ثوانٍ",
    consumption: 12.4,
    voltage: 231,
    installedAt: "١٤٤٤/٠٣/١٢",
  },
  {
    id: "1002",
    owner: "مصنع الخليج للبلاستيك",
    status: "offline",
    region: "الدمام",
    sector: "المدينة الصناعية الثانية",
    type: "عداد صناعي عالي الجهد",
    lastPing: "قبل ٣ ساعات و ١٢ دقيقة",
    consumption: 0,
    voltage: 0,
    installedAt: "١٤٤٣/٠٨/٠٥",
  },
  {
    id: "1003",
    owner: "برج الأعمال - جدة",
    status: "online",
    region: "جدة",
    sector: "قطاع الشاطئ - ٠٧",
    type: "عداد تجاري ذكي",
    lastPing: "قبل ١٢ ثانية",
    consumption: 48.9,
    voltage: 398,
    installedAt: "١٤٤٥/٠١/٢٢",
  },
  {
    id: "1004",
    owner: "فيلا الياسمين",
    status: "online",
    region: "الرياض",
    sector: "قطاع الياسمين - ٠٣",
    type: "عداد سكني أحادي الطور",
    lastPing: "قبل ٢٨ ثانية",
    consumption: 3.7,
    voltage: 228,
    installedAt: "١٤٤٤/١١/٠٩",
  },
  {
    id: "1005",
    owner: "محطة ضخ المياه",
    status: "offline",
    region: "أبها",
    sector: "قطاع الشمال - ٠١",
    type: "عداد خدمات عامة",
    lastPing: "قبل يوم واحد",
    consumption: 0,
    voltage: 0,
    installedAt: "١٤٤٢/٠٦/١٨",
  },
];

export function findMeter(query: string) {
  const q = query.trim();
  if (!q) return undefined;
  return meters.find((m) => m.id === q || m.owner.includes(q));
}

export const stats = {
  total: 1250400,
  active: 1230150,
  offline: 20250,
};

export function formatAr(n: number) {
  return new Intl.NumberFormat("ar-SA", { maximumFractionDigits: 1 }).format(n);
}

export type MeterPoint = { label: string; consumption: number; outage: number };

/** سلسلة زمنية ثابتة (مشتقة من رقم العداد) لآخر ١٢ ساعة */
export function buildMeterSeries(meter: Meter): MeterPoint[] {
  const seed = Number(meter.id) || 1;
  const base = meter.status === "online" ? meter.consumption : 6;
  return Array.from({ length: 12 }, (_, i) => {
    const h = 11 - i;
    const wave = Math.sin((seed % 7) + i * 0.8) * 0.28 + Math.cos(i * 0.35) * 0.12;
    const consumption = Math.max(0, Number((base * (1 + wave)).toFixed(1)));
    const outageWave = (Math.sin(seed + i * 1.3) + 1) / 2;
    const outage = Number(
      (meter.status === "online" ? outageWave * 4 : 25 + outageWave * 45).toFixed(1),
    );
    return {
      label: new Intl.NumberFormat("ar-SA").format(23 - h) + ":٠٠",
      consumption,
      outage,
    };
  }).reverse();
}

