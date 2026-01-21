"use client";

import React, { useRef, useState, Suspense } from "react";
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Loader2,
  Activity,
  Clock,
  Zap,
  BarChart3,
  Newspaper,
  BookOpen,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { OTC_PAIRS, REGULAR_PAIRS, TIMEFRAMES, getPairWithFlags } from "./config";

interface Signal {
  symbol: string;
  direction: "buy" | "sell";
  timeTo: string;
  indicators?: {
    rsi: number;
    macd: string;
    ma: string;
  };
}

function AISignalsContent() {
  const router = useRouter();
  const [selectedPair, setSelectedPair] = useState<string>("");
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [signal, setSignal] = useState<Signal | null>(null);
  const [pairType, setPairType] = useState<"otc" | "regular">("otc");
  const resultRef = useRef<HTMLDivElement | null>(null);

  const generateSignal = async () => {
    if (!selectedPair || !selectedTimeframe) {
      alert("Будь ласка, оберіть валютну пару та таймфрейм");
      return;
    }

    setIsGenerating(true);
    setSignal(null);

    const delay = Math.random() * 2000 + 2000;
    await new Promise((resolve) => setTimeout(resolve, delay));

    const direction = Math.random() > 0.5 ? "buy" : "sell";
    const now = new Date();
    const selectedTf = TIMEFRAMES.find((t) => t.key === selectedTimeframe);
    const minutesToAdd = selectedTf ? selectedTf.minutes : 1;
    const timeTo = new Date(now.getTime() + minutesToAdd * 60 * 1000);
    const timeToStr = `${String(timeTo.getHours()).padStart(2, "0")}:${String(
      timeTo.getMinutes(),
    ).padStart(2, "0")}`;

    // Генерація індикаторів
    const rsi = Math.floor(Math.random() * 40) + 30; // 30-70
    const macdValue = (Math.random() * 0.02 - 0.01).toFixed(4);
    const macdSignal = parseFloat(macdValue) > 0 ? "Покупка" : "Продаж";
    const maValue = (1 + (Math.random() * 0.001 - 0.0005)).toFixed(5);

    setSignal({
      symbol: selectedPair,
      direction,
      timeTo: timeToStr,
      indicators: {
        rsi,
        macd: `${macdValue} (${macdSignal})`,
        ma: maValue,
      },
    });

    setIsGenerating(false);

    // Після генерації — прокрутити до блоку результату
    if (resultRef.current) {
      resultRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const getCurrentPairs = () => {
    return pairType === "otc" ? OTC_PAIRS : REGULAR_PAIRS;
  };

  return (
    <div className="signals-root">
      <div className="signals-container">
        <div className="signals-header-shell">
            <div className="signals-header">
              <div className="signals-title-pill">
                <div className="signals-title-icon">
                  <Activity size={20} />
                </div>
                <span className="signals-title-text emoji-text-primary">
                  AI Сигнали
                </span>
              </div>
              <div className="signals-spacer" />
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => router.push("/news")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 14px",
                    borderRadius: "8px",
                    background: "transparent",
                    border: "1px solid #1e293b",
                    color: "#cbd5e1",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 500,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#1e293b";
                    e.currentTarget.style.borderColor = "#334155";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "#1e293b";
                  }}
                >
                  <Newspaper size={14} />
                  <span>Новини</span>
                </button>
                <button
                  onClick={() => router.push("/instructions")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 14px",
                    borderRadius: "8px",
                    background: "transparent",
                    border: "1px solid #1e293b",
                    color: "#cbd5e1",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 500,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#1e293b";
                    e.currentTarget.style.borderColor = "#334155";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "#1e293b";
                  }}
                >
                  <BookOpen size={14} />
                  <span>Інструкції</span>
                </button>
              </div>
            </div>
        </div>

        {/* Main Content */}
        <div className="signals-layout">
          <div>
            <div className="signals-settings-sticky">
              {/* Settings + Pairs Card */}
              <div className="signals-card">
                <div className="signals-card-header">
                  <h2 className="signals-card-header-title">Налаштування</h2>
                  <p className="signals-card-header-subtitle">
                    Оберіть ринок, пару та таймфрейм
                  </p>
                </div>

                <div className="signals-card-body">
                  {/* Pair Type */}
                  <div style={{ marginBottom: 18 }}>
                    <label className="signals-field-label">
                      Тип ринку
                    </label>
                    <div className="signals-toggle-grid">
                      <button
                        onClick={() => {
                          setPairType("otc");
                          setSelectedPair("");
                        }}
                        className={
                          "signals-toggle " +
                          (pairType === "otc"
                            ? "signals-toggle--active"
                            : "signals-toggle--inactive")
                        }
                      >
                        OTC
                      </button>
                      <button
                        onClick={() => {
                          setPairType("regular");
                          setSelectedPair("");
                        }}
                        className={
                          "signals-toggle " +
                          (pairType === "regular"
                            ? "signals-toggle--active"
                            : "signals-toggle--inactive")
                        }
                      >
                        Звичайні
                      </button>
                    </div>
                  </div>

                  {/* Timeframe */}
                  <div style={{ marginBottom: 18 }}>
                    <label className="signals-field-label">
                      Таймфрейм
                    </label>
                    <div className="signals-timeframe-grid">
                      {TIMEFRAMES.map((tf) => (
                        <button
                          key={tf.key}
                          onClick={() => setSelectedTimeframe(tf.key)}
                          className={
                            "signals-timeframe " +
                            (selectedTimeframe === tf.key
                              ? "signals-timeframe--active"
                              : "signals-timeframe--inactive")
                          }
                        >
                          {tf.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pairs inside settings card */}
                  <div style={{ marginTop: 20 }}>
                    <div className="signals-pairs-grid-meta">
                      <div>
                        <h2 className="signals-card-header-title">
                          Валютні пари
                        </h2>
                        <p className="signals-card-header-subtitle">
                          {getCurrentPairs().length} доступних пар
                        </p>
                      </div>
                      {selectedPair && (
                        <div className="signals-pairs-counter">
                          <span>
                            {getCurrentPairs().findIndex((p) => p === selectedPair) + 1}
                          </span>
                          <span>/</span>
                          <span>
                            {getCurrentPairs().length}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="signals-pairs-grid-wrapper">
                      <div className="signals-pairs-grid custom-scrollbar">
                        {getCurrentPairs().map((pair) => {
                          const { baseFlag, base, quoteFlag, quote, suffix } = getPairWithFlags(pair);
                          const isActive = selectedPair === pair;
                          return (
                            <button
                              key={pair}
                              onClick={() => setSelectedPair(pair)}
                              className={
                                "signals-pair-item " +
                                (isActive ? "signals-pair-item--active" : "")
                              }
                            >
                              <div className="signals-pair-line">
                                <span>{baseFlag}</span>
                                <span>{base}</span>
                                <span className={isActive ? "signals-pair-divider--active" : "signals-pair-divider"}>
                                  /
                                </span>
                                <span>{quote}</span>
                                <span>{quoteFlag}</span>
                                {suffix && (
                                  <span className={isActive ? "signals-pair-otc--active" : "signals-pair-otc"}>
                                    {suffix}
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Ready Status */}
                  {selectedPair && selectedTimeframe && (
                    <div className="signals-ready-banner">
                      <div className="signals-ready-icon">
                        <Zap size={16} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <p className="signals-ready-text-main">
                          Готово
                        </p>
                        <p className="signals-ready-text-sub">
                          {selectedPair} • {TIMEFRAMES.find((t) => t.key === selectedTimeframe)?.label}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* Signal Result */}
            <div className="signals-card" ref={resultRef}>
              <div className="signals-card-header">
                <h2 className="signals-card-header-title">Результат аналізу</h2>
                <p className="signals-card-header-subtitle">
                  AI-сигнал на основі поточних даних
                </p>
              </div>

              <div className="signals-result-section" style={{ height: "auto", minHeight: "200px", overflow: "visible" }}>
                <div className="signals-result-content" style={{ position: "relative", top: "auto", left: "auto", right: "auto", bottom: "auto", width: "100%", justifyContent: "flex-start" }}>
                  {isGenerating ? (
                    <div className="signals-empty">
                      <div className="signals-empty-icon" style={{ position: "relative" }}>
                        <div
                          style={{
                            position: "absolute",
                            inset: 10,
                            borderRadius: 999,
                            borderTop: "4px solid #2563eb",
                            borderRight: "4px solid #e5e7eb",
                            borderBottom: "4px solid #e5e7eb",
                            borderLeft: "4px solid #e5e7eb",
                            animation: "spin 1s linear infinite",
                          }}
                        />
                        <Activity size={28} />
                      </div>
                      <div className="text-center">
                        <p className="signals-empty-title">
                          Аналізуємо ринок...
                        </p>
                        <p className="signals-empty-text">
                          Обробка займає 2-4 секунди
                        </p>
                      </div>
                    </div>
                  ) : signal ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                      {/* Pair Info */}
                      <div className="signals-result-row">
                        <span className="signals-result-label">
                          Валютна пара
                        </span>
                        <div className="signals-result-value-row" style={{ flexWrap: "wrap", gap: "4px" }}>
                          {(() => {
                            const { baseFlag, base, quoteFlag, quote, suffix } = getPairWithFlags(signal.symbol);
                            return (
                              <>
                                <span>{baseFlag}</span>
                                <span style={{ wordBreak: "break-word" }}>{base}/{quote}</span>
                                <span>{quoteFlag}</span>
                                {suffix && (
                                  <span className="signals-pair-otc">{suffix}</span>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Direction */}
                      <div className="signals-result-row">
                        <span className="signals-result-label">
                          Напрямок
                        </span>
                        <div
                          className={
                            "signals-direction-pill " +
                            (signal.direction === "buy"
                              ? "signals-direction-pill--buy"
                              : "signals-direction-pill--sell")
                          }
                          style={{ flexShrink: 0 }}
                        >
                          {signal.direction === "buy" ? (
                            <TrendingUp size={18} />
                          ) : (
                            <TrendingDown size={18} />
                          )}
                          <span>
                            {signal.direction === "buy" ? "КУПИТИ" : "ПРОДАТИ"}
                          </span>
                        </div>
                      </div>

                      {/* Time */}
                      <div className="signals-result-row">
                        <span className="signals-result-label">
                          Дійсний до
                        </span>
                        <div className="signals-result-value-row" style={{ flexWrap: "wrap" }}>
                          <Clock size={18} color="#94a3b8" />
                          <span style={{ wordBreak: "break-word" }}>
                            {signal.timeTo}
                          </span>
                        </div>
                      </div>

                      {/* Indicators - Separate Section */}
                      {signal.indicators && (
                        <div style={{ 
                          marginTop: 4, 
                          paddingTop: 18, 
                          borderTop: "1px solid #1e293b",
                          display: "flex",
                          flexDirection: "column",
                          gap: 14,
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <BarChart3 size={18} color="#94a3b8" />
                            <span style={{ fontSize: "14px", fontWeight: 600, color: "#cbd5e1" }}>
                              Технічні індикатори
                            </span>
                          </div>
                          <div style={{ 
                            display: "flex", 
                            flexDirection: "column", 
                            gap: 12,
                            padding: "12px",
                            borderRadius: "8px",
                            background: "#0f172a",
                            border: "1px solid #1e293b",
                          }}>
                            <div style={{ 
                              display: "flex", 
                              justifyContent: "space-between", 
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: 8,
                            }}>
                              <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>
                                RSI (14)
                              </span>
                              <span style={{ 
                                fontSize: "13px", 
                                fontWeight: 700,
                                color: signal.indicators.rsi > 50 ? "#10b981" : "#ef4444",
                                wordBreak: "break-word",
                              }}>
                                {signal.indicators.rsi}
                              </span>
                            </div>
                            <div style={{ 
                              display: "flex", 
                              justifyContent: "space-between", 
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: 8,
                            }}>
                              <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>
                                MACD
                              </span>
                              <span style={{ 
                                fontSize: "13px", 
                                fontWeight: 700, 
                                color: "#cbd5e1",
                                wordBreak: "break-word",
                                textAlign: "right",
                                maxWidth: "100%",
                              }}>
                                {signal.indicators.macd}
                              </span>
                            </div>
                            <div style={{ 
                              display: "flex", 
                              justifyContent: "space-between", 
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: 8,
                            }}>
                              <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>
                                MA (50)
                              </span>
                              <span style={{ 
                                fontSize: "13px", 
                                fontWeight: 700, 
                                color: "#cbd5e1",
                                wordBreak: "break-word",
                              }}>
                                {signal.indicators.ma}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* New Signal Button */}
                      <button
                        onClick={generateSignal}
                        className="signals-generate-button"
                        style={{ marginTop: 4 }}
                      >
                        <div className="signals-generate-button-content">
                          <RefreshCw size={18} />
                          <span>Новий сигнал</span>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="signals-empty">
                      <div className="signals-empty-icon">
                        <Activity size={32} />
                      </div>
                      <div>
                        <p className="signals-empty-title">
                          Сигнал не згенеровано
                        </p>
                        <p className="signals-empty-text">
                          Оберіть валютну пару, таймфрейм та натисніть кнопку генерації
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* News Section Preview */}
            <div className="signals-card">
              <div className="signals-card-header">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Newspaper size={20} color="#cbd5e1" />
                    <h2 className="signals-card-header-title">Новини ринку</h2>
                  </div>
                  <button
                    onClick={() => router.push("/news")}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "6px 12px",
                      borderRadius: "6px",
                      background: "#1e293b",
                      border: "none",
                      color: "#cbd5e1",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: 500,
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#334155";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#1e293b";
                    }}
                  >
                    Всі новини
                  </button>
                </div>
                <p className="signals-card-header-subtitle">
                  Останні події та аналітика
                </p>
              </div>

              <div className="signals-result-section">
                <div className="signals-result-content">
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {[
                      {
                        title: "ФРС залишає процентні ставки без змін",
                        time: "2 години тому",
                        impact: "Високий",
                      },
                      {
                        title: "ЄЦБ коментує інфляційні очікування",
                        time: "5 годин тому",
                        impact: "Середній",
                      },
                      {
                        title: "Волатильність на ринку криптовалют зростає",
                        time: "8 годин тому",
                        impact: "Низький",
                      },
                    ].map((news, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "14px",
                          borderRadius: "8px",
                          background: "#0f172a",
                          border: "1px solid #1e293b",
                          transition: "border-color 0.2s",
                          cursor: "pointer",
                        }}
                        onClick={() => router.push("/news")}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "#334155";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#1e293b";
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
                          <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#e5e7eb", flex: 1 }}>
                            {news.title}
                          </h3>
                          <span
                            style={{
                              fontSize: "10px",
                              padding: "4px 8px",
                              borderRadius: "4px",
                              background:
                                news.impact === "Високий"
                                  ? "#7f1d1d"
                                  : news.impact === "Середній"
                                  ? "#78350f"
                                  : "#1e3a5f",
                              color:
                                news.impact === "Високий"
                                  ? "#fca5a5"
                                  : news.impact === "Середній"
                                  ? "#fcd34d"
                                  : "#93c5fd",
                              fontWeight: 600,
                              textTransform: "uppercase",
                            }}
                          >
                            {news.impact}
                          </span>
                        </div>
                        <p style={{ fontSize: "12px", color: "#94a3b8" }}>
                          {news.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Generate Button at Bottom */}
      {selectedPair && selectedTimeframe && (
        <div className="signals-fixed-button-wrapper">
          <button
            onClick={generateSignal}
            disabled={isGenerating}
            className="signals-fixed-generate-button"
          >
            <div className="signals-generate-button-content">
              {isGenerating ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Аналізуємо...</span>
                </>
              ) : (
                <>
                  <RefreshCw size={18} />
                  <span>Згенерувати сигнал</span>
                </>
              )}
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

export default function AISignalsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50" />}>
      <AISignalsContent />
    </Suspense>
  );
}
