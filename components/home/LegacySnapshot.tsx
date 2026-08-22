"use client";

import Link from "next/link";
import { mandalInfo } from "@/data/mandalInfo";

interface LegacySnapshotProps {
  lang: "mr" | "en";
}

export default function LegacySnapshot({ lang }: LegacySnapshotProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <div className="relative rounded-3xl border p-6 sm:p-10 backdrop-blur-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(20, 7, 16, 0.85) 0%, rgba(35, 10, 25, 0.75) 100%)",
          borderColor: "rgba(245, 158, 11, 0.25)",
        }}
      >
        {/* Background glow accent */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">
          
          {/* Left: Stats & Year */}
          <div className="space-y-4 text-center md:text-left border-b md:border-b-0 md:border-r border-amber-500/20 pb-6 md:pb-0 md:pr-6">
            <div className="inline-block px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider">
              {lang === "mr" ? "गौरवशाली परंपरा" : "GLORIOUS LEGACY"}
            </div>
            <div className="space-y-1">
              <span className="text-4xl sm:text-5xl font-extrabold font-rozha text-amber-500">
                ५०+ वर्षे
              </span>
              <p className="text-xs text-zinc-400 font-devanagari">
                {lang === "mr" ? "भक्ती, शिस्त व सामाजिक बांधिलकी" : "Years of Devotion & Community Service"}
              </p>
            </div>
          </div>

          {/* Center & Right: Text Content */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h3 className="font-rozha text-xl sm:text-2xl font-bold text-zinc-100 leading-snug">
              {lang === "mr"
                ? "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ, कुर्ला (पश्चिम)"
                : "Shree Ganesh Krida Mandal Sarvajanik Utsav Mandal, Kurla (W)"}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-300 font-light font-devanagari leading-relaxed">
              {lang === "mr"
                ? "मॅच फॅक्टरी लेन, जनकल्याण को. ऑप. हौसिंग सोसायटी परिसरातील रहिवाशांच्या एकत्र येण्याने स्थापन झालेले हे मंडळ आज कुर्ल्याचा मानबिंदू मानले जाते. भव्य देखावे, पर्यावरणपूरक उत्सव आणि सातत्याने आयोजित केले जाणारे सामाजिक व वैद्यकीय उपक्रम ही मंडळाची ओळख आहे."
                : "Established by the residents of Janakalyan Co-op Housing Society, Match Factory Lane, Kurla (West), this Mandal stands as a symbol of unity, eco-friendly celebrations, and dedicated community service."}
            </p>

            <div>
              <Link
                href="/history"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors font-devanagari"
              >
                <span>{lang === "mr" ? "मंडळाचा इतिहास सविस्तर वाचा" : "Read Complete Legacy Story"}</span>
                <span>➔</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
