"use client";

import Image from "next/image";
import Link from "next/link";
import { mandalInfo } from "@/data/mandalInfo";

interface HeroSectionProps {
  lang: "mr" | "en";
}

export default function HeroSection({ lang }: HeroSectionProps) {
  return (
    <section className="relative w-full pt-6 pb-12 sm:py-16 md:py-20 flex flex-col items-center justify-center text-center overflow-hidden">
      
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] md:w-[650px] md:h-[650px] rounded-full bg-gradient-to-tr from-amber-600/20 via-rose-600/15 to-transparent blur-[90px] sm:blur-[130px] pointer-events-none -z-10" />

      {/* Sacred Shloka Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs font-rozha tracking-wider border shadow-md animate-fade-in backdrop-blur-md mb-4 sm:mb-6"
        style={{
          backgroundColor: "var(--pill-bg)",
          borderColor: "var(--pill-border)",
          color: "var(--text-primary)",
        }}
      >
        <span className="text-amber-500 text-xs">✦</span>
        <span>॥ श्री गणेशाय नमः ॥</span>
        <span className="text-amber-500 text-xs">✦</span>
      </div>

      {/* Calligraphy Emblem Logo with Floating Animation */}
      <div className="relative mb-6 sm:mb-8 animate-float flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-2xl pointer-events-none scale-90" />
        <Image
          src="/logo.png"
          alt="कुर्ल्याचा श्री - Kurlyacha Shree Logo"
          width={360}
          height={420}
          className="h-auto max-h-[30vh] sm:max-h-[36vh] md:max-h-[42vh] w-auto max-w-[85vw] sm:max-w-[380px] md:max-w-[420px] object-contain logo-glow relative z-10"
          priority
        />
      </div>

      {/* Main Title & Mandal Metadata */}
      <div className="max-w-3xl px-4 space-y-3 sm:space-y-4">
        
        {/* Shimmering Title */}
        <h1 className="font-rozha text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-wider leading-tight shimmer-text">
          ॥ कुर्ल्याचा श्री ॥
        </h1>

        {/* Mandal Sub-Header with Decorative Accent Lines */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 max-w-xl mx-auto">
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-amber-500 rounded-full" />
          <h2 className="text-xs xs:text-sm sm:text-base font-semibold tracking-wide font-devanagari leading-snug"
            style={{ color: "var(--mandal-color)" }}
          >
            {lang === "mr" ? mandalInfo.nameMr : mandalInfo.nameEn}
          </h2>
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-amber-500 rounded-full" />
        </div>

        {/* Address Pill */}
        <div className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-normal backdrop-blur-sm border shadow-sm max-w-full sm:max-w-lg mx-auto"
          style={{
            backgroundColor: "var(--pill-bg)",
            borderColor: "var(--pill-border)",
            color: "var(--text-secondary)",
          }}
        >
          <svg className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">
            {lang === "mr" ? mandalInfo.addressMr : mandalInfo.addressEn}
          </span>
        </div>
      </div>

      {/* Action Buttons Callout */}
      <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-4 max-w-lg w-full">
        
        {/* Primary CTA: Live Darshan */}
        <Link
          href="/live-darshan"
          className="w-full xs:w-auto px-6 py-3 rounded-full text-sm font-semibold tracking-wide text-zinc-950 bg-gradient-to-r from-amber-400 via-amber-500 to-rose-500 hover:from-amber-300 hover:to-rose-400 shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-900 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-950"></span>
          </span>
          <span>{lang === "mr" ? "थेट दर्शन घ्या (Live Stream)" : "Watch Live Stream"}</span>
        </Link>

        {/* Secondary CTA: Book Pooja */}
        <Link
          href="/pooja-donation"
          className="w-full xs:w-auto px-5 py-3 rounded-full text-sm font-medium border shadow-md transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-1.5"
          style={{
            backgroundColor: "var(--pill-bg)",
            borderColor: "var(--pill-border)",
            color: "var(--text-primary)",
          }}
        >
          <span>🌺</span>
          <span>{lang === "mr" ? "पूजा व प्रसाद नोंदणी" : "Book Pooja & Prasad"}</span>
        </Link>
      </div>

    </section>
  );
}
