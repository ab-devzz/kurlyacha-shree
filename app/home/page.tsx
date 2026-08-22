"use client";

import { useState, useEffect } from "react";
import ParticleCanvas from "@/app/components/ParticleCanvas";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";
import Image from "next/image";

export default function HomePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [lang, setLang] = useState<"mr" | "en">("mr");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Theme Preference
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

    // Language Preference
    const savedLang = localStorage.getItem("kurlyacha-lang") as "mr" | "en" | null;
    if (savedLang) {
      setLang(savedLang);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("kurlyacha-theme", nextTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(nextTheme);
  };

  const toggleLang = () => {
    const nextLang = lang === "mr" ? "en" : "mr";
    setLang(nextLang);
    localStorage.setItem("kurlyacha-lang", nextLang);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between relative overflow-x-hidden select-none bg-mesh">
      {/* Background Interactive Floating Particle Canvas */}
      {mounted && <ParticleCanvas theme={theme} />}

      {/* Header Navigation Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        lang={lang}
        toggleLang={toggleLang}
      />

      {/* Minimal Homepage Main Body (Header & Footer Showcase) */}
      <main className="flex-grow relative z-10 flex flex-col items-center justify-center text-center px-4 py-12 sm:py-20 my-auto">
        <div className="max-w-2xl w-full space-y-6">
          
          {/* Logo */}
          <div className="relative animate-float flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="कुर्ल्याचा श्री - Kurlyacha Shree Logo"
              width={240}
              height={290}
              className="h-auto max-h-[25vh] w-auto object-contain logo-glow"
              priority
            />
          </div>

          {/* Sacred Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs font-rozha tracking-wider border shadow-md backdrop-blur-md"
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

          {/* Title */}
          <h1 className="font-rozha text-3xl sm:text-5xl font-extrabold tracking-wider shimmer-text">
            ॥ कुर्ल्याचा श्री ॥
          </h1>

          <p className="text-xs sm:text-sm text-zinc-300 font-devanagari font-light max-w-lg mx-auto leading-relaxed">
            {lang === "mr"
              ? "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ, कुर्ला (पश्चिम). हे मुख्य पृष्ठ टप्प्याटप्प्याने विकसित केले जात आहे."
              : "Shree Ganesh Krida Mandal Sarvajanik Utsav Mandal, Kurla (West). This homepage is currently under phased development."}
          </p>

        </div>
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Fixed Bottom Navigation Bar for Mobile Devices */}
      <MobileNav lang={lang} />
    </div>
  );
}
