import { Language, MealOption } from '../types';

export const BASE_WAITLIST_COUNT = 3428;

export const NUTRITION_ROWS = [
  { key: 'energy', label: 'Energy', labelHi: 'ऊर्जा', per100: '~3.0 kcal', per500: '~15.0 kcal', indent: false, highlight: false },
  { key: 'protein', label: 'Protein', labelHi: 'प्रोटीन', per100: '0 g', per500: '0 g', indent: false, highlight: false },
  { key: 'carbs', label: 'Carbohydrate', labelHi: 'कार्बोहाइड्रेट', per100: '0 g', per500: '0 g', indent: false, highlight: false },
  { key: 'totalSugars', label: 'Total Sugars', labelHi: 'कुल शक्कर', per100: '0 g', per500: '0 g', indent: true, highlight: false },
  { key: 'addedSugars', label: 'Added Sugars', labelHi: 'अतिरिक्त शक्कर', per100: '0 g', per500: '0 g', indent: true, highlight: false },
  { key: 'fibre', label: 'Dietary Fibre', labelHi: 'डायटरी फ़ाइबर', per100: '1.5 g', per500: '7.5 g', indent: false, highlight: true },
  { key: 'fat', label: 'Total Fat', labelHi: 'कुल वसा', per100: '0 g', per500: '0 g', indent: false, highlight: false },
  { key: 'sodium', label: 'Sodium', labelHi: 'सोडियम', per100: '<1 mg', per500: '<5 mg', indent: false, highlight: false },
] as const;

export const FAQ_ITEMS = [
  {
    id: 'what-is-fira',
    q: 'What exactly is FIRA?',
    qHi: 'FIRA वास्तव में क्या है?',
    a: 'FIRA is a transparent, water-based functional beverage infused with 7.5g of soluble corn-derived dietary fibre (resistant dextrin). It is formulated to drink and look like clean bottled water, making daily fibre intake effortless without changing your taste habits.',
    aHi: 'FIRA एक पारदर्शी, पानी-आधारित फ़ंक्शनल पेय है जिसमें 7.5 ग्राम घुलनशील कॉर्न-आधारित डायटरी फ़ाइबर (रेज़िस्टेंट डेक्सट्रिन) मिला होता है। यह बिल्कुल साफ़ बोतलबंद पानी जैसा दिखता और पीया जाता है।',
  },
  {
    id: 'taste',
    q: 'What does FIRA taste like?',
    qHi: 'FIRA का स्वाद कैसा है?',
    a: 'It tastes just like fresh, pure packaged water. It has zero sweetness, zero sourness, zero flavourings, and no thick or viscous mouthfeel. If blindfolded, you would assume you are drinking pure mineral water.',
    aHi: 'इसका स्वाद बिल्कुल ताज़े, शुद्ध पैकेज्ड पानी जैसा है। इसमें कोई मिठास, खट्टापन, फ्लेवर या गाढ़ापन नहीं है। आँखें बंद कर पीने पर आप इसे सामान्य मिनरल वाटर ही समझेंगे।',
  },
  {
    id: 'dosage',
    q: 'How much should I drink each day?',
    qHi: 'मुझे रोज़ाना कितना पीना चाहिए?',
    a: 'We strictly recommend one 500ml bottle per day, preferably consumed with your primary meal (such as lunch or dinner). Advisory: Excess consumption beyond recommended dosage may cause mild loose motions as your gut flora adjusts.',
    aHi: 'हम प्रतिदिन केवल एक 500ml बोतल पीने की सलाह देते हैं, खासकर अपने मुख्य भोजन (दोपहर या रात के खाने) के साथ। सलाह: अत्यधिक सेवन से हल्के दस्त हो सकते हैं।',
  },
  {
    id: 'medicine',
    q: 'Is FIRA a medicine or weight loss cure?',
    qHi: 'क्या FIRA कोई दवा या वज़न घटाने का इलाज है?',
    a: 'No. FIRA makes absolutely no medicinal, fat-burning, or disease prevention claims. It is categorized strictly as a functional food/beverage intended to supplement natural dietary fibre intake for healthy adults.',
    aHi: 'नहीं। FIRA किसी भी प्रकार के औषधीय या वज़न घटाने के दावे नहीं करता। यह स्वस्थ वयस्कों के लिए प्राकृतिक डायटरी फ़ाइबर को पूरा करने वाला एक फ़ंक्शनल पेय है।',
  },
  {
    id: 'launch',
    q: 'When does FIRA officially launch?',
    qHi: 'FIRA आधिकारिक रूप से कब लॉन्च हो रहा है?',
    a: 'Commercial dispatch begins next month. Waitlist participants will receive private 72-hour early access alongside our 3-bottle introductory discovery pack.',
    aHi: 'कमर्शियल डिस्पैच अगले महीने शुरू हो रहा है। वेटलिस्ट सदस्यों को 72 घंटे पहले प्राइवेट एक्सेस और 3-बोतल डिस्कवरी पैक मिलेगा।',
  },
  {
    id: 'availability',
    q: 'Where will it be available for purchase?',
    qHi: 'यह कहाँ खरीदने के लिए उपलब्ध होगा?',
    a: 'FIRA will debut exclusively direct-to-consumer on our website, followed swiftly by select gourmet grocers and 10-minute quick-commerce hubs in Ahmedabad and Mumbai, rolling into Bengaluru and Delhi soon after.',
    aHi: 'FIRA सबसे पहले हमारी वेबसाइट पर डायरेक्ट-टू-कंज्यूमर उपलब्ध होगा, इसके बाद अहमदाबाद और मुंबई के चुनिंदा स्टोर व क्विक-कॉमर्स हब्स पर और जल्द ही बेंगलुरु व दिल्ली में।',
  },
] as const;

export const MEAL_OPTIONS: MealOption[] = [
  {
    id: 'thali',
    label: 'Rice & Dal Thali',
    labelHi: 'चावल और दाल थाली',
    carbs: 45,
    fibre: 4.2,
    spike: 'High Glycemic Spike',
    spikeHi: 'उच्च ग्लाइसेमिक स्पाइक',
    outcome: '11.7g Total Fibre · Balanced',
    outcomeHi: '11.7g कुल फ़ाइबर · संतुलित',
  },
  {
    id: 'biryani',
    label: 'Paneer Biryani',
    labelHi: 'पनीर बिरयानी',
    carbs: 52,
    fibre: 3.5,
    spike: 'Very High Glycemic Spike',
    spikeHi: 'अत्यधिक ग्लाइसेमिक स्पाइक',
    outcome: '11.0g Total Fibre · Smoothed',
    outcomeHi: '11.0g कुल फ़ाइबर · स्थिर',
  },
  {
    id: 'roti',
    label: 'Roti & Sabzi',
    labelHi: 'रोटी और सब्ज़ी',
    carbs: 38,
    fibre: 5.1,
    spike: 'Moderate Glycemic Spike',
    spikeHi: 'मध्यम ग्लाइसेमिक स्पाइक',
    outcome: '12.6g Total Fibre · Optimal',
    outcomeHi: '12.6g कुल फ़ाइबर · सर्वोत्तम',
  },
];

export const VOLUME_RATE_DETAILS: Record<string, { label: string; perk: string }> = {
  'tier-1': {
    label: 'Tier-1 Pilot Rate',
    perk: 'Pilot Program includes complimentary branded display cooling rack & tasting flight.',
  },
  'tier-2': {
    label: 'Active Facility Rate',
    perk: 'Includes bi-weekly ambient restock, staff hydration cards, and dedicated account lead.',
  },
  'tier-3': {
    label: 'Enterprise Rate',
    perk: 'Includes custom pantry signage, scheduled pallet drops, and quarterly CoA reports.',
  },
  'tier-4': {
    label: 'Master Distributor Rate',
    perk: 'Includes regional exclusivity review, marketing collateral kit, and direct plant dispatch.',
  },
};

export const UI_COPY: Record<
  Language,
  {
    nav: {
      howItWorks: string;
      ingredients: string;
      faq: string;
      about: string;
      contact: string;
      joinWaitlist: string;
    };
    announcement: {
      phase: string;
      batch: string;
      study: string;
      reserve: string;
    };
    hero: {
      kicker: string;
      titleLine1: string;
      titleLine2: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      launchCities: string;
      comingSoon: string;
      stat1Label: string;
      stat2Label: string;
      stat3Label: string;
      badge1Title: string;
      badge1Sub: string;
      badge2Title: string;
      badge2Sub: string;
      microLeft: string;
      microMid: string;
      microRight: string;
    };
    benefits: {
      kicker: string;
      title: string;
    };
    steps: {
      kicker: string;
      title: string;
      subtitle: string;
      dailyRecLabel: string;
      dailyRecValue: string;
    };
    nutrition: {
      kicker: string;
      titleLine1: string;
      titleLine2: string;
      subtitle: string;
      tableKicker: string;
      tableTitle: string;
      standardServe: string;
      paramCol: string;
      per100Col: string;
      per500Col: string;
      advisoryLabel: string;
      advisoryText: string;
    };
    whyFibre: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    origin: {
      kicker: string;
      titleLine1: string;
      titleLine2: string;
    };
    traction: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    waitlist: {
      kicker: string;
      title: string;
      perk: string;
      subtitle: string;
      submit: string;
      successTitle: string;
      successDesc: string;
    };
    faq: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    footer: {
      tagline: string;
      quickLinks: string;
      follow: string;
      copyright: string;
    };
  }
> = {
  en: {
    nav: {
      howItWorks: 'How it works',
      ingredients: 'Ingredients',
      faq: 'FAQ',
      about: 'About',
      contact: 'Contact',
      joinWaitlist: 'Join Waitlist',
    },
    announcement: {
      phase: 'Phase 01 Allocation',
      batch: 'First production batch limited to 10,000 bottles',
      study: 'Urban India Nutrition Study 2024 Reference',
      reserve: 'Reserve Allocation →',
    },
    hero: {
      kicker: "Pre-Launch · India's First Soluble Fibre Water",
      titleLine1: 'Water, with a',
      titleLine2: 'little extra.',
      subtitle:
        '7.5 g of soluble dietary fibre in every 500ml bottle. Zero sugar. Zero aftertaste. Looks and drinks just like pure spring water—designed to balance everyday Indian meals with quiet ease.',
      primaryCta: 'Join the Waitlist',
      secondaryCta: 'How it works',
      launchCities: 'Launching first in Ahmedabad & Mumbai',
      comingSoon: '₹ Launching Soon',
      stat1Label: 'Soluble Fibre / Bottle',
      stat2Label: 'Sugar & Sweetener',
      stat3Label: 'Clear Water Taste',
      badge1Title: '7.5g Dietary Fibre',
      badge1Sub: '25–30% Daily Needs',
      badge2Title: 'Zero Calories / Sugar',
      badge2Sub: 'Pure hydration clarity',
      microLeft: 'Resistant Dextrin',
      microMid: '500ml e',
      microRight: 'Serve Chilled or Room Temp',
    },
    benefits: {
      kicker: 'Effortless Ingestion',
      title: 'Simple by design.',
    },
    steps: {
      kicker: 'Habit Architecture',
      title: 'How it integrates into your day.',
      subtitle:
        'No messy powders to stir, no gritty husk textures, and no complex morning rituals. Seamless nutrition alongside authentic Indian meals.',
      dailyRecLabel: 'Daily Recommendation:',
      dailyRecValue: '1 Bottle / Day',
    },
    nutrition: {
      kicker: 'Radical Transparency',
      titleLine1: 'Only two clean ingredients.',
      titleLine2: 'Nothing concealed.',
      subtitle:
        'Traditional functional drinks load themselves with stevia, citric acid, colourings, and gums to mask raw fibre flavours. FIRA utilizes ultra-purified Japanese-grade resistant dextrin that disappears entirely into fresh mineral-balanced water.',
      tableKicker: 'FSSAI Formulation Table',
      tableTitle: 'Nutritional Information',
      standardServe: 'Standard Serve',
      paramCol: 'Nutrient Parameter',
      per100Col: 'Per 100ml',
      per500Col: 'Per 500ml Bottle',
      advisoryLabel: 'Advisory:',
      advisoryText:
        'Excess consumption may cause loose motions. Recommended intake is strictly 1 bottle (500ml) per day. Consult your healthcare provider if pregnant or on targeted medication.',
    },
    whyFibre: {
      kicker: 'The Nutritional Gap',
      title: '90% of urban Indians consume under half their required fibre.',
      subtitle:
        'Polished white grains, modern busy work schedules, and dining out have depleted essential roughage. Here is why non-viscous soluble fibre bridges the gap without bloating.',
    },
    origin: {
      kicker: 'Inspiration & Origin',
      titleLine1: "Born from Tokyo's Tokuho culture.",
      titleLine2: 'Formulated for Indian plates.',
    },
    traction: {
      kicker: 'Pre-Launch Demand',
      title: 'Coming soon to Ahmedabad, Mumbai, Bengaluru & Delhi NCR.',
      subtitle: 'urban health enthusiasts already registered for Batch #01 priority dispatch.',
    },
    waitlist: {
      kicker: 'Priority Batch Access',
      title: 'Join the FIRA Waitlist',
      perk: 'Early Access + Free 3-Day Trial Pack',
      subtitle:
        'Sign up below to secure your early dispatch slot when our first production run rolls off the line. No spam, ever.',
      submit: 'Confirm Waitlist Reservation',
      successTitle: 'You are on the VIP allocation!',
      successDesc:
        'Your invitation and complimentary 3-day sample trial pass have been queued. We will ping your phone once delivery schedules unlock for your city.',
    },
    faq: {
      kicker: 'Clarifications & Facts',
      title: 'Frequently Asked Questions',
      subtitle: 'Pure facts, no marketing exaggerations or medical shortcuts.',
    },
    footer: {
      tagline: 'Your everyday water, upgraded. Precision hydration designed for modern urban balance.',
      quickLinks: 'Quick Links',
      follow: 'Follow & Community',
      copyright: '© 2025 FIRA Beverages Private Limited. All rights reserved.',
    },
  },
  hi: {
    nav: {
      howItWorks: 'कैसे काम करे',
      ingredients: 'सामग्री',
      faq: 'सवाल-जवाब',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      joinWaitlist: 'वेटलिस्ट जुड़ें',
    },
    announcement: {
      phase: 'फ़ेज़ 01 आवंटन',
      batch: 'पहला बैच केवल 10,000 बोतलों तक सीमित',
      study: 'अर्बन इंडिया न्यूट्रिशन स्टडी 2024 संदर्भ',
      reserve: 'स्लॉट सुरक्षित करें →',
    },
    hero: {
      kicker: 'प्री-लॉन्च · भारत का पहला घुलनशील फ़ाइबर वॉटर',
      titleLine1: 'पानी, लेकिन थोड़े',
      titleLine2: 'एक्स्ट्रा फ़ायदे के साथ।',
      subtitle:
        'हर 500ml बोतल में 7.5g घुलनशील डायटरी फ़ाइबर। शून्य शक्कर। शून्य अजीब स्वाद। बिल्कुल शुद्ध पानी जैसा दिखता और पीया जाता है—रोज़मर्रा के भारतीय भोजन को संतुलित करने के लिए।',
      primaryCta: 'वेटलिस्ट में जुड़ें',
      secondaryCta: 'कैसे काम करता है',
      launchCities: 'सबसे पहले अहमदाबाद और मुंबई में लॉन्च',
      comingSoon: '₹ जल्द लॉन्च हो रहा है',
      stat1Label: 'घुलनशील फ़ाइबर / बोतल',
      stat2Label: 'शक्कर और स्वीटनर',
      stat3Label: 'बिल्कुल पानी जैसा स्वाद',
      badge1Title: '7.5g डायटरी फ़ाइबर',
      badge1Sub: '25–30% दैनिक ज़रूरत',
      badge2Title: 'शून्य कैलोरी / शक्कर',
      badge2Sub: 'शुद्ध हाइड्रेशन स्पष्टता',
      microLeft: 'रेज़िस्टेंट डेक्सट्रिन',
      microMid: '500ml e',
      microRight: 'ठंडा या सामान्य तापमान पर पिएं',
    },
    benefits: {
      kicker: 'आसान उपयोग',
      title: 'बनावट से सरल।',
    },
    steps: {
      kicker: 'दैनिक आदत',
      title: 'यह आपके दिन में कैसे शामिल होता है।',
      subtitle:
        'कोई पाउडर घोलने का झंझट नहीं, न ही गाढ़ा स्वाद। अपने रोज़ के भारतीय खाने के साथ सहज पोषण।',
      dailyRecLabel: 'दैनिक सलाह:',
      dailyRecValue: '1 बोतल / दिन',
    },
    nutrition: {
      kicker: 'पूर्ण पारदर्शिता',
      titleLine1: 'केवल दो शुद्ध सामग्री।',
      titleLine2: 'कुछ भी छिपा नहीं।',
      subtitle:
        'पारंपरिक फ़ंक्शनल ड्रिंक्स में स्टीविया, रंग और कृत्रिम फ्लेवर मिलाए जाते हैं। FIRA जापानी-ग्रेड रेज़िस्टेंट डेक्सट्रिन का उपयोग करता है जो साफ़ पानी में पूरी तरह घुल जाता है।',
      tableKicker: 'FSSAI फ़ॉर्म्यूलेशन तालिका',
      tableTitle: 'पोषण संबंधी जानकारी',
      standardServe: 'मानक सर्विंग',
      paramCol: 'पोषक तत्व',
      per100Col: 'प्रति 100ml',
      per500Col: 'प्रति 500ml बोतल',
      advisoryLabel: 'सलाह:',
      advisoryText:
        'अधिक सेवन से हल्के दस्त हो सकते हैं। अनुशंसित मात्रा प्रतिदिन 1 बोतल (500ml) है। यदि गर्भवती हों या दवा ले रहे हों तो डॉक्टर से परामर्श करें।',
    },
    whyFibre: {
      kicker: 'पोषण का अंतर',
      title: '90% शहरी भारतीय अपनी ज़रूरत से आधा फ़ाइबर भी नहीं लेते।',
      subtitle:
        'पॉलिश किए गए अनाज, व्यस्त दिनचर्या और बाहर के खाने ने ज़रूरी फ़ाइबर कम कर दिया है।',
    },
    origin: {
      kicker: 'प्रेरणा और उद्गम',
      titleLine1: 'टोक्यो की टोकुहो संस्कृति से प्रेरित।',
      titleLine2: 'भारतीय थाली के लिए तैयार।',
    },
    traction: {
      kicker: 'प्री-लॉन्च मांग',
      title: 'जल्द आ रहा है अहमदाबाद, मुंबई, बेंगलुरु और दिल्ली एनसीआर में।',
      subtitle: 'शहरी स्वास्थ्य प्रेमी बैच #01 प्राथमिकता डिस्पैच के लिए पहले ही जुड़ चुके हैं।',
    },
    waitlist: {
      kicker: 'प्राथमिकता बैच एक्सेस',
      title: 'FIRA वेटलिस्ट में जुड़ें',
      perk: 'अर्ली एक्सेस + फ़्री 3-दिन ट्रायल पैक',
      subtitle:
        'पहला प्रोडक्शन बैच तैयार होते ही प्राथमिकता डिस्पैच के लिए साइन अप करें। कोई स्पैम नहीं।',
      submit: 'वेटलिस्ट आरक्षण की पुष्टि करें',
      successTitle: 'आप VIP सूची में जुड़ चुके हैं!',
      successDesc:
        'आपका निमंत्रण और 3-दिन का निःशुल्क सैंपल पास कतार में है। आपके शहर में डिलीवरी शुरू होते ही हम सूचना देंगे।',
    },
    faq: {
      kicker: 'तथ्य और स्पष्टीकरण',
      title: 'अक्सर पूछे जाने वाले प्रश्न',
      subtitle: 'सीधे तथ्य, कोई अतिशयोक्ति या चिकित्सा शॉर्टकट नहीं।',
    },
    footer: {
      tagline: 'आपका रोज़मर्रा का पानी, बेहतर रूप में। आधुनिक शहरी संतुलन के लिए हाइड्रेशन।',
      quickLinks: 'त्वरित लिंक',
      follow: 'फ़ॉलो करें',
      copyright: '© 2025 FIRA बेवरेजेज प्राइवेट लिमिटेड। सर्वाधिकार सुरक्षित।',
    },
  },
};
