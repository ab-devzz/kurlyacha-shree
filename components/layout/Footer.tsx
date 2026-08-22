"use client";

import Link from "next/link";
import Image from "next/image";
import { mandalInfo } from "@/data/mandalInfo";
import { navItems } from "@/data/translations";

interface FooterProps {
  lang: "mr" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t relative z-10 transition-colors duration-300 overflow-hidden"
      style={{
        backgroundColor: "var(--footer-bg, rgba(12, 3, 9, 0.95))",
        borderColor: "rgba(245, 158, 11, 0.2)",
      }}
    >
      {/* Decorative ambient top glow line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Column 1: Mandal Branding & Short Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="कुर्ल्याचा श्री Logo"
                width={50}
                height={60}
                className="h-12 w-auto object-contain logo-glow"
              />
              <div>
                <h3 className="font-rozha text-xl sm:text-2xl font-bold text-amber-500 tracking-wide">
                  ॥ कुर्ल्याचा श्री ॥
                </h3>
                <p className="text-xs font-devanagari text-zinc-400">
                  {lang === "mr" ? mandalInfo.nameMr : mandalInfo.nameEn}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 font-light font-devanagari leading-relaxed max-w-lg">
              {lang === "mr"
                ? "जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (पश्चिम), मुंबई - ४०००७०. भक्ती, सामाजिक बांधिलकी आणि संस्कृती जपणारा कुर्ल्याचा मानबिंदू."
                : "Janakalyan Co-op Housing Society, Match Factory Lane, Kurla (W), Mumbai - 400070. Preserving devotion, community service, and cultural legacy."}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={mandalInfo.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-rose-600/20 hover:bg-rose-600/40 border border-rose-500/40 text-rose-400 flex items-center justify-center transition-transform hover:scale-110"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={mandalInfo.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/40 text-blue-400 flex items-center justify-center transition-transform hover:scale-110"
                aria-label="Facebook"
                title="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={mandalInfo.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-red-600/20 hover:bg-red-600/40 border border-red-500/40 text-red-400 flex items-center justify-center transition-transform hover:scale-110"
                aria-label="YouTube"
                title="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-amber-400 tracking-wider uppercase font-devanagari">
              {lang === "mr" ? "महत्त्वाच्या लिंक्स" : "Quick Links"}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-300">
              {navItems.slice(0, 5).map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                    <span className="text-amber-500 text-[10px]">✦</span>
                    <span>{lang === "mr" ? item.labelMr : item.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Devotional Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-amber-400 tracking-wider uppercase font-devanagari">
              {lang === "mr" ? "भक्ती सेवा" : "Devotional Services"}
            </h4>
            <ul className="space-y-2 text-xs text-zinc-300">
              {navItems.slice(5, 10).map((item) => (
                <li key={item.key}>
                  <Link href={item.href} className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                    <span className="text-amber-500 text-[10px]">✦</span>
                    <span>{lang === "mr" ? item.labelMr : item.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Creator Credit */}
        <div className="mt-10 pt-6 border-t border-amber-500/15 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-3 text-center sm:text-left">
          <div>
            © {currentYear} {mandalInfo.nameMr}. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Created with ❤️ by</span>
            <a
              href="https://github.com/ab-devzz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline font-medium"
            >
              Abhishek Salvi
            </a>
            <span className="text-zinc-500">(@ab-devzz)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
