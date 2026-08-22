export interface ScheduleItem {
  id: string;
  dayMr: string;
  dayEn: string;
  titleMr: string;
  titleEn: string;
  timeMr: string;
  timeEn: string;
  descriptionMr: string;
  descriptionEn: string;
  category: "puja" | "aarti" | "event" | "social" | "visarjan";
  isFeatured?: boolean;
}

export const homeScheduleHighlights: ScheduleItem[] = [
  {
    id: "aagman",
    dayMr: "दिवस १ (गणेश चतुर्थी)",
    dayEn: "Day 1 (Ganesh Chaturthi)",
    titleMr: "श्रींचे आगमन सोहळा व प्राणप्रतिष्ठा",
    titleEn: "Arrival Procession & Murti Sthapana",
    timeMr: "सकाळी ०७:०० ते १०:००",
    timeEn: "7:00 AM - 10:00 AM",
    descriptionMr: "ढोल-ताशांच्या गजरात व भव्य मिरवणुकीने कुर्ल्याच्या श्रींचे आगमन आणि षोडशोपचार पूजा.",
    descriptionEn: "Grand welcoming procession of Kurlyacha Shree with Dhol-Tasha beat followed by Shodashopachara Puja.",
    category: "event",
    isFeatured: true,
  },
  {
    id: "daily-aarti",
    dayMr: "दररोज",
    dayEn: "Daily",
    titleMr: "दैनिक सकाळ व संध्याकाळ महाआरती",
    titleEn: "Daily Morning & Evening Maha Aarti",
    timeMr: "सकाळी ८:०० व रात्री ८:००",
    timeEn: "8:00 AM & 8:00 PM",
    descriptionMr: "समस्त भक्तांच्या उपस्थितीत मंगलमयी वातावरणामध्ये दैनिक महाआरती सोहळा.",
    descriptionEn: "Daily devotional Maha Aarti attended by thousands of devotees in divine ambience.",
    category: "aarti",
    isFeatured: true,
  },
  {
    id: "satyanarayan",
    dayMr: "दिवस ५",
    dayEn: "Day 5",
    titleMr: "श्री सत्यनारायण महापूजा व अथर्वशीर्ष पठण",
    titleEn: "Satyanarayan Mahapooja & Atharvashirsha Chanting",
    timeMr: "दुपारी ४:०० वाजता",
    timeEn: "4:00 PM onwards",
    descriptionMr: "सामूहिक श्री सत्यनारायण महापूजा व महिला मंडळाकडून सामूहिक अथर्वशीर्ष आवर्तन.",
    descriptionEn: "Mass Sri Satyanarayan Mahapooja and group Atharvashirsha recitation by women's circle.",
    category: "puja",
    isFeatured: true,
  },
  {
    id: "blood-donation",
    dayMr: "दिवस ७",
    dayEn: "Day 7",
    titleMr: "भव्य रक्तदान व आरोग्य तपासणी शिबिर",
    titleEn: "Grand Blood Donation & Health Camp",
    timeMr: "सकाळी ९:०० ते संध्याकाळी ५:००",
    timeEn: "9:00 AM - 5:00 PM",
    descriptionMr: "सामाजिक बांधिलकी जपत दरवर्षीप्रमाणे भव्य रक्तदान शिबिर आणि मोफत नेत्र व आरोग्य तपासणी.",
    descriptionEn: "Annual blood donation camp and free eye/health checkup for community welfare.",
    category: "social",
    isFeatured: true,
  },
  {
    id: "visarjan",
    dayMr: "दिवस १० (अनंत चतुर्दशी)",
    dayEn: "Day 10 (Anant Chaturdashi)",
    titleMr: "भव्य विसर्जन मिरवणूक सोहळा",
    titleEn: "Grand Visarjan Immersion Procession",
    timeMr: "दुपारी १२:०० वाजल्यापासून",
    timeEn: "12:00 PM onwards",
    descriptionMr: "कुर्ल्याच्या राजाला निरोप देणारा अश्रुपूर्ण व मंगलमयी विसर्जन मिरवणूक सोहळा.",
    descriptionEn: "Grand immersion procession bidding farewell to Kurlyacha Shree with flowers and music.",
    category: "visarjan",
    isFeatured: true,
  },
];
