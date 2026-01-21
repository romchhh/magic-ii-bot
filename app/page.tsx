'use client';

import React from "react";
import { useRouter } from "next/navigation";
import { TrendingUp, Zap, Shield, ArrowRight, Newspaper, BookOpen } from "lucide-react";

export default function Home() {
  const router = useRouter();

  return (
    <div className="page-root">
      <div className="page-container">
        <header className="home-header">
          <div className="home-logo">
            <div className="home-logo-mark">
              <span className="home-logo-mark-emoji">〽️</span>
            </div>
            <div className="home-logo-text">
              <span className="home-logo-label emoji-text-small">
                AI TRADING
              </span>
              <span className="home-logo-name emoji-text-primary">
                MAGIC IIBOT
              </span>
            </div>
          </div>
          <div className="home-badge-desktop badge muted-small">
            Telegram WebApp
          </div>
        </header>

        <main className="page-main">
          <section className="home-hero">

            <div className="text-center">
              <h1 className="title-xl">
                Торгуй з{" "}
                <span className="title-highlight">
                  впевненістю
                </span>
              </h1>
              <p className="paragraph-main">
                Потужний AI-аналіз ринку, який надає точні торгові сигнали без зайвого шуму. Просто, швидко, ефективно.
              </p>
            </div>

            <div className="home-cta">
              <button
                onClick={() => router.push("/ai-signals")}
                className="button-primary"
              >
                Почати торгівлю
                <ArrowRight size={16} />
              </button>
              <p className="muted-small">
                50+ валютних пар • OTC та регулярні ринки
              </p>
            </div>

            <div style={{ 
              display: "flex", 
              gap: 16, 
              marginTop: 48,
              flexWrap: "wrap",
              justifyContent: "center"
            }}>
              <button
                onClick={() => router.push("/news")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "16px 24px",
                  borderRadius: "12px",
                  background: "#0f172a",
                  border: "1px solid #1e293b",
                  color: "#e5e7eb",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: 600,
                  transition: "all 0.2s",
                  minWidth: "200px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1e293b";
                  e.currentTarget.style.borderColor = "#334155";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#0f172a";
                  e.currentTarget.style.borderColor = "#1e293b";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Newspaper size={20} />
                <span>Новини ринку</span>
              </button>
              <button
                onClick={() => router.push("/instructions")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "16px 24px",
                  borderRadius: "12px",
                  background: "#0f172a",
                  border: "1px solid #1e293b",
                  color: "#e5e7eb",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: 600,
                  transition: "all 0.2s",
                  minWidth: "200px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#1e293b";
                  e.currentTarget.style.borderColor = "#334155";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#0f172a";
                  e.currentTarget.style.borderColor = "#1e293b";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <BookOpen size={20} />
                <span>Інструкції</span>
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}