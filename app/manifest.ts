import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "कुर्ल्याचा श्री - श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ",
    short_name: "कुर्ल्याचा श्री",
    description: "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ, कुर्ला (प.), मुंबई - ४०००७०. कुर्ल्याचा श्री अधिकृत संकेतस्थळ.",
    start_url: "/",
    display: "standalone",
    background_color: "#090206",
    theme_color: "#090206",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
