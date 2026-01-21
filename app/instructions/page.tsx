"use client";

import React, { Suspense } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  BarChart3, 
  Clock, 
  TrendingUp,
  TrendingDown,
  Info,
  Shield,
} from "lucide-react";

interface InstructionStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  tips?: string[];
  warnings?: string[];
}

const INSTRUCTIONS: InstructionStep[] = [
  {
    id: 1,
    title: "Вибір валютної пари",
    description: "Оберіть валютну пару зі списку доступних. Система підтримує OTC та звичайні ринки. OTC ринки працюють 24/7, звичайні ринки - в робочі години.",
    icon: <BarChart3 size={24} />,
    tips: [
      "Почніть з популярних пар: EUR/USD, GBP/USD, USD/JPY",
      "OTC пари мають більшу волатильність",
      "Перевіряйте поточну ліквідність пари перед торгівлею",
    ],
  },
  {
    id: 2,
    title: "Вибір таймфрейму",
    description: "Таймфрейм визначає тривалість дії сигналу. Коротші таймфрейми (10с-5хв) підходять для скальпінгу, довші (20-40хв) - для позиційної торгівлі.",
    icon: <Clock size={24} />,
    tips: [
      "10с-30с: для швидких угод, потребує постійного моніторингу",
      "1хв-5хв: оптимально для початківців",
      "20хв-40хв: для довгострокових позицій, менше стресу",
    ],
    warnings: [
      "Короткі таймфрейми мають більший ризик",
      "Довгі таймфрейми можуть мати меншу точність",
    ],
  },
  {
    id: 3,
    title: "Генерація сигналу",
    description: "Після вибору пари та таймфрейму натисніть 'Згенерувати сигнал'. AI проаналізує ринкові дані та надасть рекомендацію (КУПИТИ або ПРОДАТИ).",
    icon: <Zap size={24} />,
    tips: [
      "Сигнал генерується 2-4 секунди",
      "Кожен сигнал унікальний та базується на поточних даних",
      "Сигнал дійсний до вказаного часу",
    ],
    warnings: [
      "Не використовуйте старі сигнали після закінчення терміну дії",
      "Завжди перевіряйте актуальність сигналу",
    ],
  },
  {
    id: 4,
    title: "Розуміння напрямку сигналу",
    description: "Сигнал 'КУПИТИ' означає, що AI очікує зростання ціни. Сигнал 'ПРОДАТИ' - очікування падіння. Використовуйте це для відкриття відповідної позиції.",
    icon: <TrendingUp size={24} />,
    tips: [
      "КУПИТИ: відкривайте довгу позицію (Long)",
      "ПРОДАТИ: відкривайте коротку позицію (Short)",
      "Поєднуйте з технічними індикаторами для підтвердження",
    ],
  },
  {
    id: 5,
    title: "Технічні індикатори",
    description: "Кожен сигнал супроводжується технічними індикаторами: RSI (відносна сила), MACD (трендовий індикатор), MA (ковзна середня). Використовуйте їх для підтвердження сигналу.",
    icon: <BarChart3 size={24} />,
    tips: [
      "RSI > 50: можливе зростання, RSI < 50: можливе падіння",
      "MACD позитивний: сигнал покупки, негативний: сигнал продажу",
      "MA показує загальний тренд",
    ],
    warnings: [
      "Індикатори - це допоміжний інструмент, не основний",
      "Завжди враховуйте контекст ринку",
    ],
  },
  {
    id: 6,
    title: "Управління ризиками",
    description: "Ніколи не ризикуйте більше, ніж можете втратити. Використовуйте стоп-лоси та тейк-профіти. Рекомендований ризик на угоду - не більше 1-2% від депозиту.",
    icon: <Shield size={24} />,
    tips: [
      "Встановлюйте стоп-лос на 1-2% від входу",
      "Тейк-профіт має бути в 2-3 рази більший за стоп-лос",
      "Не відкривайте більше 3-5 позицій одночасно",
    ],
    warnings: [
      "Ніколи не торгуйте на всі гроші",
      "Емоції - головний ворог трейдера",
      "Якщо втратили 3 угоди поспіль - зробіть паузу",
    ],
  },
  {
    id: 7,
    title: "Моніторинг новин",
    description: "Слідкуйте за новинами ринку. Важливі економічні події (виступи центральних банків, публікація даних) можуть кардинально змінити напрямок ринку.",
    icon: <Info size={24} />,
    tips: [
      "Перевіряйте календарь економічних подій",
      "Високий вплив новин може скасувати технічний сигнал",
      "Уникайте торгівлі під час важливих новин",
    ],
    warnings: [
      "Новини з високим впливом можуть викликати різкі рухи",
      "Волатильність під час новин значно зростає",
    ],
  },
  {
    id: 8,
    title: "Практика та навчання",
    description: "Почніть з демо-рахунку для практики. Вивчайте ринок, аналізуйте свої помилки, ведіть журнал угод. Досвід приходить з часом.",
    icon: <BookOpen size={24} />,
    tips: [
      "Практикуйтеся на демо-рахунку мінімум 1-2 місяці",
      "Ведіть журнал всіх угод з аналізом",
      "Вивчайте графіки та історичні дані",
      "Читайте фінансову літературу",
    ],
    warnings: [
      "Не поспішайте переходити на реальні гроші",
      "Демо-торгівля відрізняється від реальної психологічно",
    ],
  },
];

function InstructionsContent() {
  const router = useRouter();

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
                <BookOpen size={20} />
              </div>
              <span className="signals-title-text emoji-text-primary">
                Інструкції
              </span>
            </div>
            <div className="signals-spacer" />
          </div>
        </div>

        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 18px" }}>
          <div style={{ marginBottom: "32px" }}>
            <div className="signals-card">
              <div className="signals-card-header">
                <h2 className="signals-card-header-title">Як користуватися AI сигналами</h2>
                <p className="signals-card-header-subtitle">
                  Покрокова інструкція для ефективної торгівлі
                </p>
              </div>
              <div className="signals-result-section">
                <div className="signals-result-content">
                  <p style={{ fontSize: "15px", color: "#cbd5e1", lineHeight: 1.7 }}>
                    Цей посібник допоможе вам ефективно використовувати AI-сигнали для торгівлі на форекс. 
                    Дотримуйтесь рекомендацій та завжди пам'ятайте про управління ризиками.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {INSTRUCTIONS.map((instruction, index) => (
              <div key={instruction.id} className="signals-card">
                <div className="signals-result-section" style={{ height: "auto", minHeight: "200px", overflow: "visible" }}>
                  <div className="signals-result-content" style={{ position: "relative", top: "auto", left: "auto", right: "auto", bottom: "auto", width: "100%", justifyContent: "flex-start" }}>
                    <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "56px",
                          height: "56px",
                          borderRadius: "12px",
                          background: "#1e293b",
                          color: "#cbd5e1",
                          flexShrink: 0,
                        }}
                      >
                        {instruction.icon}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ 
                          display: "flex", 
                          alignItems: "center", 
                          gap: 12, 
                          marginBottom: 14,
                          flexWrap: "wrap",
                        }}>
                          <span
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              width: "28px",
                              height: "28px",
                              borderRadius: "6px",
                              background: "#2563eb",
                              color: "#fff",
                              fontSize: "14px",
                              fontWeight: 700,
                              flexShrink: 0,
                            }}
                          >
                            {index + 1}
                          </span>
                          <h3 style={{ 
                            fontSize: "20px", 
                            fontWeight: 700, 
                            color: "#e5e7eb",
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                            lineHeight: 1.4,
                          }}>
                            {instruction.title}
                          </h3>
                        </div>
                        <p style={{ 
                          fontSize: "15px", 
                          color: "#94a3b8", 
                          lineHeight: 1.7, 
                          marginBottom: 18,
                          wordWrap: "break-word",
                          overflowWrap: "break-word",
                        }}>
                          {instruction.description}
                        </p>

                        {instruction.tips && instruction.tips.length > 0 && (
                          <div style={{ marginBottom: 18 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                              <CheckCircle2 size={18} color="#10b981" />
                              <span style={{ fontSize: "13px", fontWeight: 600, color: "#10b981", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Поради
                              </span>
                            </div>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                              {instruction.tips.map((tip, tipIndex) => (
                                <li
                                  key={tipIndex}
                                  style={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 12,
                                    marginBottom: 10,
                                    fontSize: "14px",
                                    color: "#cbd5e1",
                                    lineHeight: 1.7,
                                    wordWrap: "break-word",
                                    overflowWrap: "break-word",
                                  }}
                                >
                                  <span style={{ color: "#10b981", marginTop: 5, flexShrink: 0 }}>•</span>
                                  <span style={{ flex: 1 }}>{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {instruction.warnings && instruction.warnings.length > 0 && (
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                              <AlertCircle size={18} color="#ef4444" />
                              <span style={{ fontSize: "13px", fontWeight: 600, color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                Увага
                              </span>
                            </div>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                              {instruction.warnings.map((warning, warnIndex) => (
                                <li
                                  key={warnIndex}
                                  style={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    gap: 12,
                                    marginBottom: 10,
                                    fontSize: "14px",
                                    color: "#fca5a5",
                                    lineHeight: 1.7,
                                    wordWrap: "break-word",
                                    overflowWrap: "break-word",
                                  }}
                                >
                                  <span style={{ color: "#ef4444", marginTop: 5, flexShrink: 0 }}>⚠</span>
                                  <span style={{ flex: 1 }}>{warning}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "32px", marginBottom: "32px" }}>
            <div className="signals-card" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)", border: "1px solid #2563eb" }}>
              <div className="signals-card-header">
                <h2 className="signals-card-header-title">Важливо пам'ятати</h2>
                <p className="signals-card-header-subtitle">
                  Торгівля на форекс має ризики
                </p>
              </div>
              <div className="signals-result-section">
                <div className="signals-result-content">
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <p style={{ fontSize: "14px", color: "#cbd5e1", lineHeight: 1.7 }}>
                      AI-сигнали - це інструмент для допомоги в прийнятті рішень, але не гарантія прибутку. 
                      Завжди використовуйте власний аналіз та дотримуйтесь правил управління ризиками.
                    </p>
                    <p style={{ fontSize: "14px", color: "#94a3b8", lineHeight: 1.7 }}>
                      Торгуйте відповідально. Не ризикуйте більше, ніж можете втратити.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InstructionsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50" />}>
      <InstructionsContent />
    </Suspense>
  );
}
