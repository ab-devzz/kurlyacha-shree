# ॥ कुर्ल्याचा श्री ॥ — Website Blueprint & Development Roadmap 🌺✨

> **श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)**  
> *जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००७०*

---

## 🧭 Architecture & Navigation Blueprint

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

## 📂 Proposed Folder Structure & Separation of Concerns

```bash
kurlyacha-shree/
├── app/                          # 🌐 Next.js App Router (Pages & Routes Only)
│   ├── layout.tsx                # Global Root Layout (SEO, Fonts, Theme, Header, Footer)
│   ├── globals.css               # Global CSS Tokens, Glowing Mesh & Custom Animations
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
├── components/                   # 🧱 Modular Reusable UI Components
│   ├── layout/                   # Navigation & Layout Structure
│   │   ├── Navbar.tsx            # Header with Logo, Navigation Links & Theme Toggle
│   │   ├── Footer.tsx            # Footer with Mandal info, Quick links & Credits
│   │   ├── MobileNav.tsx         # Bottom Mobile Navigation Bar
│   │   └── LanguageToggle.tsx    # Marathi / English Language Switcher
│   │
│   ├── home/                     # Home Page Components
│   │   ├── HeroSection.tsx       # Divine logo, Ambient background, Quick CTAs
│   │   ├── StatusBanner.tsx      # Real-time Darshan & Aarti live badge
│   │   ├── QuickActions.tsx      # Interactive action grid cards
│   │   ├── HighlightsSection.tsx # Today's schedule ticker & Photo of the day
│   │   └── LegacyOverview.tsx    # Mandal history preview card
│   │
│   ├── live/                     # Live Darshan & Virtual Puja Components
│   │   ├── LivePlayer.tsx        # 24/7 Video Stream Player (YouTube / HLS)
│   │   ├── VirtualPujaStage.tsx  # Interactive Bell, Diya, and Flower Shower Canvas
│   │   └── DevoteeWishesWall.tsx # Real-time prayer message feed & form
│   │
│   ├── aarti/                    # Devotional Hub Components
│   │   ├── AudioPlayer.tsx       # Floating Devotional Music Player
│   │   ├── LyricsViewer.tsx      # Synchronized Auto-scrolling Devanagari Lyrics
│   │   └── AartiCard.tsx         # Interactive Card for selecting Astarts / Stotras
│   │
│   ├── gallery/                  # Gallery Components
│   │   ├── YearFilter.tsx        # Year timeline selector (2020 - 2026)
│   │   ├── MediaGrid.tsx         # Masonry photo grid with Lightbox Modal
│   │   └── DownloadSection.tsx   # Wallpapers & Ringtone download cards
│   │
│   ├── pooja-donation/           # E-Services Components
│   │   ├── PoojaBookingForm.tsx  # Slot selection, Gotra details & QR Token generator
│   │   ├── DonationForm.tsx      # Purpose selector, Custom amount & Dynamic UPI QR
│   │   └── ReceiptModal.tsx      # Instant 80G tax exemption PDF receipt viewer
│   │
│   ├── generator/                # Devotional Utilities
│   │   └── WhatsAppInviteMaker.tsx # Custom name input + Canvas invitation generator
│   │
│   └── ui/                       # Core UI Elements & Primitives
│       ├── ParticleCanvas.tsx    # Interactive background floating particles
│       ├── GlassCard.tsx         # Reusable glassmorphic card container
│       ├── Modal.tsx             # Universal modal dialogs
│       ├── Badge.tsx             # Devotional pills & status tags
│       └── Button.tsx            # Styled glowing action buttons
│
├── data/                         # 📁 ALL STATIC DATA & CONTENT (Stored Elsewhere)
│   ├── mandalInfo.ts             # Office address, helpline numbers, social URLs, committee list
│   ├── aartis.ts                 # Complete Marathi lyrics, audio file paths, meanings of all Aartis
│   ├── schedule.ts               # Day 1 to Day 10 full event timetable, muhurats, Visarjan routes
│   ├── galleryData.ts            # Image metadata, year tags, category labels, wallpaper URLs
│   ├── poojaServices.ts          # Available poojas, slots, offerings, and donation cause lists
│   ├── socialDrives.ts           # Blood donation statistics, health camp details, eco-drives
│   └── translations.ts           # Marathi (मराठी) & English dictionary for bilingual switching
│
├── lib/                          # 🛠️ Utility Functions & Helpers
│   ├── utils.ts                  # Tailwind class merging & date formatting
│   ├── canvasHelpers.ts          # Flower shower physics & particle engine
│   └── generateTokenPass.ts      # Canvas/PDF generator for Pooja tokens & donation receipts
│
├── types/                        # 🏷️ TypeScript Interface Definitions
│   ├── aarti.ts                  # Type definition for Aarti item & lyrics
│   ├── event.ts                  # Type definition for schedule items & routes
│   ├── gallery.ts                # Type definition for gallery photo & wallpapers
│   └── donation.ts               # Type definition for donations & pooja bookings
│
└── public/                       # 🎨 Static Assets
    ├── audio/                    # Aarti tracks, temple bell sound (.mp3)
    ├── images/                   # Idol photos, historical photos, committee photos
    ├── logo.png                  # High-definition calligraphy logo
    └── wallpapers/               # Downloadable mobile & desktop HD wallpapers
```

---

## 📄 Complete Page Structure & Module Breakdown

### 🏠 1. मुख्य पृष्ठ (Home Page)
- **Divine Hero Showcase**: Majestic visual of Kurlyacha Shree with golden ambient glow, floating particles canvas, and dynamic theme switching.
- **Live Status & Shloka Bar**: Real-time status badge (*"थेट दर्शन सुरू आहे"* / *"आजची संध्याकाळची महाआरती: रात्री ८:०० वाजता"*).
- **Interactive Quick Actions**:
  - 🪔 *थेट दर्शन घ्या (Live Darshan)*
  - 🌺 *पूजा नोंदणी करा (Book Pooja)*
  - 🙏 *ऑनलाइन देणगी (Online Donation)*
  - 📜 *आमंत्रण पत्रिका (Download Digital Patrika)*
- **आजचे विशेष (Today's Highlights)**: Daily schedule ticker, Aarti timings, and daily photo darshan snippet.
- **गौरवशाली वारसा (Legacy Snapshot)**: Brief highlights of Mandal's establishment, milestones, and community service.
- **Social Media Stream & Reels**: Integrated Instagram reels and YouTube highlights.

---

### 📜 2. मंडळाचा इतिहास आणि परंपरा (About Us & Legacy)
- **मंडळाची स्थापना व इतिहास (History & Journey)**: The foundation of श्री गणेश क्रीडा मंडळ, historical milestones, and golden jubilee legacy.
- **पर्यावरणपूरक गणेशोत्सव (Eco-Friendly Mission)**: Initiatives promoting eco-friendly clay idols, clean surroundings, and green Ganeshotsav.
- **कार्यकारिणी मंडळ (Trustees & Executive Committee)**: Leadership profile showcase (President, Secretary, Trustees, and core Karyakartas).
- **पुरस्कार आणि सन्मान (Awards & Recognitions)**: Honors awarded to the Mandal for discipline, decoration, and community service.

---

### 🎥 3. थेट दर्शन आणि डिजिटल दर्शन (Live Darshan & Virtual Aarti)
- **24/7 Live Stream**: Low-latency video streaming player (YouTube / HLS) for worldwide devotees.
- **Interactive Digital Puja Experience**:
  - 🔔 *घंटा नाद (Temple Bell)*: Tap to ring the sacred bell with real audio feedback.
  - 🪔 *दीप प्रज्वलन (Light the Diya)*: Interactive virtual diya lighting animation.
  - 🌺 *पुष्पांजली (Flower Shower)*: Interactive tap-to-shower hibiscus (जास्वंद) and marigold (झेंडू) petals with physics animation.
  - 🥥 *नारळ / मोदक अर्पण (Offer Modak & Coconut)*.
- **लाइव्ह संकल्प व मनोकामना भिंत (Live Devotee Wishes Wall)**: Devotees post live prayers, wishes, and greetings (*"गणपती बाप्पा मोरया"*).

---

### 📅 4. उत्सव दिनदर्शिका व कार्यक्रम (Festive Calendar & Schedule)
- **आगमन सोहळा (Grand Aagman Sohala)**: Date, auspicious muhurat, arrival route map, and devotee guidelines.
- **दहा दिवसांचे कार्यक्रम (10 Days Festive Schedule)**:
  - दैनिक महाआरती (सकाळी ८:०० व रात्री ८:००)
  - श्री सत्यनारायण महापूजा व सामूहिक अथर्वशीर्ष पठण
  - भजन संध्या, सांस्कृतिक कार्यक्रम व पारंपरिक कोळी नृत्य / दांडिया
  - भव्य रक्तदान शिबिर व मोफत आरोग्य तपासणी
- **विसर्जन मिरवणूक (Visarjan Mirwanuk & Live Tracker)**: Mirwanuk route from Match Factory Lane to immersion site, with real-time location tracker on Visarjan day.
- **Calendar Integration**: "Add to Google / Apple Calendar" button for key events.

---

### 📸 5. छायाचित्रे आणि मीडिया दालन (Gallery & Media Archives)
- **वर्षांनुसार मनमोहक रूपे (Historical Idol Archive - 2020 ते 2026)**: High-resolution gallery of past years' idols, themes, and Mukhota.
- **Categorized Photo Albums**:
  - 🚩 *आगमन सोहळा (Aagman Procession)*
  - 🪔 *दैनिक महाआरती व देखावा (Maha Aarti & Decoration)*
  - 🤝 *सामाजिक उपक्रम (Social Drives)*
  - 🌊 *विसर्जन सोहळा (Immersion Procession)*
- **भक्ती वॉलपेपर आणि रिंगटोन डाऊनलोड (Devotional Downloads)**:
  - High-res 4K Mobile & Desktop Wallpapers
  - Official Mandal Aarti audio tracks and Dhol-Tasha tunes.

---

### 🪔 6. पूजा नोंदणी आणि देणगी दालन (E-Pooja & Online Hundi)
- **ऑनलाइन पूजा नोंदणी (Online Pooja Booking)**:
  - Book Abhishek, Satyanarayan Pooja, Archana, or Prasad distribution.
  - Devotee inputs Name, Gotra, Contact -> Generates downloadable Digital Token Pass with QR code.
- **ई-हुंडी व ऑनलाइन देणगी (Online Donations - 80G Tax Exemption)**:
  - Secure UPI / Dynamic QR Code / Payment Gateway.
  - Category selection: अन्नदान (Annadaan), महाप्रсад (Prasad), सामाजिक कार्य (Social Work), वैद्यकीय मदत (Medical Aid).
  - Instant PDF tax exemption donation receipt generator.

---

### 🎵 7. आरती संग्रह, स्तोत्रे व भक्तीगीते (Aarti & Devotional Hub)
- **Complete Devotional Library**:
  - *सुखकर्ता दुखहर्ता* (Sukhkarta Dukhharta)
  - *शेंदूर लाल चढायो* (Shendur Lal Chadhayo)
  - *दुर्गे दुर्घट भारी* (Durge Durgat Bhari)
  - *घालीन लोटांगण* (Ghalin Lotangan)
  - *मंत्रपुष्पांजली* (Mantra Pushpanjali)
  - *श्री गणपती अथर्वशीर्ष* (Atharvashirsha with Marathi Translation)
  - *संकटनाशन गणेश स्तोत्र* (Sankat Nashan Ganesh Stotram)
- **Synchronized Audio & Lyrics**: Listen to authentic Aartis while following along with auto-scrolling Devanagari text or English transliteration.

---

### 🤝 8. सामाजिक उपक्रम (Social Welfare & Initiatives)
- **रक्तदान शिबिर (Blood Donation Camps)**: Live impact counter of units collected over the years.
- **आरोग्य व नेत्रतपासणी (Free Health & Eye Checkup Drives)**.
- **शैक्षणिक मदत व शिष्यवृत्ती (Educational Scholarships for underprivileged students)**.
- **पर्यावरण संवर्धन (Tree plantation & post-visarjan beach/pond cleanup drives)**.

---

### 📍 9. कसे पोहोचावे व दर्शन व्यवस्था (Visitor Guide & Queue Tracker)
- **पत्ता व वाहतूक मार्गदर्शक (Location & Transport Guide)**:
  - *जनकल्याण को. ऑप. हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (प.), मुंबई - ४०००७०*
  - Proximity details: Kurla Local Station (Central & Harbour lines), Metro Line 3/2B, BEST Bus routes.
- **दर्शन रांग वेळ अंदाज (Estimated Queue Time Tracker)**:
  - Live queue estimator for *चरण स्पर्श दर्शन (Charan Sparsh)* vs *मुख दर्शन (Mukh Darshan)*.
  - Special entrance & priority queue details for Senior Citizens & Divyang devotees.
- **पार्किंग व आपत्कालीन मदत (Parking & Emergency Contacts)**: First-aid booth, Lost & Found counter, Local Police contact numbers.

---

### 📞 10. संपर्क व स्वयंसेवक नोंदणी (Contact & Volunteer Desk)
- **स्वयंसेवक नोंदणी (Volunteer Registration)**: Registration portal for youth karyakartas to join crowd control & festival coordination teams.
- **प्रेस व मीडिया कॉर्नर (Press & Media Desk)**: Press releases, official logo assets, and HD media kit downloads.
- **Contact Form & Google Maps Integration**: Interactive map and direct message submission.

---

## ✨ Special Interactive Features & Web Capabilities

| Feature | Details |
| :--- | :--- |
| 🪔 **Royal Aesthetic Theme** | Dark Mode (Royal Obsidian & Gold Glow) + Light Mode (Chandan & Saffron). |
| 🌐 **Bilingual Toggle (मराठी / English)** | Instant language selection for local and NRI devotees. |
| 📱 **WhatsApp Invitation Card Generator** | Devotees can enter their family name to create a personalized WhatsApp invitation graphics card with Kurlyacha Shree photo. |
| 🔔 **Aarti Reminder Notifications** | Web push notifications sent 15 minutes before Morning & Evening Maha Aarti. |
| 🎶 **Devotional Ambient Sound** | Toggleable background Shehnai/Flute music with custom mute control. |
| 📲 **Progressive Web App (PWA)** | Installable app experience on iOS and Android with offline Aarti lyrics access. |

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19 & Tailwind CSS v4
- **Language**: TypeScript 5
- **Typography**: Google Fonts — *Rozha One* (Devanagari Serif Title), *Poppins*, *Noto Sans Devanagari*
- **Icons & Visuals**: Lucide Icons & Custom SVG Devotional Elements

---

© 2026 **श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)**. All rights reserved.  
*Created with ❤️ by Abhishek Salvi (`@ab-devzz`)*
