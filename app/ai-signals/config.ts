export const OTC_PAIRS = [
  "AED/CNY OTC",
  "BHD/CNY OTC",
  "CAD/JPY OTC",
  "CHF/NOK OTC",
  "EUR/HUF OTC",
  "EUR/JPY OTC",
  "EUR/TRY OTC",
  "GBP/AUD OTC",
  "JOD/CNY OTC",
  "KES/USD OTC",
  "OMR/CNY OTC",
  "QAR/CNY OTC",
  "SAR/CNY OTC",
  "TND/USD OTC",
  "UAH/USD OTC",
  "USD/ARS OTC",
  "USD/BDT OTC",
  "USD/CHF OTC",
  "USD/CNH OTC",
  "USD/COP OTC",
  "USD/EGP OTC",
  "USD/INR OTC",
  "USD/JPY OTC",
  "USD/MYR OTC",
  "ZAR/USD OTC",
  "EUR/GBP OTC",
  "GBP/USD OTC",
  "AUD/CHF OTC",
  "MAD/USD OTC",
  "USD/THB OTC",
  "AUD/JPY OTC",
  "USD/PKR OTC",
  "AUD/CAD OTC",
  "EUR/CHF OTC",
  "CHF/JPY OTC",
  "EUR/NZD OTC",
  "LBP/USD OTC",
  "NZD/USD OTC",
  "AUD/USD OTC",
  "USD/PHP OTC",
  "AUD/NZD OTC",
  "YER/USD OTC",
];

export const REGULAR_PAIRS = [
  "CAD/CHF",
  "CAD/JPY",
  "CHF/JPY",
  "EUR/AUD",
  "EUR/CAD",
  "EUR/GBP",
  "EUR/JPY",
  "AUD/CHF",
  "USD/JPY",
];

export const TIMEFRAMES = [
  { key: "sec10", label: "10с", minutes: 0.167 },
  { key: "sec15", label: "15с", minutes: 0.25 },
  { key: "sec30", label: "30с", minutes: 0.5 },
  { key: "min1", label: "1хв", minutes: 1 },
  { key: "min5", label: "5хв", minutes: 5 },
  { key: "min20", label: "20хв", minutes: 20 },
  { key: "min30", label: "30хв", minutes: 30 },
  { key: "min40", label: "40хв", minutes: 40 },
] as const;

const CURRENCY_FLAGS: Record<string, string> = {
  AED: "🇦🇪",
  BHD: "🇧🇭",
  CAD: "🇨🇦",
  CHF: "🇨🇭",
  CNY: "🇨🇳",
  CNH: "🇨🇳",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
  HUF: "🇭🇺",
  JPY: "🇯🇵",
  JOD: "🇯🇴",
  KES: "🇰🇪",
  NOK: "🇳🇴",
  OMR: "🇴🇲",
  QAR: "🇶🇦",
  SAR: "🇸🇦",
  TRY: "🇹🇷",
  TND: "🇹🇳",
  UAH: "🇺🇦",
  USD: "🇺🇸",
  ARS: "🇦🇷",
  BDT: "🇧🇩",
  COP: "🇨🇴",
  EGP: "🇪🇬",
  INR: "🇮🇳",
  MYR: "🇲🇾",
  ZAR: "🇿🇦",
  AUD: "🇦🇺",
  MAD: "🇲🇦",
  THB: "🇹🇭",
  PKR: "🇵🇰",
  PHP: "🇵🇭",
  NZD: "🇳🇿",
  LBP: "🇱🇧",
  YER: "🇾🇪",
};

export const getPairWithFlags = (
  pair: string,
): { baseFlag: string; base: string; quoteFlag: string; quote: string; suffix: string } => {
  const parts = pair.replace(" OTC", "").split("/");
  if (parts.length === 2) {
    const [base, quote] = parts;
    const baseFlag = CURRENCY_FLAGS[base] || "";
    const quoteFlag = CURRENCY_FLAGS[quote] || "";
    const suffix = pair.includes("OTC") ? " OTC" : "";
    return { baseFlag, base, quoteFlag, quote, suffix };
  }
  return { baseFlag: "", base: pair, quoteFlag: "", quote: "", suffix: "" };
};

