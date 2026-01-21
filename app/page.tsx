'use client';

import React from "react";
import { useRouter } from "next/navigation";
import { TrendingUp, Zap, Shield, ArrowRight } from "lucide-react";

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
          </section>
        </main>
      </div>
    </div>
  );
}