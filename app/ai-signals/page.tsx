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
} from "lucide-react";
import { OTC_PAIRS, REGULAR_PAIRS, TIMEFRAMES, getPairWithFlags } from "./config";

interface Signal {
  symbol: string;
  direction: "buy" | "sell";
  timeTo: string;
}

function AISignalsContent() {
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
    const timeTo = new Date(now.getTime() + 60000);
    const timeToStr = `${String(timeTo.getHours()).padStart(2, "0")}:${String(
      timeTo.getMinutes(),
    ).padStart(2, "0")}`;

    setSignal({
      symbol: selectedPair,
      direction,
      timeTo: timeToStr,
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

              <div className="signals-result-section">
                <div className="signals-result-content">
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
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      {/* Pair Info */}
                      <div className="signals-result-row">
                        <span className="signals-result-label">
                          Валютна пара
                        </span>
                        <div className="signals-result-value-row">
                          {(() => {
                            const { baseFlag, base, quoteFlag, quote, suffix } = getPairWithFlags(signal.symbol);
                            return (
                              <>
                                <span>{baseFlag}</span>
                                <span>{base}/{quote}</span>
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
                        <div className="signals-result-value-row">
                          <Clock size={18} color="#94a3b8" />
                          <span>
                            {signal.timeTo}
                          </span>
                        </div>
                      </div>

                      {/* New Signal Button */}
                      <button
                        onClick={generateSignal}
                        className="signals-generate-button"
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
