export interface MandalInfo {
  nameMr: string;
  nameEn: string;
  shortName: string;
  establishedYear: number;
  taglineMr: string;
  taglineEn: string;
  addressMr: string;
  addressEn: string;
  pinCode: string;
  city: string;
  state: string;
  contactNumbers: string[];
  email: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
    whatsapp: string;
  };
  aartiTimings: {
    morning: string;
    evening: string;
  };
  liveStatus: {
    isLive: boolean;
    streamUrl?: string;
    statusTextMr: string;
    statusTextEn: string;
  };
}

export const mandalInfo: MandalInfo = {
  nameMr: "श्री गणेश क्रीडा मंडळ सार्वजनिक उत्सव मंडळ (कुर्ल्याचा श्री)",
  nameEn: "Shree Ganesh Krida Mandal Sarvajanik Utsav Mandal (Kurlyacha Shree)",
  shortName: "कुर्ल्याचा श्री | Kurlyacha Shree",
  establishedYear: 1970, // Iconic landmark year
  taglineMr: "भव्य आगमन सोहळा • भक्तिभाव आणि परंपरा",
  taglineEn: "Grand Arrival Celebration • Devotion & Tradition",
  addressMr: "जनकल्याण को. ऑपरेटिव्ह हौसिंग सोसायटी, मॅच फॅक्टरी लेन, कुर्ला (पश्चिम), मुंबई - ४०००७०",
  addressEn: "Janakalyan Co-op Housing Society, Match Factory Lane, Kurla (West), Mumbai - 400070",
  pinCode: "400070",
  city: "Mumbai",
  state: "Maharashtra",
  contactNumbers: ["+91 98200 00000", "+91 98190 00000"],
  email: "kurlyachashree.official@gmail.com",
  socialLinks: {
    instagram: "https://www.instagram.com/kurlyacha_shree_official",
    facebook: "https://www.facebook.com/Kurlyachashree70",
    youtube: "https://www.youtube.com/@kurlyacha_shree",
    whatsapp: "https://whatsapp.com/channel/kurlyachashree",
  },
  aartiTimings: {
    morning: "सकाळी ०८:०० वाजता (8:00 AM)",
    evening: "रात्री ०८:०० वाजता (8:00 PM)",
  },
  liveStatus: {
    isLive: true,
    streamUrl: "https://www.youtube.com/@kurlyacha_shree",
    statusTextMr: "थेट दर्शन सुरू आहे • आजची संध्याकाळची महाआरती रात्री ८:०० वाजता",
    statusTextEn: "Live Darshan is Streaming • Evening Maha Aarti at 8:00 PM",
  },
};
