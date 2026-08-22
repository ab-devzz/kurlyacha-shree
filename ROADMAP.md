# ॥ कुर्ल्याचा श्री ॥ — Website Blueprint & Development Roadmap 🌺✨

> **श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)**  
> *जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००थ०*

---

## 🧭 Architecture & Navigation Blueprint

```mermaid
graph TD
    A[॥ कुर्ल्याचा श्री ॥ Web Portal] --> B[1. मुख्य पृष्ठ - Home /home]
    A --> C[2. इतिहास व परंपरा - About Mandal /history]
    A --> D[3. थेट दर्शन - Live & Virtual Darshan /live-darshan]
    A --> E[4. उत्सव दिनदर्शिका - Events & Schedule /schedule]
    A --> F[5. छायाचित्रे - Gallery & Media Hub /gallery]
    A --> G[6. पूजा व देणगी - E-Services & Donations /pooja-donation]
    A --> H[7. आरती व स्तोत्रे - Devotional Hub /aarti-hub]
    A --> I[8. सामाजिक उपक्रम - Social Welfare /social-initiatives]
    A --> J[9. कसे पोहोचावे - Visitor Guide & Queue /visitor-guide]
    A --> K[10. संपर्क व स्वयंसेवक - Contact & Volunteer /contact]
```

---

## 📌 Current Homepage Status (`/home`)
- ✅ **Header Navigation Bar (`Navbar.tsx`)**: Calligraphy Emblem Logo, Navigation Links, Theme Toggle (Dark/Light), Bilingual Switcher (मराठी/ENG), Mobile Drawer Menu.
- ✅ **Footer (`Footer.tsx`)**: Mandal Info, Landmark Address, Social Links (Instagram, Facebook, YouTube), Quick Navigation Links, Copyright & Creator Credit.
- ✅ **Mobile Bottom Navigation (`MobileNav.tsx`)**: Fixed 1-tap tab bar for mobile users.
- ✅ **Background Engine (`ParticleCanvas.tsx`)**: Interactive gold/rose floating particles canvas.

---

## 🎯 Future Planned Sections for Homepage (`/home`)

The homepage will be assembled step-by-step using modular components from `components/home/`:

### 🔹 Section 1: Hero Showcase & Sacred Calligraphy Emblem
- **Component**: `components/home/HeroSection.tsx`
- **Features**: High-definition logo (`/logo.png`) with floating golden aura, sacred shloka badge (*"॥ श्री गणेशाय नमः ॥"*), shimmering title, compact address pill, and primary CTA buttons (*"थेट दर्शन घ्या"*, *"पूजा व देणगी"*).

### 🔹 Section 2: Real-time Live Status & Aarti Ticker Banner
- **Component**: `components/home/LiveStatusBanner.tsx`
- **Features**: Animated live status indicator (*"थेट दर्शन सुरू आहे"*), next Maha Aarti timetable display (سकाळी ८:०० व रात्री ८:००), and quick stream launcher.

### 🔹 Section 3: Devotional Quick Services Grid
- **Component**: `components/home/QuickActionsGrid.tsx`
- **Features**: 4 glassmorphic feature cards with hover animations:
  1. 🎥 **थेट दर्शन व डिजिटल पूजा** (24/7 Live Stream & Virtual Puja)
  2. 🌺 **ऑनलाइन पूजा नोंदणी** (Abhishek & Satyanarayan Puja Token Pass)
  3. 🙏 **ऑनलाइन देणगी (80G)** (Tax exemption donation portal & instant PDF receipt)
  4. 🎵 **आरती व स्तोत्र संग्रह** (Sukhkarta Dukhharta & Atharvashirsha audio + lyrics)

### 🔹 Section 4: Mandal History & 50+ Years Legacy Snapshot
- **Component**: `components/home/LegacySnapshot.tsx`
- **Features**: Golden jubilee milestone stats, eco-friendly Ganeshotsav mission overview, and link to full history page.

### 🔹 Section 5: Festival Timetable & Event Highlights
- **Component**: `components/home/HighlightsSection.tsx`
- **Features**: Day-wise event cards (Aagman Sohala, Daily Maha Aarti, Satyanarayan Puja, Blood Donation Camp, Visarjan Procession).

### 🔹 Section 6: Daily Photo Darshan & Media Gallery Showcase
- **Component**: `components/home/PhotoGalleryShowcase.tsx`
- **Features**: Today's official Darshan photo of Kurlyacha Shree, past years' Mukhota gallery preview, and mobile wallpaper download cards.

### 🔹 Section 7: Devotee Wish Wall & Live Greetings Ticker
- **Component**: `components/home/DevoteeWishesTicker.tsx`
- **Features**: Scrolling marquee of devotee prayers and greetings (*"गणपती बाप्पा मोरया"*, *"कुर्ल्याचा राजा की जय"*).

### 🔹 Section 8: Interactive WhatsApp Invitation Card Maker
- **Component**: `components/home/WhatsAppInviteMaker.tsx`
- **Features**: Allows devotees to type their family name to generate a custom graphic invitation card with Bappa's photo for sharing on WhatsApp status.

### 🔹 Section 9: Social Welfare Impact Counter
- **Component**: `components/home/SocialImpactStats.tsx`
- **Features**: Live metrics counter for blood donation units collected, free medical checkups conducted, and tree plantation drives.

### 🔹 Section 10: Visitor Queue Estimator & Interactive Map
- **Component**: `components/home/VisitorQueueTracker.tsx`
- **Features**: Real-time queue time estimator for *Charan Sparsh* vs *Mukh Darshan*, proximity guide from Kurla station, and emergency contacts.

---

## 📂 Project & Folder Structure

```bash
kurlyacha-shree/
├── app/                          # 🌐 Next.js App Router Pages
│   ├── layout.tsx                # Global Root Layout
│   ├── globals.css               # Global CSS Tokens & Animations
│   ├── page.tsx                  # Coming Soon Landing Page (Route "/")
│   ├── home/                     # Full Homepage (Route "/home")
│   ├── history/                  # About Mandal Page (Route "/history")
│   ├── live-darshan/             # Live & Virtual Puja Page (Route "/live-darshan")
│   ├── schedule/                 # Events & Visarjan Route Page (Route "/schedule")
│   ├── gallery/                  # Photo & Media Gallery Page (Route "/gallery")
│   ├── pooja-donation/           # E-Services Page (Route "/pooja-donation")
│   ├── aarti-hub/                # Aarti Library Page (Route "/aarti-hub")
│   ├── social-initiatives/       # Social Welfare Page (Route "/social-initiatives")
│   ├── visitor-guide/            # Location & Queue Page (Route "/visitor-guide")
│   └── contact/                  # Contact & Volunteer Page (Route "/contact")
│
├── components/                   # 🧱 Modular Reusable UI Components
│   ├── layout/                   # Navbar, Footer, MobileNav, LanguageToggle
│   ├── home/                     # HeroSection, LiveStatusBanner, QuickActionsGrid, etc.
│   ├── live/                     # LivePlayer, VirtualPujaStage, DevoteeWishesWall
│   ├── aarti/                    # AudioPlayer, LyricsViewer, AartiCard
│   ├── gallery/                  # YearFilter, MediaGrid, DownloadSection
│   ├── pooja-donation/           # PoojaBookingForm, DonationForm, ReceiptModal
│   └── ui/                       # ParticleCanvas, GlassCard, Modal, Badge, Button
│
├── data/                         # 📁 ALL STATIC DATA & CONTENT
│   ├── mandalInfo.ts             # Address, contact details, social links, committee list
│   ├── aartis.ts                 # Full Marathi lyrics, audio file paths, meanings
│   ├── schedule.ts               # Day 1 to Day 10 timetable, muhurats, Visarjan routes
│   ├── galleryData.ts            # Image metadata, year tags, category labels
│   ├── poojaServices.ts          # Available poojas, slots, donation causes
│   ├── socialDrives.ts           # Blood donation stats, health camp details
│   └── translations.ts           # Marathi (मराठी) & English bilingual dictionary
│
├── lib/                          # 🛠️ Utility Helpers
│   ├── utils.ts                  # Class merging & date formatters
│   └── generateTokenPass.ts      # Canvas/PDF generator for tokens & receipts
│
└── types/                        # 🏷️ TypeScript Interface Definitions
    ├── aarti.ts
    ├── event.ts
    ├── gallery.ts
    └── donation.ts
```

---

© 2026 **श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)**. All rights reserved.  
*Created with ❤️ by Abhishek Salvi (`@ab-devzz`)*
