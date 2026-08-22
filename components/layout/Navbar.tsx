"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/data/translations";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  lang: "mr" | "en";
  toggleLang: () => void;
}

export default function Navbar({ theme, toggleTheme, lang, toggleLang }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl border-b transition-colors duration-300 shadow-lg"
      style={{
        backgroundColor: theme === "dark" ? "rgba(18, 5, 14, 0.85)" : "rgba(252, 246, 240, 0.90)",
        borderColor: theme === "dark" ? "rgba(245, 158, 11, 0.15)" : "rgba(225, 29, 72, 0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Left: Brand Logo & Title */}
        <Link href="/home" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none">
          <div className="relative w-10 h-12 sm:w-12 sm:h-14 flex items-center justify-center transition-transform group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="कुर्ल्याचा श्री - Kurlyacha Shree Logo"
              width={60}
              height={70}
              className="object-contain logo-glow max-h-full w-auto"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-rozha text-base sm:text-xl lg:text-22px font-bold tracking-wide leading-tight text-amber-500 group-hover:text-amber-400 transition-colors">
              ॥ कुर्ल्याचा श्री ॥
            </span>
            <span className="text-[10px] sm:text-xs font-devanagari opacity-85 tracking-tight font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {lang === "mr" ? "श्री गणेश क्रीडा मंडळ • कुर्ला (प.)" : "Shree Ganesh Krida Mandal • Kurla (W)"}
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.slice(0, 6).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
                  isActive
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm"
                    : "hover:bg-amber-500/10 hover:text-amber-300"
                }`}
                style={{
                  color: isActive ? undefined : "var(--text-primary)",
                }}
              >
                <span>{lang === "mr" ? item.labelMr : item.labelEn}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Switcher, Theme Toggle & Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Language Switcher Button */}
          <button
            onClick={toggleLang}
            className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border shadow-sm active:scale-95 flex items-center gap-1 cursor-pointer"
            style={{
              backgroundColor: "var(--pill-bg)",
              borderColor: "var(--pill-border)",
              color: "var(--text-primary)",
            }}
            title={lang === "mr" ? "Switch to English" : "मराठीमध्ये पहा"}
            aria-label="Switch Language"
          >
            <span className="text-amber-500 font-bold">🌐</span>
            <span>{lang === "mr" ? "ENG" : "मराठी"}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-1.5 sm:px-3 sm:py-1.5 rounded-full text-xs font-medium transition-all border shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: "var(--pill-bg)",
              borderColor: "var(--pill-border)",
              color: "var(--text-primary)",
            }}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <>
                <svg className="w-4 h-4 text-amber-300 animate-spin-slow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
                </svg>
                <span className="hidden md:inline text-[11px] text-amber-200">Light</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 text-rose-700" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z" clipRule="evenodd" />
                </svg>
                <span className="hidden md:inline text-[11px] text-rose-900">Dark</span>
              </>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border flex items-center justify-center transition-colors cursor-pointer"
            style={{
              backgroundColor: "var(--pill-bg)",
              borderColor: "var(--pill-border)",
              color: "var(--text-primary)",
            }}
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-5 space-y-1.5 border-t border-amber-500/20 backdrop-blur-2xl animate-fade-in"
          style={{
            backgroundColor: theme === "dark" ? "rgba(18, 5, 14, 0.96)" : "rgba(252, 246, 240, 0.98)",
          }}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-amber-500/20 text-amber-400 font-bold border border-amber-500/40"
                    : "hover:bg-amber-500/10 text-zinc-300"
                }`}
              >
                {lang === "mr" ? item.labelMr : item.labelEn}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
