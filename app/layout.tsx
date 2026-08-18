import type { Metadata, Viewport } from "next";
import { Poppins, Rozha_One, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin", "devanagari"],
  variable: "--font-poppins",
});

const rozhaOne = Rozha_One({
  weight: "400",
  subsets: ["latin", "devanagari"],
  variable: "--font-rozha",
});

const notoDevanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "devanagari"],
  variable: "--font-noto-devanagari",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090206" },
    { media: "(prefers-color-scheme: light)", color: "#fcf6f0" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kurlyacha-shree.vercel.app"),
  title: {
    default: "॥ कुर्ल्याचा श्री ॥ | श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ",
    template: "%s | कुर्ल्याचा श्री",
  },
  description:
    "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री) - जनकल्याण को. ऑपरेटिव्ह हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००७०. कुर्ल्याचा श्री अधिकृत संकेतस्थळ • Coming Soon.",
  keywords: [
    "कुर्ल्याचा श्री",
    "कुर्ला चा श्री",
    "Kurlyacha Shree",
    "Kurlyacha Shree Official",
    "श्री गणेश क्रीडा मंडळ",
    "Shree Ganesh Krida Mandal",
    "Kurla West Ganpati",
    "Mumbai Ganeshotsav",
    "Kurla Ganeshotsav",
    "Abhishek Salvi",
    "Kurlyacha Raja",
    "Kurla Ganpati 2025",
    "Kurla Ganpati 2026",
  ],
  authors: [{ name: "Abhishek Salvi", url: "https://github.com/ab-devzz" }],
  creator: "Abhishek Salvi",
  publisher: "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "॥ कुर्ल्याचा श्री ॥ | अधिकृत संकेतस्थळ • Coming Soon",
    description:
      "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ, जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००७०. कुर्ल्याचा श्री अधिकृत संकेतस्थळ लवकरच आपल्या सेवेत.",
    url: "/",
    siteName: "कुर्ल्याचा श्री (Kurlyacha Shree)",
    locale: "mr_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 960,
        alt: "॥ कुर्ल्याचा श्री ॥ अधिकृत बोधचिन्ह",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "॥ कुर्ल्याचा श्री ॥ | अधिकृत संकेतस्थळ • Coming Soon",
    description:
      "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ, कुर्ला (प.), मुंबई - ४०००७०. कुर्ल्याचा श्री अधिकृत संकेतस्थळ लवकरच आपल्या सेवेत.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

// JSON-LD Structured Data Schema for Google Search
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)",
  alternateName: ["Kurlyacha Shree", "कुर्ल्याचा श्री"],
  url: "https://kurlyacha-shree.vercel.app",
  logo: "https://kurlyacha-shree.vercel.app/logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "जनकल्याण को. ऑपरेटिव्ह हौसिंग सोसायटी, मॅच फॅक्टरी लेन",
    addressLocality: "कुर्ला (पश्चिम), मुंबई",
    postalCode: "400070",
    addressRegion: "महाराष्ट्र",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/kurlyacha_shree_official",
    "https://www.facebook.com/Kurlyachashree70",
    "https://www.youtube.com/@kurlyacha_shree",
    "https://github.com/ab-devzz",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" className={`${poppins.variable} ${rozhaOne.variable} ${notoDevanagari.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/icon.png" sizes="512x512" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
