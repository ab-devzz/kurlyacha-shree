"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import ParticleCanvas from "./components/ParticleCanvas";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check saved preference or system preference
    const savedTheme = localStorage.getItem("kurlyacha-theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      setTheme("light");
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add("light");
    } else {
      setTheme("dark");
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("kurlyacha-theme", nextTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(nextTheme);
  };

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/kurlyacha_shree_official",
      className: "social-btn-insta",
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/Kurlyachashree70",
      className: "social-btn-fb",
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@kurlyacha_shree",
      className: "social-btn-yt",
      icon: (
        <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  return (
    <main className="bg-mesh min-h-screen min-h-[100dvh] flex flex-col items-center justify-between px-3 sm:px-4 py-3 sm:py-4 md:py-6 relative overflow-x-hidden select-none box-border">
      {/* Interactive Floating Particles Background Canvas */}
      {mounted && <ParticleCanvas theme={theme} />}

      {/* Decorative ambient background radial lights */}
      <div className="absolute w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] rounded-full bg-rose-600/15 blur-[80px] sm:blur-[100px] pointer-events-none" />
      <div className="absolute w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] md:w-[320px] md:h-[320px] rounded-full bg-amber-500/10 blur-[60px] sm:blur-[80px] pointer-events-none" />

      {/* Header with 100% Mathematically Centered Sacred Shloka & Right-Aligned Theme Toggle */}
      <header className="w-full max-w-4xl relative flex items-center justify-center z-20 px-2 sm:px-4 py-0.5 flex-shrink-0">
        {/* Center-Aligned Sacred Shloka Badge with High-Contrast Devanagari Serif Font */}
        <div className="shloka-badge inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-0.5 sm:px-4.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-rozha tracking-wider">
          <span className="text-[9px] text-amber-500">✦</span>
          <span>॥ श्री गणेशाय नमः ॥</span>
          <span className="text-[9px] text-amber-500">✦</span>
        </div>

        {/* Absolute Right-Aligned Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="theme-toggle-btn absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full flex items-center gap-1.5 text-[11px] sm:text-xs font-medium cursor-pointer active:scale-95"
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === "dark" ? (
            <>
              {/* Sun Icon */}
              <svg className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
              </svg>
              <span className="text-amber-200 text-[10.5px] hidden xs:inline">Light Mode</span>
            </>
          ) : (
            <>
              {/* Moon Icon */}
              <svg className="w-3.5 h-3.5 text-rose-800" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z" clipRule="evenodd" />
              </svg>
              <span className="text-rose-900 text-[10.5px] hidden xs:inline">Dark Mode</span>
            </>
          )}
        </button>
      </header>

      {/* Main Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-lg w-full my-auto py-1">
        {/* Enhanced Calligraphy Logo */}
        <div className="animate-float mb-2 sm:mb-3 relative flex items-center justify-center">
          <Image
            src="/logo.png"
            alt="कुर्ल्याचा श्री - Kurlyacha Shree Logo"
            width={340}
            height={410}
            className="h-auto max-h-[35vh] xs:max-h-[38vh] sm:max-h-[42vh] md:max-h-[45vh] w-auto max-w-[85vw] sm:max-w-[380px] md:max-w-[420px] object-contain logo-glow"
            priority
          />
        </div>

        {/* Mandal Name & Typography */}
        <div className="space-y-2 sm:space-y-2.5 w-full">
          {/* Mandal Name & Compact Address Header */}
          <div className="flex flex-col items-center gap-1.5 w-full px-1">
            <div className="flex items-center justify-center gap-2 sm:gap-3 w-full">
              <span className="h-[1.5px] w-6 sm:w-10 md:w-14 mandal-line-left flex-shrink-0 rounded-full" />
              <h2 className="text-[12px] xs:text-sm sm:text-base font-medium tracking-wide leading-snug font-devanagari whitespace-nowrap" style={{ color: "var(--mandal-color)" }}>
                श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ
              </h2>
              <span className="h-[1.5px] w-6 sm:w-10 md:w-14 mandal-line-right flex-shrink-0 rounded-full" />
            </div>

            {/* Compact Address Badge */}
            <div 
              className="inline-flex items-center justify-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full text-[10.5px] sm:text-xs tracking-normal backdrop-blur-sm shadow-sm max-w-full sm:max-w-md mx-auto leading-normal"
              style={{ 
                backgroundColor: "var(--pill-bg)", 
                borderColor: "var(--pill-border)", 
                borderWidth: "1px",
                color: "var(--text-secondary)" 
              }}
            >
              <svg
                className="w-3 h-3 text-amber-500 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-center font-normal">
                जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ७०
              </span>
            </div>
          </div>

          {/* Shimmering Coming Soon Title */}
          <h1 className="text-3xl xs:text-4xl sm:text-5xl font-extrabold tracking-wider shimmer-text uppercase pt-0.5 sm:pt-1 leading-none">
            Coming Soon
          </h1>

          <p 
            className="text-[11.5px] xs:text-xs sm:text-sm md:text-[15px] font-light tracking-wide mx-auto leading-relaxed px-2 whitespace-nowrap"
            style={{ color: "var(--text-secondary)" }}
          >
            कुर्ल्याचा श्री अधिकृत संकेतस्थळ लवकरच आपल्या सेवेत.
          </p>
        </div>

        {/* Social & Community Links */}
        <div className="mt-3.5 sm:mt-5 flex items-center justify-center gap-3 sm:gap-3.5">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className={`social-btn ${social.className} w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all`}
              style={{ color: theme === "light" ? "#1c050f" : "#f4f4f5" }}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Footer & Creator Credit - Always Visible in Viewport Without Scrolling */}
      <footer 
        className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-[10.5px] sm:text-xs tracking-wide font-light pt-1 sm:pt-2 pb-0.5 text-center flex-shrink-0"
        style={{ color: "var(--footer-color)" }}
      >
        <span>© {new Date().getFullYear()} कुर्ल्याचा श्री. All rights reserved.</span>
        <span className="hidden sm:inline opacity-40">•</span>
        <a
          href="https://github.com/ab-devzz"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:opacity-100 transition-opacity duration-200"
          style={{ color: "var(--creator-link)" }}
        >
          <span>Created by</span>
          <span className="font-medium underline underline-offset-4">
            Abhishek Salvi
          </span>
          <span className="opacity-75">(@ab-devzz)</span>
        </a>
      </footer>
    </main>
  );
}
