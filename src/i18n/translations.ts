export type LangCode = 'en' | 'te' | 'hi';

export interface Translations {
  utilityDept: string;
  helpline: string;
  openHours: string;
  devoteeLogin: string;
  brandTitle: string;
  brandSub: string;
  navBookings: string;
  navOfferings: string;
  navTimings: string;
  navHeritage: string;
  navOthers: string;
  ctaEHundi: string;
  ctaBookDarshan: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitleLine: string;
  heroSub: string;
  heroSecondary: string;
  sanctumResting: string;
  sectionPanchaTitle: string;
  sectionPanchaSub: string;
  sectionTimingsTitle: string;
  sectionTimingsSub: string;
  sectionQuestTitle: string;
  sectionQuestSub: string;
  sectionGalleryTitle: string;
  sectionFestivalsTitle: string;
  sectionReachTitle: string;
  sectionGuideTitle: string;
}

export const TRANSLATIONS: Record<LangCode, Translations> = {
  en: {
    utilityDept: 'Endowments Department • Government of Telangana',
    helpline: 'Helpline: +91 8685-236623',
    openHours: 'Temple Open: 03:30 AM – 09:45 PM',
    devoteeLogin: 'Devotee Login',
    brandTitle: 'Sri Lakshmi Narasimha Swamy',
    brandSub: 'Devasthanam • Yadagirigutta',
    navBookings: 'Bookings',
    navOfferings: 'Offerings',
    navTimings: 'Timings',
    navHeritage: 'Heritage & Visit',
    navOthers: 'Others',
    ctaEHundi: 'e-Hundi',
    ctaBookDarshan: 'Book Darshan',
    heroEyebrow: 'Pancha Narasimha Kshetram • Yadadri Bhuvanagiri',
    heroTitle: 'Sri Lakshmi Narasimha Swamy',
    heroSubtitleLine: 'Yadagirigutta • Devasthanam',
    heroSub:
      'Experience the eternal grace of the sculpted Krishna Sila hill temple — book Darshan, Arjitha Sevas, and hilltop stays, or offer Pushpanjali in Divine Idol Darshan.',
    heroSecondary: 'Divine Idol Darshan',
    sanctumResting: 'Sanctum Resting',
    sectionPanchaTitle: 'Five Sacred Manifestations',
    sectionPanchaSub: 'Worshipped inside the holy cave where Sage Yadarishi performed intense penance in Tretayugam.',
    sectionTimingsTitle: 'Daily Rituals & Darshan Schedule',
    sectionTimingsSub: 'Guided by traditional Pancharatra Agama timetables — live highlighted in IST.',
    sectionQuestTitle: 'Sri Lakshmi Narasimha Swamy Darshan',
    sectionQuestSub: 'Experience the serene presiding idol with interactive Pushpanjali floral offering, deepam aarti glow, and Yadadri heritage stops.',
    sectionGalleryTitle: 'Sacred Architecture Gallery',
    sectionFestivalsTitle: 'Annual Festivals & Utsavams',
    sectionReachTitle: 'How to Reach & Nearby Circuit',
    sectionGuideTitle: "Pilgrim Do's & Don'ts",
  },
  te: {
    utilityDept: 'దేవాదాయ ధర్మాదాయ శాఖ • తెలంగాణ ప్రభుత్వం',
    helpline: 'సహాయవాణి: +91 8685-236623',
    openHours: 'దర్శన వేళలు: 03:30 AM – 09:45 PM',
    devoteeLogin: 'భక్తుల లాగిన్',
    brandTitle: 'శ్రీ లక్ష్మీ నరసింహ స్వామి',
    brandSub: 'దేవస్థానం • యాదగిరిగుట్ట',
    navBookings: 'బుకింగ్స్',
    navOfferings: 'సమర్పణలు',
    navTimings: 'సమయాలు',
    navHeritage: 'చరిత్ర & దర్శనం',
    navOthers: 'ఇతరాలు',
    ctaEHundi: 'ఈ-హుండీ',
    ctaBookDarshan: 'దర్శనం బుక్',
    heroEyebrow: 'పంచ నారసింహ క్షేత్రం • యాదాద్రి భువనగిరి',
    heroTitle: 'శ్రీ లక్ష్మీ నరసింహ స్వామి',
    heroSubtitleLine: 'యాదగిరిగుట్ట • దేవస్థానం',
    heroSub:
      'కృష్ణ శిలలతో నిర్మించబడిన పవిత్ర కొండ దేవాలయం — దర్శనం, ఆర్జిత సేవలు, వసతి బుకింగ్స్ మరియు పవిత్ర స్వామివారి దర్శనాన్ని అనుభవించండి.',
    heroSecondary: 'స్వామివారి దివ్య దర్శనం',
    sanctumResting: 'ఆలయం విశ్రాంతి వేళ',
    sectionPanchaTitle: 'పంచ నారసింహ స్వరూపాలు',
    sectionPanchaSub: 'త్రేతాయుగంలో యాదఋషి తపస్సు చేసిన పవిత్ర గుహలో స్వామివారు ఐదు రూపాలలో దర్శనమిస్తారు.',
    sectionTimingsTitle: 'నిత్య సేవలు & దర్శన వేళలు',
    sectionTimingsSub: 'పాంచరాత్ర ఆగమ శాస్త్ర ప్రకారం ప్రతిరోజూ నిర్వహించే కార్యక్రమాలు (IST సమయం).',
    sectionQuestTitle: 'శ్రీ లక్ష్మీ నరసింహ స్వామి దివ్య దర్శనం',
    sectionQuestSub: 'పుష్పాంజలి సమర్పణ, దీపారాధన మరియు యాదాద్రి పవిత్ర స్థలాల విశేషాలను ఇక్కడ అనుభవించండి.',
    sectionGalleryTitle: 'ఆలయ చిత్రమాలిక',
    sectionFestivalsTitle: 'వార్షిక బ్రహ్మోత్సవాలు & పండుగలు',
    sectionReachTitle: 'చేరుకునే మార్గం & సమీప క్షేత్రాలు',
    sectionGuideTitle: 'భక్తుల నియమావళి',
  },
  hi: {
    utilityDept: 'धर्मस्व विभाग • तेलंगाना सरकार',
    helpline: 'हेल्पलाइन: +91 8685-236623',
    openHours: 'मंदिर समय: 03:30 AM – 09:45 PM',
    devoteeLogin: 'भक्त लॉगिन',
    brandTitle: 'श्री लक्ष्मी नरसिंह स्वामी',
    brandSub: 'देवस्थानम • यादगिरिगुट्टा',
    navBookings: 'बुकिंग',
    navOfferings: 'भेंट',
    navTimings: 'समय सारिणी',
    navHeritage: 'विरासत व दर्शन',
    navOthers: 'अन्य',
    ctaEHundi: 'ई-हुंडी',
    ctaBookDarshan: 'दर्शन बुक करें',
    heroEyebrow: 'पंच नरसिंह क्षेत्रम • यादाद्री भुवनगिरि',
    heroTitle: 'श्री लक्ष्मी नरसिंह स्वामी',
    heroSubtitleLine: 'यादगिरिगुट्टा • देवस्थानम',
    heroSub:
      'कृष्ण शिला से निर्मित दिव्य पर्वत मंदिर में दर्शन, अर्जित सेवाएँ, आवास बुकिंग और दिव्य गर्भगृह दर्शन का अनुभव करें।',
    heroSecondary: 'दिव्य मूर्ति दर्शन',
    sanctumResting: 'मंदिर विश्राम समय',
    sectionPanchaTitle: 'पंच नरसिंह दिव्य स्वरूप',
    sectionPanchaSub: 'त्रेतायुग में ऋषि यादऋषि की तपस्या से प्रसन्न होकर प्रभु यहाँ पाँच स्वरूपों में प्रकट हुए।',
    sectionTimingsTitle: 'दैनिक अनुष्ठान व दर्शन समय',
    sectionTimingsSub: 'पांचरात्र आगम परंपरा के अनुसार संचालित समय-सारणी (IST)।',
    sectionQuestTitle: 'श्री लक्ष्मी नरसिंह स्वामी दिव्य दर्शन',
    sectionQuestSub: 'पुष्पांजलि अर्पण, दीपारती प्रकाश और यादाद्री की पवित्र वास्तुकला के दर्शन करें।',
    sectionGalleryTitle: 'पवित्र वास्तुकला दीर्घा',
    sectionFestivalsTitle: 'वार्षिक उत्सव व ब्रह्मोत्सव',
    sectionReachTitle: 'कैसे पहुँचें व आसपास के स्थल',
    sectionGuideTitle: 'भक्तों के लिए दिशानिर्देश',
  },
};
