import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "कुर्ल्याचा श्री | Coming Soon - श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ",
  description: "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ - जनकल्याण को. ऑपरेटिव्ह हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००७०. कुर्ल्याचा श्री अधिकृत संकेतस्थळ • Coming Soon.",
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" className={`${poppins.variable} ${rozhaOne.variable} ${notoDevanagari.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/icon.png" type="image/png" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
