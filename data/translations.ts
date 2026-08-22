export interface NavigationItem {
  key: string;
  labelMr: string;
  labelEn: string;
  href: string;
  iconName: string;
}

export const navItems: NavigationItem[] = [
  { key: "home", labelMr: "मुख्य पृष्ठ", labelEn: "Home", href: "/home", iconName: "Home" },
  { key: "history", labelMr: "इतिहास", labelEn: "About Legacy", href: "/history", iconName: "BookOpen" },
  { key: "live", labelMr: "थेट दर्शन", labelEn: "Live Darshan", href: "/live-darshan", iconName: "Video" },
  { key: "schedule", labelMr: "दिनदर्शिका", labelEn: "Schedule", href: "/schedule", iconName: "Calendar" },
  { key: "gallery", labelMr: "छायाचित्रे", labelEn: "Gallery", href: "/gallery", iconName: "Image" },
  { key: "services", labelMr: "पूजा व देणगी", labelEn: "E-Services", href: "/pooja-donation", iconName: "Heart" },
  { key: "aarti", labelMr: "आरती संग्रह", labelEn: "Aarti Hub", href: "/aarti-hub", iconName: "Music" },
  { key: "social", labelMr: "उपक्रम", labelEn: "Social Work", href: "/social-initiatives", iconName: "Users" },
  { key: "visitor", labelMr: "मार्गदर्शक", labelEn: "Visitor Guide", href: "/visitor-guide", iconName: "MapPin" },
  { key: "contact", labelMr: "संपर्क", labelEn: "Contact", href: "/contact", iconName: "Phone" },
];

export const quickActionCards = [
  {
    id: "live-darshan",
    titleMr: "थेट दर्शन व डिजिटल पूजा",
    titleEn: "Live Stream & Virtual Puja",
    descMr: "२४ तास लाइव्ह दर्शन, डिजिटल दीप प्रज्वलन व पुष्पांजली अर्पण करा",
    descEn: "24/7 Live stream, light virtual diya & shower flowers on Bappa",
    href: "/live-darshan",
    badgeMr: "२४x७ लाइव्ह",
    badgeEn: "24/7 Live",
    color: "from-amber-500/20 via-rose-500/10 to-amber-600/20",
    borderColor: "border-amber-500/40",
    textColor: "text-amber-400",
  },
  {
    id: "pooja-booking",
    titleMr: "ऑनलाइन पूजा नोंदणी",
    titleEn: "E-Pooja Booking",
    descMr: "अभिषेक, श्री सत्यनारायण महापूजा व महाप्रसाद टोकन नोंदवा",
    descEn: "Book Abhishek, Satyanarayan Puja & Maha Prasad slots online",
    href: "/pooja-donation",
    badgeMr: "डिजिटल टोकन",
    badgeEn: "Digital Pass",
    color: "from-rose-600/20 via-amber-500/10 to-rose-700/20",
    borderColor: "border-rose-500/40",
    textColor: "text-rose-400",
  },
  {
    id: "online-donation",
    titleMr: "ऑनलाइन देणगी (80G)",
    titleEn: "Online Donation (80G)",
    descMr: "अन्नदान व सामाजिक उपक्रमांसाठी देणगी द्या व त्वरित पावती मिळवा",
    descEn: "Donate for Annadaan & community drives with instant PDF tax receipt",
    href: "/pooja-donation#donate",
    badgeMr: "कर सवलत",
    badgeEn: "Tax Benefit",
    color: "from-emerald-600/20 via-amber-500/10 to-teal-700/20",
    borderColor: "border-emerald-500/40",
    textColor: "text-emerald-400",
  },
  {
    id: "aarti-lyrics",
    titleMr: "आरती व स्तोत्र संग्रह",
    titleEn: "Aartis & Stotra Hub",
    descMr: "सुखकर्ता दुखहर्ता व अथर्वशीर्ष पठण ऑडिओ आणि देवनागरी शब्दांसह",
    descEn: "Complete Sukhkarta Dukhharta & Atharvashirsha audio & synced lyrics",
    href: "/aarti-hub",
    badgeMr: "ऑडिओ + शब्द",
    badgeEn: "Audio + Lyrics",
    color: "from-purple-600/20 via-amber-500/10 to-indigo-700/20",
    borderColor: "border-purple-500/40",
    textColor: "text-purple-400",
  },
];
