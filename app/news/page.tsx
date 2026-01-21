"use client";

import React, { Suspense } from "react";
import { useRouter } from "next/navigation";
import { Newspaper, ArrowLeft, Clock, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  time: string;
  impact: "Високий" | "Середній" | "Низький";
  category: string;
  trend?: "up" | "down" | "neutral";
}

const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: "ФРС залишає процентні ставки без змін на рівні 5.25-5.50%",
    description: "Федеральна резервна система США вирішила залишити ключову процентну ставку без змін. Голова ФРС зазначив, що інфляція поступово сповільнюється, але потребує подальшого моніторингу.",
    time: "2 години тому",
    impact: "Високий",
    category: "Монетарна політика",
    trend: "neutral",
  },
  {
    id: 2,
    title: "ЄЦБ коментує інфляційні очікування на наступний квартал",
    description: "Європейський центральний банк опублікував оновлені прогнози інфляції. Очікується, що інфляція досягне цільового рівня 2% до кінця 2024 року.",
    time: "5 годин тому",
    impact: "Середній",
    category: "Економіка",
    trend: "down",
  },
  {
    id: 3,
    title: "Волатильність на ринку криптовалют зростає після останніх подій",
    description: "Ринок криптовалют демонструє підвищену волатильність. Біткойн коливається в межах $42,000-$45,000, що вказує на невизначеність інвесторів.",
    time: "8 годин тому",
    impact: "Низький",
    category: "Криптовалюти",
    trend: "up",
  },
  {
    id: 4,
    title: "Банк Англії розглядає можливість зниження ставок у другому кварталі",
    description: "Голова Банку Англії надав сигнали про можливе зниження процентних ставок, якщо інфляція продовжить знижуватися. Ринок очікує першого зниження в червні 2024.",
    time: "12 годин тому",
    impact: "Високий",
    category: "Монетарна політика",
    trend: "down",
  },
  {
    id: 5,
    title: "Китай опублікував дані про зростання ВВП - вище очікувань",
    description: "Китайська економіка показала зростання ВВП на 5.2% у четвертому кварталі, що вище прогнозів аналітиків. Це позитивно вплинуло на азійські ринки.",
    time: "15 годин тому",
    impact: "Середній",
    category: "Економіка",
    trend: "up",
  },
  {
    id: 6,
    title: "Нафта Brent впала нижче $80 за барель",
    description: "Ціни на нафту продовжують знижуватися через збільшення запасів у США та послаблення глобального попиту. Brent торгується на рівні $79.50 за барель.",
    time: "18 годин тому",
    impact: "Середній",
    category: "Сировина",
    trend: "down",
  },
  {
    id: 7,
    title: "Японська єна слабшає до 150.50 за долар",
    description: "Японська єна досягла нового мінімуму проти долара США. Банк Японії моніторить ситуацію, але поки не втручається в ринок.",
    time: "1 день тому",
    impact: "Високий",
    category: "Валютний ринок",
    trend: "down",
  },
  {
    id: 8,
    title: "Німеччина опублікувала позитивні дані про промислове виробництво",
    description: "Промислове виробництво в Німеччині зросло на 0.8% у грудні, що вище очікувань. Це вказує на поступове відновлення німецької економіки.",
    time: "1 день тому",
    impact: "Середній",
    category: "Економіка",
    trend: "up",
  },
  {
    id: 9,
    title: "Швейцарський франк зміцнюється на тлі геополітичної невизначеності",
    description: "Швейцарський франк виступає як валюта-утікач під час геополітичної напруженості. USD/CHF впав до 0.8650.",
    time: "1 день тому",
    impact: "Низький",
    category: "Валютний ринок",
    trend: "up",
  },
  {
    id: 10,
    title: "Австралійський долар зростає на фоні зростання цін на залізну руду",
    description: "AUD/USD піднявся до 0.6750 після зростання цін на залізну руду. Китайський попит на сировину підтримує австралійську валюту.",
    time: "2 дні тому",
    impact: "Середній",
    category: "Валютний ринок",
    trend: "up",
  },
  {
    id: 11,
    title: "Канадський долар отримав підтримку від зростання цін на нафту",
    description: "USD/CAD впав до 1.3450 після короткострокового зростання цін на нафту. Канадська економіка залежить від експорту енергоносіїв.",
    time: "2 дні тому",
    impact: "Низький",
    category: "Валютний ринок",
    trend: "down",
  },
  {
    id: 12,
    title: "Турецька ліра продовжує слабшати через високу інфляцію",
    description: "USD/TRY досяг нового історичного максимуму на рівні 30.50. Висока інфляція та політична невизначеність тиснуть на турецьку валюту.",
    time: "2 дні тому",
    impact: "Середній",
    category: "Валютний ринок",
    trend: "down",
  },
  {
    id: 13,
    title: "Нові дані про зайнятість в США вище очікувань",
    description: "Ринок праці США показав додавання 216,000 нових робочих місць у грудні, що вище прогнозів. Безробіття залишилося на рівні 3.7%.",
    time: "3 дні тому",
    impact: "Високий",
    category: "Економіка",
    trend: "up",
  },
  {
    id: 14,
    title: "Банк Японії розглядає можливість виходу з негативних ставок",
    description: "Голова Банку Японії надав натяки на можливий вихід з політики негативних процентних ставок у першій половині 2024 року.",
    time: "3 дні тому",
    impact: "Високий",
    category: "Монетарна політика",
    trend: "up",
  },
  {
    id: 15,
    title: "Золото досягло нового максимуму через геополітичну напруженість",
    description: "Ціна золота піднялася до $2,050 за унцію на тлі геополітичної невизначеності. Інвестори шукають безпечні активи.",
    time: "3 дні тому",
    impact: "Середній",
    category: "Сировина",
    trend: "up",
  },
];

function NewsContent() {
  const router = useRouter();

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "Високий":
        return { bg: "#7f1d1d", text: "#fca5a5" };
      case "Середній":
        return { bg: "#78350f", text: "#fcd34d" };
      case "Низький":
        return { bg: "#1e3a5f", text: "#93c5fd" };
      default:
        return { bg: "#1e293b", text: "#94a3b8" };
    }
  };

  return (
    <div className="signals-root">
      <div className="signals-container">
        <div className="signals-header-shell">
          <div className="signals-header">
            <button
              onClick={() => router.push("/ai-signals")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                border: "none",
                color: "#cbd5e1",
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: "8px",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#1e293b";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <ArrowLeft size={18} />
              <span style={{ fontSize: "14px", fontWeight: 500 }}>Назад</span>
            </button>
            <div className="signals-title-pill">
              <div className="signals-title-icon">
                <Newspaper size={20} />
              </div>
              <span className="signals-title-text emoji-text-primary">
                Новини ринку
              </span>
            </div>
            <div className="signals-spacer" />
          </div>
        </div>

        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 18px 40px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div className="signals-card">
              <div className="signals-card-header">
                <h2 className="signals-card-header-title">Останні події</h2>
                <p className="signals-card-header-subtitle">
                  {NEWS_DATA.length} новин • Оновлюється щодня
                </p>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {NEWS_DATA.map((news) => {
              const impactColors = getImpactColor(news.impact);
              return (
                <div
                  key={news.id}
                  className="signals-card"
                  style={{
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#334155";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#1e293b";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="signals-result-section">
                    <div className="signals-result-content">
                      {/* Header with category and impact */}
                      <div style={{ 
                        display: "flex", 
                        justifyContent: "space-between", 
                        alignItems: "flex-start", 
                        gap: 16,
                        marginBottom: 16,
                        flexWrap: "wrap"
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <span
                            style={{
                              fontSize: "11px",
                              padding: "6px 12px",
                              borderRadius: "8px",
                              background: "#1e293b",
                              color: "#94a3b8",
                              fontWeight: 600,
                              textTransform: "uppercase",
                              letterSpacing: "0.5px",
                            }}
                          >
                            {news.category}
                          </span>
                          {news.trend && (
                            <div style={{ 
                              display: "flex", 
                              alignItems: "center", 
                              gap: 6,
                              padding: "4px 8px",
                              borderRadius: "6px",
                              background: news.trend === "up" ? "#064e3b" : news.trend === "down" ? "#7f1d1d" : "#1e293b",
                            }}>
                              {news.trend === "up" ? (
                                <TrendingUp size={16} color="#10b981" />
                              ) : news.trend === "down" ? (
                                <TrendingDown size={16} color="#ef4444" />
                              ) : (
                                <AlertCircle size={16} color="#94a3b8" />
                              )}
                            </div>
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: "11px",
                            padding: "6px 12px",
                            borderRadius: "8px",
                            background: impactColors.bg,
                            color: impactColors.text,
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {news.impact}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 style={{ 
                        fontSize: "18px", 
                        fontWeight: 700, 
                        color: "#e5e7eb", 
                        marginBottom: 12, 
                        lineHeight: 1.5,
                        wordWrap: "break-word",
                        overflowWrap: "break-word",
                      }}>
                        {news.title}
                      </h3>

                      {/* Description */}
                      <p style={{ 
                        fontSize: "15px", 
                        color: "#94a3b8", 
                        lineHeight: 1.7, 
                        marginBottom: 16,
                        wordWrap: "break-word",
                        overflowWrap: "break-word",
                      }}>
                        {news.description}
                      </p>

                      {/* Footer with time */}
                      <div style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: 8,
                        paddingTop: 12,
                        borderTop: "1px solid #1e293b",
                      }}>
                        <Clock size={16} color="#64748b" />
                        <span style={{ fontSize: "13px", color: "#64748b", fontWeight: 500 }}>
                          {news.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50" />}>
      <NewsContent />
    </Suspense>
  );
}
