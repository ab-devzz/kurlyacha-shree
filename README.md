# ॥ कुर्ल्याचा श्री ॥ — Official Web Portal 🌺✨

> **Official Web Application for Kurlyacha Shree (कुर्ल्याचा श्री)**  
> *श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ • जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००७०*

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## 🌟 Overview

This is the official digital web portal for **Kurlyacha Shree (कुर्ल्याचा श्री)**, created to deliver an immersive, atmospheric, and feature-rich digital experience for Ganeshotsav devotees worldwide. It combines high-performance web engineering with rich devotional aesthetics, live streaming capabilities, interactive digital puja, online donations, and a comprehensive Aarti & event archive.

---

## 🧭 Architecture & Module Blueprint

```mermaid
graph TD
    A[॥ कुर्ल्याचा श्री ॥ Web Portal] --> B[1. मुख्य पृष्ठ - Home]
    A --> C[2. इतिहास व परंपरा - About Mandal]
    A --> D[3. थेट दर्शन - Live & Virtual Darshan]
    A --> E[4. उत्सव दिनदर्शिका - Events & Schedule]
    A --> F[5. छायाचित्रे - Gallery & Media Hub]
    A --> G[6. पूजा व देणगी - E-Services & Donations]
    A --> H[7. आरती व स्तोत्रे - Devotional Hub]
    A --> I[8. सामाजिक उपक्रम - Social Welfare]
    A --> J[9. कसे पोहोचावे - Visitor Guide & Queue]
    A --> K[10. संपर्क व स्वयंसेवक - Contact & Volunteer]
```

---

## 📂 Project & Folder Structure

```bash
kurlyacha-shree/
├── app/                          # 🌐 Next.js App Router Pages & Routes
│   ├── layout.tsx                # Global Root Layout (SEO, Fonts, Theme, Header, Footer)
│   ├── globals.css               # Global CSS Tokens, Glowing Mesh & Animations
│   ├── page.tsx                  # Home Page (मुख्य पृष्ठ)
│   │
│   ├── history/                  # 📜 इतिहास व परंपरा (About Mandal Page)
│   │   └── page.tsx
│   ├── live-darshan/             # 🎥 थेट दर्शन आणि डिजिटल पूजा (Live Darshan Page)
│   │   └── page.tsx
│   ├── schedule/                 # 📅 उत्सव दिनदर्शिका व विसर्जन मार्ग (Schedule Page)
│   │   └── page.tsx
│   ├── gallery/                  # 📸 छायाचित्रे व वॉलपेपर (Gallery Page)
│   │   └── page.tsx
│   ├── pooja-donation/           # 🪔 पूजा नोंदणी व देणगी (Pooja & Donation Page)
│   │   └── page.tsx
│   ├── aarti-hub/                # 🎵 आरती संग्रह व स्तोत्रे (Aarti Library Page)
│   │   └── page.tsx
│   ├── social-initiatives/       # 🤝 सामाजिक उपक्रम (Social Welfare Page)
│   │   └── page.tsx
│   ├── visitor-guide/            # 📍 कसे पोहोचावे व दर्शन रांग (Visitor Info Page)
│   │   └── page.tsx
│   └── contact/                  # 📞 संपर्क व स्वयंसेवक (Contact & Volunteer Page)
│       └── page.tsx
│
├── components/                   # 🧱 Modular Reusable React Components
│   ├── layout/                   # Navigation & Structure (Navbar, Footer, MobileNav, LangToggle)
│   ├── home/                     # Home Page Specific Components
│   ├── live/                     # Live Darshan, Virtual Puja Stage & Wishes Wall
│   ├── aarti/                    # Audio Player, Lyrics Viewer & Cards
│   ├── gallery/                  # Year Timeline Filter, Media Grid & Lightbox
│   ├── pooja-donation/           # Pooja Slot Form, Donation Form & Tax Receipt Generator
│   ├── generator/                # Personalized WhatsApp Invitation Card Maker
│   └── ui/                       # UI Elements (Particle Canvas, GlassCard, Modal, Badges, Buttons)
│
├── data/                         # 📁 ALL STATIC DATA & CONTENT (Separated from UI)
│   ├── mandalInfo.ts             # Office address, contact details, social links, committee list
│   ├── aartis.ts                 # Full Marathi lyrics, audio file paths, meanings of all Aartis
│   ├── schedule.ts               # Day 1 to Day 10 event timetable, muhurats, Visarjan routes
│   ├── galleryData.ts            # Image metadata, year tags, category labels, wallpaper URLs
│   ├── poojaServices.ts          # Available poojas, slots, offerings, and donation causes
│   ├── socialDrives.ts           # Blood donation stats, health camp details, eco-initiatives
│   └── translations.ts           # Marathi (मराठी) & English dictionary for bilingual switching
│
├── lib/                          # 🛠️ Utility Functions & Helpers
│   ├── utils.ts                  # Class merging & date formatters
│   ├── canvasHelpers.ts          # Flower shower physics & particle engine
│   └── generateTokenPass.ts      # Canvas/PDF generator for Pooja tokens & donation receipts
│
├── types/                        # 🏷️ TypeScript Interface Definitions
│   ├── aarti.ts                  # Type schema for Aarti items & lyrics
│   ├── event.ts                  # Type schema for schedule items & routes
│   ├── gallery.ts                # Type schema for gallery photos & wallpapers
│   └── donation.ts               # Type schema for donations & pooja bookings
│
└── public/                       # 🎨 Static Public Assets
    ├── audio/                    # Aarti tracks, temple bell sound (.mp3)
    ├── images/                   # Idol photos, historical photos, committee photos
    ├── logo.png                  # High-definition calligraphy logo
    └── wallpapers/               # Downloadable mobile & desktop HD wallpapers
```

---

## ✨ Features & Modules Overview

### 1. 🏠 Home Page (मुख्य पृष्ठ)
- Divine hero section with golden ambient lighting and interactive floating particles.
- Real-time Darshan and Aarti status banner.
- Quick action shortcuts (Live Stream, Pooja Booking, Donation, Digital Patrika).
- Today's schedule & daily photo snippet.

### 2. 🎥 Live Darshan & Virtual Puja (थेट दर्शन)
- 24/7 low-latency live video streaming.
- **Interactive Puja Stage**: Tap to ring temple bell (घंटा नाद), light diya (दीप प्रज्वलन), shower marigold/hibiscus flowers (पुष्पांजली), and offer modaks.
- Live prayer & wish submission board (*"गणपती बाप्पा मोरया"* feed).

### 3. 🎵 Aarti & Devotional Hub (आरती संग्रह व स्तोत्रे)
- Complete Marathi devotional library (*Sukhkarta Dukhharta*, *Shendur Lal Chadhayo*, *Durge Durgat Bhari*, *Ganapati Atharvashirsha*, etc.).
- Audio playback with auto-scrolling Devanagari lyrics and English transliteration toggle.

### 4. 🪔 E-Pooja & Online Donations (पूजा नोंदणी व देणगी)
- Online Satyanarayan Puja & Abhishek booking with instant digital token QR pass.
- UPI / Dynamic QR code donation portal with automated 80G tax exemption receipt PDF download.

### 5. 📅 Schedule & Visarjan Route (उत्सव दिनदर्शिका)
- 10-day day-wise festival timetable.
- Aagman Sohala & Visarjan Mirwanuk route map with live location tracking on immersion day.

### 6. 📸 Media Archives & Downloads (छायाचित्रे व डाउनलोड)
- Historical idol showcase (2020 to 2026).
- High-res 4K Mobile & Desktop Wallpapers & Dhol-Tasha caller tune downloads.

### 7. 📱 WhatsApp Invitation Maker
- Interactive tool allowing devotees to enter their family name and generate custom WhatsApp invitation graphics cards.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) 16 (App Router) |
| **Library** | [React](https://react.dev/) 19 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) 5 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) v4 & Custom CSS |
| **Typography** | Google Fonts — *Rozha One* (Serif Calligraphy), *Poppins*, *Noto Sans Devanagari* |

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/ab-devzz/kurlyacha-shree.git
cd kurlyacha-shree

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
http://localhost:3000
```

---

## 🔗 Official Social Channels

- 📷 **Instagram**: [@kurlyacha_shree_official](https://www.instagram.com/kurlyacha_shree_official)
- 📘 **Facebook**: [Kurlyachashree70](https://www.facebook.com/Kurlyachashree70)
- 🎥 **YouTube**: [@kurlyacha_shree](https://www.youtube.com/@kurlyacha_shree)

---

## 👨‍💻 Created By

Designed and developed with ❤️ by **[Abhishek Salvi](https://github.com/ab-devzz)** (`@ab-devzz`).

---

© 2026 **श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)**. All rights reserved.
