import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-mesh min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Decorative ambient background radial lights */}
      <div className="absolute w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full bg-rose-600/15 blur-[100px] pointer-events-none" />
      <div className="absolute w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] rounded-full bg-amber-500/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full">
        {/* Enhanced Calligraphy Logo */}
        <div className="animate-float mb-6 relative">
          <div className="relative flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="कुर्ल्याचा श्री - Kurlyacha Shree Logo"
              width={340}
              height={410}
              className="w-52 sm:w-64 md:w-72 h-auto object-contain logo-glow"
              priority
            />
          </div>
        </div>

        {/* Coming Soon Typography */}
        <div className="space-y-3 mt-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-950/50 border border-rose-500/30 text-rose-200 text-xs sm:text-sm font-medium tracking-widest uppercase shadow-sm">
            <span>आगमन सोहळा लवकरच</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wider shimmer-text uppercase">
            Coming Soon
          </h1>

          <p className="text-sm sm:text-base text-rose-200/70 font-light tracking-wide max-w-sm mx-auto leading-relaxed">
            कुर्ल्याचा श्री अधिकृत संकेतस्थळ लवकरच आपल्या सेवेत.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-xs text-rose-200/40 tracking-wider font-light">
        © {new Date().getFullYear()} कुर्ल्याचा श्री. All rights reserved.
      </footer>
    </main>
  );
}
