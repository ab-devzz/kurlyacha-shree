"use client";

import Link from "next/link";
import { homeScheduleHighlights } from "@/data/schedule";

interface HighlightsSectionProps {
  lang: "mr" | "en";
}

export default function HighlightsSection({ lang }: HighlightsSectionProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs font-bold text-amber-500 tracking-wider uppercase font-devanagari">
            {lang === "mr" ? "उत्सव दिनदर्शिका" : "FESTIVAL HIGHLIGHTS"}
          </span>
          <h3 className="font-rozha text-2xl sm:text-3xl font-bold tracking-wide text-zinc-100 mt-1">
            {lang === "mr" ? "प्रमुख सोहळे आणि कार्यक्रम" : "Key Events & Timetable"}
          </h3>
        </div>

        <Link
          href="/schedule"
          className="text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 font-devanagari"
        >
          <span>{lang === "mr" ? "संपूर्ण दिनदर्शिका पहा" : "View Full Schedule"}</span>
          <span>➔</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {homeScheduleHighlights.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl border backdrop-blur-xl transition-all hover:border-amber-500/40 space-y-3 relative overflow-hidden"
            style={{
              backgroundColor: "var(--card-bg, rgba(20, 7, 16, 0.6))",
              borderColor: "var(--card-border, rgba(245, 158, 11, 0.15))",
            }}
          >
            {/* Day Badge & Category */}
            <div className="flex items-center justify-between text-xs font-devanagari">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 font-semibold">
                {lang === "mr" ? item.dayMr : item.dayEn}
              </span>
              <span className="text-zinc-400 font-light">
                {lang === "mr" ? item.timeMr : item.timeEn}
              </span>
            </div>

            {/* Event Title */}
            <h4 className="text-base font-bold text-zinc-100 font-devanagari leading-snug">
              {lang === "mr" ? item.titleMr : item.titleEn}
            </h4>

            {/* Event Description */}
            <p className="text-xs text-zinc-400 leading-relaxed font-devanagari font-light">
              {lang === "mr" ? item.descriptionMr : item.descriptionEn}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
