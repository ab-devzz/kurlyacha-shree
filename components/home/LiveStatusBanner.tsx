"use client";

import Link from "next/link";
import { mandalInfo } from "@/data/mandalInfo";

interface LiveStatusBannerProps {
  lang: "mr" | "en";
}

export default function LiveStatusBanner({ lang }: LiveStatusBannerProps) {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 my-4 sm:my-6">
      <div className="relative overflow-hidden rounded-2xl border p-4 sm:p-5 backdrop-blur-xl shadow-xl transition-all"
        style={{
          background: "linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(244, 63, 94, 0.08) 50%, rgba(18, 5, 14, 0.6) 100%)",
          borderColor: "rgba(245, 158, 11, 0.3)",
        }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Ticker & Live Badge */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="px-3 py-1 rounded-full bg-rose-600/20 border border-rose-500/40 text-rose-400 text-xs font-bold flex items-center gap-2 flex-shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              <span>{lang === "mr" ? "थेट अपडेट" : "LIVE STATUS"}</span>
            </div>

            <p className="text-xs sm:text-sm font-medium font-devanagari text-zinc-200 truncate">
              {lang === "mr" ? mandalInfo.liveStatus.statusTextMr : mandalInfo.liveStatus.statusTextEn}
            </p>
          </div>

          {/* Right: Aarti Timings & Link */}
          <div className="flex items-center gap-4 text-xs font-devanagari w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-amber-500/15">
            <div className="flex items-center gap-2 text-amber-300">
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                {lang === "mr" ? `संध्याकाळची आरती: ${mandalInfo.aartiTimings.evening}` : `Evening Aarti: 8:00 PM`}
              </span>
            </div>

            <Link
              href="/live-darshan"
              className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 hover:text-amber-200 border border-amber-500/40 font-semibold transition-colors flex-shrink-0"
            >
              {lang === "mr" ? "दर्शन घ्या ➔" : "Watch ➔"}
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
