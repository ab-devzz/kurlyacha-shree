"use client";

import Link from "next/link";
import { quickActionCards } from "@/data/translations";

interface QuickActionsGridProps {
  lang: "mr" | "en";
}

export default function QuickActionsGrid({ lang }: QuickActionsGridProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <div className="text-center mb-8 space-y-2">
        <h3 className="font-rozha text-2xl sm:text-3xl font-bold tracking-wide text-amber-500">
          {lang === "mr" ? "भक्तांसाठी विशेष सेवा" : "Devotional Services & Features"}
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto font-devanagari">
          {lang === "mr"
            ? "कुर्ल्याच्या श्रींच्या चरणी ऑनलाइन सेवा अर्पण करा व थेट दर्शन घ्या"
            : "Offer prayers, book pooja, and access live darshan anytime"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {quickActionCards.map((card) => (
          <Link
            key={card.id}
            href={card.href}
            className={`group relative rounded-2xl border p-5 sm:p-6 backdrop-blur-xl bg-gradient-to-br ${card.color} ${card.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden`}
          >
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-4">
              <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full border ${card.borderColor} ${card.textColor} bg-neutral-950/40`}>
                {lang === "mr" ? card.badgeMr : card.badgeEn}
              </span>
              <span className="text-amber-500 group-hover:translate-x-1 transition-transform">
                ➔
              </span>
            </div>

            {/* Title & Description */}
            <div className="space-y-2">
              <h4 className="text-base sm:text-lg font-bold font-devanagari text-zinc-100 group-hover:text-amber-300 transition-colors">
                {lang === "mr" ? card.titleMr : card.titleEn}
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light font-devanagari">
                {lang === "mr" ? card.descMr : card.descEn}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
