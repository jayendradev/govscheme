import type { Locale } from "@/lib/locale";
import { SITE_NAME } from "@/lib/site";

export type Copy = {
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  ogLocale: string;
  nav: [string, string, string, string];
  mainNav: string;
  search: string;
  searchPlaceholder: string;
  menu: string;
  language: string;
  homeTitle: string;
  homeLead: (date: string) => string;
  selectedLabel: string;
  currentEvents: {
    heading: string;
    items: { title: string; note: string; href: string }[];
  };
  majorSchemes: {
    heading: string;
    items: { title: string; note: string; href: string }[];
  };
  centralPill: (category: string) => string;
  exams: string;
  allExams: string;
  centralSchemes: string;
  seeAll: string;
  stateSchemes: string;
  chooseState: string;
  examSection: string;
  topicsAndStates: string;
  disclaimer: string;
  footer: string;
  about: string;
  policy: string;
  contact: string;
  center: string;
  centralGov: string;
  centralKicker: string;
  centralLead: (count: number) => string;
  centralDescription: string;
  statesKicker: string;
  statesLead: string;
  statesDescription: string;
  stateTitle: (name: string) => string;
  stateDescription: (name: string) => string;
  stateMissing: (name: string) => string;
  seeCentral: string;
  stateFallbackTitle: string;
  benefits: string;
  eligibility: string;
  documents: string;
  howToApply: string;
  overview: string;
  caution: string;
  faq: string;
  readGuide: string;
  guideKicker: string;
  estimateAmount: string;
  estimateResult: string;
  estimateNote: string;
  homeAboutTitle: string;
  homeAbout: string;
  homeFaq: { q: string; a: string }[];
  officialPortal: (name: string) => string;
  relatedSchemes: string;
  reviewed: string;
  centralScheme: string;
  stateScheme: string;
  schemeFallback: string;
  examKicker: string;
  examTitle: string;
  examLead: string;
  examDescription: string;
  examFallback: string;
  education: string;
  ageRules: string;
  pattern: string;
  officialSite: (name: string) => string;
  relatedExams: string;
  categoryTitle: (name: string) => string;
  categoryDescription: (name: string) => string;
  categoryEmpty: string;
  topicFallback: string;
  homeCrumb: string;
  back: string;
  searchTitle: string;
  searchDescription: string;
  searchWord: string;
  searchPlaceholderPage: string;
  searchPrompt: string;
  searchCount: (query: string, schemes: number, exams: number) => string;
  searchEmpty: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutLead: string;
  aboutSections: { heading: string; body: string }[];
  policyTitle: string;
  policyDescription: string;
  policyDate: string;
  policySections: { heading: string; body: string }[];
  corrections: string;
  policyFixBefore: string;
  policyFixAfter: string;
  contactTitle: string;
  contactDescription: string;
  contactLead: string;
  emailLabel: string;
  name: string;
  message: string;
  openEmail: string;
  terms: string;
  termsTitle: string;
  termsDescription: string;
  termsDate: string;
  termsSections: { heading: string; body: string }[];
  termsContactBefore: string;
  notFoundTitle: string;
  notFoundBody: string;
  homePage: string;
};

const hi: Copy = {
  tagline: "केंद्र और राज्य की सरकारी योजनाएँ, पात्रता और उनका लाभ कैसे लें",
  metaTitle: `${SITE_NAME} — पात्रता और लाभ कैसे लें`,
  metaDescription:
    "केंद्र और राज्य की सरकारी योजनाएँ, पात्रता और उनका लाभ कैसे लें। हर पृष्ठ आधिकारिक पोर्टल से जुड़ा है। राशि और शर्त वहीं जाँचें।",
  ogLocale: "hi_IN",
  nav: ["होम", "केंद्रीय योजनाएँ", "राज्य योजनाएँ", "परीक्षा"],
  mainNav: "मुख्य",
  search: "खोज",
  searchPlaceholder: "योजना या परीक्षा",
  menu: "मेनू",
  language: "भाषा",
  homeTitle: "केंद्र और राज्य की सरकारी योजनाएँ, पात्रता और उनका लाभ कैसे लें",
  homeLead: (date) =>
    `किसके लिए योजना है, लाभ क्या है, और वह कैसे लें। राशि और शर्त आधिकारिक पोर्टल पर जाँचें। समीक्षा ${date}।`,
  selectedLabel: "चयनित योजना और अभी के काम",
  currentEvents: {
    heading: "अभी चल रहा है",
    items: [
      {
        title: "परिसीमन एवं महिला आरक्षण विधेयक, 2026",
        note: "30 नवंबर 2026 को लोकसभा में पेश हुआ। अभी कानून नहीं बना है। लोकसभा और विधानसभा में महिलाओं के लिए एक-तिहाई सीटों का प्रस्ताव है।",
        href: "/yojana/delimitation-women-reservation-amendment-bill-2026/",
      },
      {
        title: "विशेष गहन पुनरीक्षण (SIR)",
        note: "आंध्र प्रदेश, हरियाणा, झारखंड, महाराष्ट्र, नागालैंड, तेलंगाना और दिल्ली में अंतिम सूची 22 दिसंबर 2026 की है। नाम मतदाता पोर्टल पर देखें।",
        href: "/yojana/vishesh-gahan-punarikshan/",
      },
      {
        title: "जनगणना 2027",
        note: "गोवा, पंजाब, उत्तर प्रदेश और उत्तराखंड के गैर-बर्फीले इलाकों में घर-घर गणना 1 दिसंबर 2026 से 4 जनवरी 2027 तक है। अन्य राज्यों में स्व-गणना 10 से 24 जनवरी 2027 है।",
        href: "/yojana/janganna-2027/",
      },
      {
        title: "पीएम-किसान, 24वीं किस्त",
        note: "30 अक्टूबर 2026 को ₹2,000 की किस्त जारी हुई। ई-केवाईसी जरूरी है। स्थिति योजना पृष्ठ पर दिए पोर्टल से देखें।",
        href: "/yojana/pm-kisan/",
      },
    ],
  },
  majorSchemes: {
    heading: "हाल की बड़ी योजनाएँ",
    items: [
      {
        title: "पीएम विकसित भारत रोजगार योजना",
        note: "₹99,446 करोड़ के परिव्यय से दो साल में 3.5 करोड़ से अधिक नौकरियों को प्रोत्साहन। नई नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच बनी हो।",
        href: "/yojana/pm-viksit-bharat-rozgar/",
      },
      {
        title: "पीएम-सेतु",
        note: "1,000 सरकारी आईटीआई के उन्नयन के लिए ₹60,000 करोड़। इनमें 200 हब और 800 स्पोक आईटीआई हैं।",
        href: "/yojana/pm-setu/",
      },
      {
        title: "पीएमएवाई-शहरी 2.0",
        note: "पाँच साल में 1 करोड़ शहरी परिवारों को मकान बनाने, खरीदने या किराए पर लेने की सहायता।",
        href: "/yojana/pmay-urban/",
      },
      {
        title: "पीएम सूर्य घर: मुफ्त बिजली योजना",
        note: "1 करोड़ घरों की छत पर सोलर। योजना का परिव्यय ₹75,021 करोड़ है।",
        href: "/yojana/pm-surya-ghar/",
      },
      {
        title: "टीडीआईपी",
        note: "दूरसंचार मानक, स्वदेशी नवाचार और 6G के लिए 2026 से 2031 तक ₹203 करोड़ का परिव्यय।",
        href: "/yojana/tdip/",
      },
      {
        title: "आईटी हार्डवेयर पीएलआई 2.0 और कंपोनेंट निर्माण",
        note: "आईटी हार्डवेयर पीएलआई 2.0 का परिव्यय ₹17,000 करोड़ है। इलेक्ट्रॉनिक्स कंपोनेंट निर्माण योजना का परिव्यय ₹22,919 करोड़ है। दोनों इलेक्ट्रॉनिक्स मंत्रालय की हैं।",
        href: "/yojana/it-hardware-pli/",
      },
      {
        title: "पीएम विश्वकर्मा",
        note: "पारंपरिक कारीगरों के लिए कौशल प्रशिक्षण, टूलकिट और सहायता।",
        href: "/yojana/pm-vishwakarma/",
      },
    ],
  },
  centralPill: (category) => `केंद्रीय योजना · ${category}`,
  exams: "परीक्षा",
  allExams: "सभी परीक्षाएँ",
  centralSchemes: "केंद्रीय योजनाएँ",
  seeAll: "सभी देखें",
  stateSchemes: "राज्य योजनाएँ",
  chooseState: "राज्य चुनें",
  examSection: "आगामी प्रतियोगी परीक्षाएँ एवं परिणाम",
  topicsAndStates: "विषय और राज्य",
  disclaimer:
    "यह सामान्य जानकारी है, सरकारी आदेश नहीं। आवेदन, शुल्क या दस्तावेज़ जमा करने से पहले उसी पृष्ठ पर दिए आधिकारिक लिंक की अधिसूचना पढ़ें। यह साइट राशि या चयन का वादा नहीं करती।",
  footer:
    "किसी मंत्रालय की आधिकारिक वेबसाइट नहीं है। यहाँ दी जानकारी संक्षेप है। राशि, आयु, तिथि और पात्रता बदल सकती है। आवेदन केवल आधिकारिक पोर्टल पर करें।",
  about: "हमारे बारे में",
  policy: "संपादकीय नीति",
  contact: "संपर्क",
  center: "केंद्र",
  centralGov: "केंद्र सरकार",
  centralKicker: "केंद्र सरकार",
  centralLead: (count) =>
    `${count} योजनाएँ। लाभ, पात्रता और आवेदन का रास्ता संक्षेप में है। अंतिम शर्त मंत्रालय की वेबसाइट पर पढ़ें।`,
  centralDescription: "केंद्र सरकार की प्रमुख योजनाओं का हिंदी संक्षेप और आधिकारिक पोर्टल।",
  statesKicker: "राज्य और केंद्रशासित प्रदेश",
  statesLead:
    "जिन राज्यों पर योजना जुड़ी है, उनका नाम हरा घेरा दिखाता है। बाकी राज्यों की सूची तैयार है, योजना अगले अपडेट में जुड़ेगी। केंद्रीय योजनाएँ लगभग हर राज्य में अलग से चलती हैं।",
  statesDescription: "राज्य सरकारों की प्रमुख योजनाएँ, हिंदी संक्षेप और आधिकारिक लिंक।",
  stateTitle: (name) => `${name} की योजनाएँ`,
  stateDescription: (name) => `${name} सरकार की योजनाओं का संक्षेप।`,
  stateMissing: (name) =>
    `${name} की अलग राज्य योजना अभी इस सूची में नहीं है। केंद्र की योजनाएँ यहाँ भी लागू हो सकती हैं।`,
  seeCentral: "केंद्रीय योजनाएँ देखें",
  stateFallbackTitle: "राज्य",
  benefits: "लाभ",
  eligibility: "पात्रता",
  documents: "दस्तावेज़",
  howToApply: "आवेदन कैसे करें",
  overview: "एक नज़र में",
  caution: "आवेदन से पहले",
  faq: "अक्सर पूछे जाने वाले सवाल",
  readGuide: "पूरी जानकारी पढ़ें",
  guideKicker: "विस्तृत गाइड",
  estimateAmount: "बैंक ऋण की राशि (₹)",
  estimateResult: "अनुमानित अनुदान",
  estimateNote:
    "यह केवल हिसाब का उदाहरण है। असली अनुदान बैंक द्वारा दी गई ऋण राशि, पात्रता, संपत्ति की जाँच और जिले के आदेश पर निर्भर करता है।",
  homeAboutTitle: "इस साइट पर क्या है",
  homeAbout:
    "हर योजना का लेख लाभ, पात्रता, दस्तावेज़ और आवेदन का रास्ता बताता है, और आधिकारिक पोर्टल से जुड़ा रहता है। आवेदन, शुल्क या दस्तावेज़ केवल उसी आधिकारिक पते पर जमा करें। राशि, आयु और तारीख विभाग बदल सकता है।",
  homeFaq: [
    {
      q: "क्या यह किसी मंत्रालय की वेबसाइट है?",
      a: "नहीं। यह एक निजी सूचना साइट है। योजना की अंतिम शर्त संबंधित विभाग के पोर्टल या कार्यालय पर पढ़ें।",
    },
    {
      q: "राशि और तारीख कहाँ पक्की करें?",
      a: "उसी योजना के पृष्ठ पर दिए आधिकारिक लिंक पर। यहाँ लिखी राशि प्रकाशित नियम का संक्षेप है।",
    },
    {
      q: "हिंदी लेख अंग्रेज़ी और मराठी में कैसे खुलता है?",
      a: "हिंदी पता बिना उपसर्ग के है। अंग्रेज़ी के लिए पते के आगे /en/ और मराठी के लिए /mr/ लगता है। तीनों पते खोज इंजन के लिए अलग हैं।",
    },
    {
      q: "क्या आवेदन इसी साइट पर होता है?",
      a: "नहीं। फॉर्म, शुल्क और दस्तावेज़ विभाग के पोर्टल या बताए गए कार्यालय में जाते हैं। किसी एजेंट को अनुदान दिलाने के नाम पर पैसे न दें।",
    },
  ],
  officialPortal: (name) => `आधिकारिक पोर्टल: ${name}`,
  relatedSchemes: "इसी विषय की और योजनाएँ",
  reviewed: "समीक्षा",
  centralScheme: "केंद्रीय योजना",
  stateScheme: "राज्य योजना",
  schemeFallback: "योजना",
  examKicker: "भर्ती और प्रवेश",
  examTitle: "आगामी प्रतियोगी परीक्षाएँ एवं परिणाम",
  examLead:
    "ये चालू विज्ञप्ति की तारीखें नहीं हैं। हर परीक्षा का स्वरूप, पढ़ाई और आयोग की आधिकारिक वेबसाइट यहाँ है। फॉर्म भरने से पहले उसी वर्ष की अधिसूचना पढ़ें।",
  examDescription:
    "यूपीएससी, एसएससी, बैंकिंग, रेलवे, शिक्षक पात्रता और प्रवेश परीक्षाओं का संक्षेप, आधिकारिक परिणाम पृष्ठ के साथ।",
  examFallback: "परीक्षा",
  education: "शैक्षणिक योग्यता",
  ageRules: "आयु और शर्तें",
  pattern: "परीक्षा का स्वरूप",
  officialSite: (name) => `आधिकारिक साइट: ${name}`,
  relatedExams: "इसी श्रेणी की परीक्षाएँ",
  categoryTitle: (name) => `${name} की योजनाएँ`,
  categoryDescription: (name) => `${name} से जुड़ी केंद्र और राज्य योजनाएँ।`,
  categoryEmpty: "इस विषय पर अभी कोई योजना सूची में नहीं है।",
  topicFallback: "विषय",
  homeCrumb: "होम",
  back: "← वापस",
  searchTitle: "खोज",
  searchDescription: `${SITE_NAME} पर योजना या परीक्षा खोजें।`,
  searchWord: "खोज शब्द",
  searchPlaceholderPage: "जैसे किसान, नीट, लाडकी बहिण",
  searchPrompt: "योजना का नाम, राज्य, मंत्रालय या परीक्षा लिखें।",
  searchCount: (query, schemes, exams) => `“${query}” के लिए ${schemes} योजनाएँ और ${exams} परीक्षाएँ।`,
  searchEmpty: "कोई परिणाम नहीं मिला। दूसरे शब्द आज़माएँ, या आधिकारिक पोर्टल देखें।",
  aboutTitle: "हमारे बारे में",
  aboutDescription: `${SITE_NAME} केंद्र और राज्य की योजनाओं की पात्रता और लाभ कैसे लें, यह संक्षेप में बताती है।`,
  aboutLead: `${SITE_NAME} बताती है कि योजना किसके लिए है, लाभ क्या है, और वह कैसे लें। आधिकारिक पोर्टल का लिंक हर पृष्ठ पर है।`,
  aboutSections: [
    {
      heading: "हम क्या लिखते हैं",
      body: "हर पृष्ठ मूल लेख है: लाभ, पात्रता, दस्तावेज़ और आवेदन के चरण। समाचार एजेंसी की कॉपी यहाँ नहीं चिपकाई जाती। परीक्षा पृष्ठ विज्ञप्ति की तारीख नहीं छापते, क्योंकि तिथि आयोग बदलता है।",
    },
    {
      heading: "हम क्या नहीं हैं",
      body: `${SITE_NAME} कोई मंत्रालय, आयोग या बैंक नहीं है। यहाँ का लेख कानूनी, वित्तीय या भर्ती सलाह नहीं है। आवेदन, शुल्क और दस्तावेज़ केवल आधिकारिक वेबसाइट पर जमा करें।`,
    },
    {
      heading: "तकनीक",
      body: "साइट Next.js, React और TypeScript पर है, Bootstrap के साथ। सामग्री Django और Django REST Framework से भी परोसी जा सकती है, ताकि संपादक योजना जोड़ सकें।",
    },
    {
      heading: "भाषा",
      body: "लेख हिंदी में लिखा जाता है। अंग्रेज़ी और मराठी उसी लेख से बनती हैं। राशि और शर्त के लिए आधिकारिक पोर्टल अंतिम है।",
    },
  ],
  policyTitle: "संपादकीय नीति",
  policyDescription: `${SITE_NAME} योजना और परीक्षा की जानकारी कैसे चुनती और सुधारती है।`,
  policyDate: "लागू तिथि: 19 नवंबर 2026",
  policySections: [
    {
      heading: "स्रोत",
      body: "राशि, आयु, दस्तावेज़ और आवेदन का रास्ता सरकारी पोर्टल, विभाग के पृष्ठ या परीक्षा आयोग की साइट से मिलाया जाता है। हर योजना और परीक्षा पर वही लिंक दिया जाता है।",
    },
    {
      heading: "सीमा",
      body: "लेख वयस्क पाठक के लिए सामान्य जानकारी है। यह पात्रता का प्रमाण नहीं है। राज्य सूची में नाम न होना, या पोर्टल पर अलग नियम होना, विभाग का निर्णय है।",
    },
    {
      heading: "विज्ञापन",
      body: "यदि आगे कोई प्रायोजित ब्लॉक आए, तो वह लेख से अलग चिह्नित होगा। विज्ञापन यह तय नहीं करेगा कि किस योजना का लाभ कैसे लिखा जाए।",
    },
  ],
  corrections: "सुधार",
  policyFixBefore: "गलत राशि, टूटा लिंक या बदला नियम दिखे तो पृष्ठ का पता और आधिकारिक लिंक भेजें:",
  policyFixAfter:
    "। छोटे सुधार पृष्ठ पर कर दिए जाते हैं। यदि गलत पंक्ति से कोई गलत कार्यालय पहुँच सकता था, तो पृष्ठ पर सुधार का नोट जोड़ा जाता है।",
  contactTitle: "संपर्क",
  contactDescription: `${SITE_NAME} पर सुधार या प्रश्न भेजें।`,
  contactLead: `${SITE_NAME} पर किसी योजना या परीक्षा की गलती के लिए ईमेल करें। आधिकारिक आवेदन इस पते पर न भेजें। आवेदन उसी मंत्रालय या आयोग की साइट पर होता है।`,
  emailLabel: "ईमेल",
  name: "नाम",
  message: "संदेश",
  openEmail: "ईमेल खोलें",
  terms: "नियम और शर्तें",
  termsTitle: "नियम और शर्तें",
  termsDescription: `${SITE_NAME} का उपयोग करने के नियम। यह साइट किसी मंत्रालय की वेबसाइट नहीं है।`,
  termsDate: "लागू तिथि: 1 दिसंबर 2026",
  termsSections: [
    {
      heading: "सहमति",
      body: `इस वेबसाइट को खोलने या पढ़ने से आप ये नियम मानते हैं। यदि कोई नियम स्वीकार नहीं है, तो ${SITE_NAME} का उपयोग न करें।`,
    },
    {
      heading: "हम कौन हैं",
      body: `${SITE_NAME} एक निजी सूचना साइट है। यहाँ केंद्र और राज्य की योजनाओं और परीक्षाओं के लेख हैं, सरल भाषा में। यह किसी मंत्रालय, विभाग या आयोग की वेबसाइट नहीं है, और किसी सरकारी कार्यालय से संबद्ध या अनुमोदित नहीं है।`,
    },
    {
      heading: "केवल जानकारी",
      body: "लेख सामान्य जानकारी के लिए हैं। राशि, आयु, पात्रता, तारीख और आवेदन का तरीका विभाग बिना सूचना के बदल सकता है। फॉर्म भरने या दस्तावेज़ जमा करने से पहले उसी पृष्ठ पर दिए आधिकारिक पोर्टल की अधिसूचना पढ़ें।",
    },
    {
      heading: "सलाह नहीं",
      body: "यहाँ का लेख कानूनी, वित्तीय, भर्ती या आधिकारिक सलाह नहीं है। इस जानकारी पर किया गया कोई काम आपकी अपनी जिम्मेदारी है।",
    },
    {
      heading: "पाठक की जिम्मेदारी",
      body: "साइट का उपयोग केवल वैध काम के लिए करें। लेख को बिना अनुमति कॉपी या दोबारा प्रकाशित न करें। साइट को नुकसान पहुँचाने, हैक करने या सेवा रोकने की कोशिश न करें।",
    },
    {
      heading: "लेख पर अधिकार",
      body: "जब तक अलग से न लिखा हो, इस साइट के लेख, पाठ और डिज़ाइन इस वेबसाइट के हैं। व्यक्तिगत पढ़ने के लिए पृष्ठ खोल सकते हैं और लिंक साझा कर सकते हैं। बिना लिखित अनुमति पूरा लेख दोबारा छापना मना है।",
    },
    {
      heading: "बाहरी लिंक",
      body: "योजना और परीक्षा के पृष्ठ आधिकारिक पोर्टल से जुड़े रहते हैं। उन साइटों की सामग्री, गोपनीयता और उपलब्धता हमारे नियंत्रण में नहीं है। वहाँ जाना आपके अपने विवेक पर है। आवेदन, शुल्क और दस्तावेज़ केवल उसी आधिकारिक पते पर जमा करें।",
    },
    {
      heading: "साइट का खुलना",
      body: "हम साइट को खुला रखने की कोशिश करते हैं। रखरखाव या तकनीकी रुकावट से पृष्ठ कुछ समय के लिए बंद रह सकता है। निर्बाध पहुँच का वादा नहीं है।",
    },
    {
      heading: "दायित्व की सीमा",
      body: "कानून जिस सीमा तक अनुमति दे, इस साइट के उपयोग या यहाँ लिखी जानकारी पर भरोसा करने से हुई प्रत्यक्ष या अप्रत्यक्ष हानि के लिए साइट उत्तरदायी नहीं है। आवेदन से पहले आधिकारिक सूचना स्वयं जाँचें।",
    },
    {
      heading: "नियमों में बदलाव",
      body: "ये नियम बिना पूर्व सूचना के बदले जा सकते हैं। नया पाठ इस पृष्ठ पर आने के साथ लागू होगा।",
    },
    {
      heading: "कानून",
      body: "ये नियम भारत के कानून के अनुसार पढ़े जाएँगे। इस साइट के उपयोग से जुड़ा विवाद भारत के उपयुक्त न्यायालय के क्षेत्र में होगा।",
    },
  ],
  termsContactBefore: "इन नियमों पर प्रश्न हो तो लिखें:",
  notFoundTitle: "पृष्ठ नहीं मिला",
  notFoundBody: `यह पता ${SITE_NAME} पर नहीं है। खोज खोलें, या मुखपृष्ठ पर लौटें।`,
  homePage: "मुखपृष्ठ",
};

const en: Copy = {
  tagline: "Central and state government schemes, eligibility and how to get the benefit",
  metaTitle: `${SITE_NAME} — eligibility and how to get the benefit`,
  metaDescription:
    "Central and state government schemes, eligibility and how to get the benefit. Every page links to the official portal. Check the amount and the conditions there.",
  ogLocale: "en_IN",
  nav: ["Home", "Central", "States", "Exams"],
  mainNav: "Main",
  search: "Search",
  searchPlaceholder: "Scheme or exam",
  menu: "Menu",
  language: "Language",
  homeTitle: "Central and state government schemes, eligibility and how to get the benefit",
  homeLead: (date) =>
    `Who a scheme is for, what the benefit is, and how to get it. Check the amount and the conditions on the official portal. Reviewed ${date}.`,
  selectedLabel: "Selected scheme and what is on now",
  currentEvents: {
    heading: "On now",
    items: [
      {
        title: "Delimitation and Women’s Reservation Bills, 2026",
        note: "Introduced in the Lok Sabha on 30 November 2026. Not law yet. The proposal is one-third of Lok Sabha and assembly seats for women.",
        href: "/yojana/delimitation-women-reservation-amendment-bill-2026/",
      },
      {
        title: "Special Intensive Revision (SIR)",
        note: "In Andhra Pradesh, Haryana, Jharkhand, Maharashtra, Nagaland, Telangana and Delhi the final roll is dated 22 December 2026. Check your name on the voter portal.",
        href: "/yojana/vishesh-gahan-punarikshan/",
      },
      {
        title: "Census 2027",
        note: "In Goa, Punjab, Uttar Pradesh and the non-snowbound areas of Uttarakhand the house-to-house count runs from 1 December 2026 to 4 January 2027. Elsewhere, self-enumeration is from 10 to 24 January 2027.",
        href: "/yojana/janganna-2027/",
      },
      {
        title: "PM-KISAN, 24th instalment",
        note: "The ₹2,000 instalment was released on 30 October 2026. e-KYC is required. Check the status on the portal linked from the scheme page.",
        href: "/yojana/pm-kisan/",
      },
    ],
  },
  majorSchemes: {
    heading: "Recent major schemes",
    items: [
      {
        title: "PM Viksit Bharat Rozgar Yojana",
        note: "An outlay of ₹99,446 crore to incentivise more than 3.5 crore jobs over two years. The job must be created between 1 August 2025 and 31 July 2027.",
        href: "/yojana/pm-viksit-bharat-rozgar/",
      },
      {
        title: "PM-SETU",
        note: "₹60,000 crore to upgrade 1,000 government ITIs, as 200 hub ITIs and 800 spoke ITIs.",
        href: "/yojana/pm-setu/",
      },
      {
        title: "PMAY-Urban 2.0",
        note: "Help for 1 crore urban families to build, buy or rent a house over five years.",
        href: "/yojana/pmay-urban/",
      },
      {
        title: "PM Surya Ghar: Muft Bijli Yojana",
        note: "Rooftop solar for 1 crore households. The outlay is ₹75,021 crore.",
        href: "/yojana/pm-surya-ghar/",
      },
      {
        title: "TDIP",
        note: "₹203 crore for 2026–31 for telecom standards, indigenous innovation and 6G.",
        href: "/yojana/tdip/",
      },
      {
        title: "IT hardware PLI 2.0 and component manufacturing",
        note: "PLI 2.0 for IT hardware has an outlay of ₹17,000 crore. The Electronics Component Manufacturing Scheme has an outlay of ₹22,919 crore. Both are with MeitY.",
        href: "/yojana/it-hardware-pli/",
      },
      {
        title: "PM Vishwakarma",
        note: "Skill training, a toolkit and support for traditional artisans.",
        href: "/yojana/pm-vishwakarma/",
      },
    ],
  },
  centralPill: (category) => `Central scheme · ${category}`,
  exams: "Exams",
  allExams: "All exams",
  centralSchemes: "Central schemes",
  seeAll: "See all",
  stateSchemes: "State schemes",
  chooseState: "Choose a state",
  examSection: "Upcoming competitive exams and results",
  topicsAndStates: "Topics and states",
  disclaimer:
    "This is general information, not a government order. Before you apply, pay a fee, or submit documents, read the notification on the official link given on that page. This site does not promise an amount or a selection.",
  footer:
    "is not an official website of any ministry. The information here is a summary. Amounts, age, dates and eligibility can change. Apply only on the official portal.",
  about: "About",
  policy: "Editorial policy",
  contact: "Contact",
  center: "Centre",
  centralGov: "Central government",
  centralKicker: "Central government",
  centralLead: (count) =>
    `${count} schemes. Benefits, eligibility and the way to apply are summarised. Read the final conditions on the ministry website.`,
  centralDescription: "Short accounts of major central government schemes, with the official portal.",
  statesKicker: "States and union territories",
  statesLead:
    "States that already have a scheme here are marked with a green ring. The other states are listed, and a scheme will be added in a later update. Central schemes run separately in almost every state.",
  statesDescription: "Major state government schemes, with a short account and the official link.",
  stateTitle: (name) => `${name} schemes`,
  stateDescription: (name) => `A short account of ${name} government schemes.`,
  stateMissing: (name) =>
    `A separate state scheme for ${name} is not in this list yet. Central schemes may still apply there.`,
  seeCentral: "See central schemes",
  stateFallbackTitle: "State",
  benefits: "Benefits",
  eligibility: "Eligibility",
  documents: "Documents",
  howToApply: "How to apply",
  overview: "At a glance",
  caution: "Before you apply",
  faq: "Questions readers ask",
  readGuide: "Read the full guide",
  guideKicker: "In-depth guide",
  estimateAmount: "Bank loan amount (₹)",
  estimateResult: "Estimated grant",
  estimateNote:
    "This is only a worked example. The real grant depends on the loan the bank disburses, eligibility, a check that the asset exists, and the district order.",
  homeAboutTitle: "What this site carries",
  homeAbout:
    "Each scheme page sets out the benefit, eligibility, documents and the way to apply, and links to the official portal. Submit an application, a fee or documents only at that official address. A department can change an amount, an age limit or a date.",
  homeFaq: [
    {
      q: "Is this a ministry website?",
      a: "No. This is a private information site. Read the final condition on the department’s portal or at its office.",
    },
    {
      q: "Where should an amount or a date be confirmed?",
      a: "On the official link given on that scheme’s page. An amount written here is a summary of a published rule.",
    },
    {
      q: "How does a Hindi article open in English or Marathi?",
      a: "The Hindi address has no prefix. English adds /en/ and Marathi adds /mr/. The three addresses are separate for search engines.",
    },
    {
      q: "Can I apply on this site?",
      a: "No. The form, the fee and the documents go to the department’s portal or to the office named on the page. Do not pay an agent who offers to arrange a grant.",
    },
  ],
  officialPortal: (name) => `Official portal: ${name}`,
  relatedSchemes: "More schemes on this topic",
  reviewed: "Reviewed",
  centralScheme: "Central scheme",
  stateScheme: "State scheme",
  schemeFallback: "Scheme",
  examKicker: "Recruitment and admission",
  examTitle: "Upcoming competitive exams and results",
  examLead:
    "These are not the dates of a live notification. Each exam’s pattern, required study and the commission’s official website are here. Read that year’s notification before you fill the form.",
  examDescription:
    "Short accounts of UPSC, SSC, banking, railway, teacher eligibility and entrance exams, with the official result page.",
  examFallback: "Exam",
  education: "Education",
  ageRules: "Age and conditions",
  pattern: "Exam pattern",
  officialSite: (name) => `Official site: ${name}`,
  relatedExams: "Exams in this group",
  categoryTitle: (name) => `${name} schemes`,
  categoryDescription: (name) => `Central and state schemes linked to ${name}.`,
  categoryEmpty: "No scheme is listed on this topic yet.",
  topicFallback: "Topic",
  homeCrumb: "Home",
  back: "← Back",
  searchTitle: "Search",
  searchDescription: `Search schemes or exams on ${SITE_NAME}.`,
  searchWord: "Search words",
  searchPlaceholderPage: "Try farmer, NEET, Ladki Bahin",
  searchPrompt: "Type a scheme name, state, ministry or exam.",
  searchCount: (query, schemes, exams) => `${schemes} schemes and ${exams} exams for “${query}”.`,
  searchEmpty: "Nothing matched. Try other words, or check the official portal.",
  aboutTitle: "About",
  aboutDescription: `${SITE_NAME} explains, in short, the eligibility of central and state schemes and how to get the benefit.`,
  aboutLead: `${SITE_NAME} says who a scheme is for, what the benefit is, and how to get it. Every page links to the official portal.`,
  aboutSections: [
    {
      heading: "What we write",
      body: "Every page is an original article: benefits, eligibility, documents and the steps to apply. A news-agency copy is not pasted here. Exam pages do not print notification dates, because the commission changes those dates.",
    },
    {
      heading: "What we are not",
      body: `${SITE_NAME} is not a ministry, a commission or a bank. An article here is not legal, financial or recruitment advice. Submit an application, a fee and documents only on the official website.`,
    },
    {
      heading: "Technology",
      body: "The site runs on Next.js, React and TypeScript, with Bootstrap. The same material can also be served from Django and the Django REST Framework, so an editor can add a scheme.",
    },
    {
      heading: "Language",
      body: "The article is written in Hindi. English and Marathi are served from that same article. For an amount or a condition, the official portal is final.",
    },
  ],
  policyTitle: "Editorial policy",
  policyDescription: `How ${SITE_NAME} chooses and corrects scheme and exam information.`,
  policyDate: "Effective date: 19 November 2026",
  policySections: [
    {
      heading: "Sources",
      body: "Amounts, age, documents and the path to apply are matched with a government portal, a department page, or an exam commission’s site. That same link is given on every scheme and exam.",
    },
    {
      heading: "Limits",
      body: "An article is general information for an adult reader. It is not proof of eligibility. A name missing from a state list, or a different rule on the portal, is the department’s decision.",
    },
    {
      heading: "Advertising",
      body: "If a sponsored block is added later, it will be marked apart from the article. An advertisement will not decide how a scheme’s benefit is written.",
    },
  ],
  corrections: "Corrections",
  policyFixBefore: "If you see a wrong amount, a broken link, or a changed rule, send the page address and the official link:",
  policyFixAfter:
    ". Small corrections are made on the page. If a wrong line could have sent someone to the wrong office, a note of the correction is added on the page.",
  contactTitle: "Contact",
  contactDescription: `Send a correction or a question to ${SITE_NAME}.`,
  contactLead: `Email ${SITE_NAME} about a mistake in a scheme or an exam. Do not send an official application to this address. An application goes to that ministry or commission’s site.`,
  emailLabel: "Email",
  name: "Name",
  message: "Message",
  openEmail: "Open email",
  terms: "Terms",
  termsTitle: "Terms and conditions",
  termsDescription: `The rules for using ${SITE_NAME}. This site is not a ministry website.`,
  termsDate: "Effective date: 1 December 2026",
  termsSections: [
    {
      heading: "Agreement",
      body: `By opening or reading this website you accept these terms. If you do not accept a term, do not use ${SITE_NAME}.`,
    },
    {
      heading: "Who we are",
      body: `${SITE_NAME} is a private information site. It publishes articles on central and state schemes and on examinations, in plain language. It is not the website of a ministry, a department or a commission, and it is not affiliated with or endorsed by a government office.`,
    },
    {
      heading: "Information only",
      body: "The articles are general information. An amount, an age, eligibility, a date or the way to apply can change without notice. Before you submit a form or a document, read the notification on the official portal linked from that page.",
    },
    {
      heading: "Not advice",
      body: "An article here is not legal, financial, recruitment or official advice. Anything you do on the basis of this information is your own responsibility.",
    },
    {
      heading: "Your responsibilities",
      body: "Use the site only for a lawful purpose. Do not copy or republish an article without permission. Do not try to damage, hack or interrupt the site.",
    },
    {
      heading: "Rights in the articles",
      body: "Unless a page says otherwise, the articles, the text and the design of this website belong to this website. You may open a page for personal reading and you may share a link. Republishing a whole article without written permission is not allowed.",
    },
    {
      heading: "External links",
      body: "Scheme and exam pages link to official portals. The content, privacy practices and availability of those sites are outside our control. Opening them is your own choice. Submit an application, a fee or a document only at that official address.",
    },
    {
      heading: "Availability",
      body: "We try to keep the site open. Maintenance or a technical fault can take a page offline for a time. Uninterrupted access is not promised.",
    },
    {
      heading: "Limit of liability",
      body: "To the extent the law allows, the site is not liable for a direct or indirect loss from using the site or from relying on what is written here. Check the official notice yourself before you apply.",
    },
    {
      heading: "Changes",
      body: "These terms can change without advance notice. The new text applies when it is published on this page.",
    },
    {
      heading: "Law",
      body: "These terms are read under the law of India. A dispute about the use of this site falls within the jurisdiction of the appropriate courts in India.",
    },
  ],
  termsContactBefore: "For a question about these terms, write to:",
  notFoundTitle: "Page not found",
  notFoundBody: `This address is not on ${SITE_NAME}. Open search, or return to the home page.`,
  homePage: "Home page",
};

const mr: Copy = {
  tagline: "केंद्र आणि राज्याच्या सरकारी योजना, पात्रता आणि त्यांचा लाभ कसा घ्यावा",
  metaTitle: `${SITE_NAME} — पात्रता आणि लाभ कसा घ्यावा`,
  metaDescription:
    "केंद्र आणि राज्याच्या सरकारी योजना, पात्रता आणि त्यांचा लाभ कसा घ्यावा. प्रत्येक पान अधिकृत पोर्टलशी जोडलेले आहे. रक्कम आणि अटी तेथे तपासा.",
  ogLocale: "mr_IN",
  nav: ["मुख्यपृष्ठ", "केंद्रीय योजना", "राज्य योजना", "परीक्षा"],
  mainNav: "मुख्य",
  search: "शोधा",
  searchPlaceholder: "योजना किंवा परीक्षा",
  menu: "मेनू",
  language: "भाषा",
  homeTitle: "केंद्र आणि राज्याच्या सरकारी योजना, पात्रता आणि त्यांचा लाभ कसा घ्यावा",
  homeLead: (date) =>
    `योजना कोणासाठी आहे, लाभ काय आहे, आणि तो कसा घ्यावा. रक्कम आणि अटी अधिकृत पोर्टलवर तपासा. तपासणी ${date}.`,
  selectedLabel: "निवडक योजना आणि सध्या सुरू असलेले काम",
  currentEvents: {
    heading: "सध्या सुरू आहे",
    items: [
      {
        title: "परिसीमन आणि महिला आरक्षण विधेयक, 2026",
        note: "30 नोव्हेंबर 2026 रोजी लोकसभेत मांडले गेले. अद्याप कायदा नाही. लोकसभा आणि विधानसभांत महिलांसाठी एक-तृतीयांश जागांचा प्रस्ताव आहे.",
        href: "/yojana/delimitation-women-reservation-amendment-bill-2026/",
      },
      {
        title: "विशेष सघन पुनरीक्षण (SIR)",
        note: "आंध्र प्रदेश, हरियाणा, झारखंड, महाराष्ट्र, नागालँड, तेलंगणा आणि दिल्लीत अंतिम यादी 22 डिसेंबर 2026 ची आहे. नाव मतदार पोर्टलवर पाहा.",
        href: "/yojana/vishesh-gahan-punarikshan/",
      },
      {
        title: "जनगणना 2027",
        note: "गोवा, पंजाब, उत्तर प्रदेश आणि उत्तराखंडच्या बिगर-बर्फाच्छादित भागांत घरोघरी गणना 1 डिसेंबर 2026 ते 4 जानेवारी 2027 आहे. इतर राज्यांत स्व-गणना 10 ते 24 जानेवारी 2027 आहे.",
        href: "/yojana/janganna-2027/",
      },
      {
        title: "पीएम-किसान, 24 वा हप्ता",
        note: "30 ऑक्टोबर 2026 रोजी ₹2,000 चा हप्ता जारी झाला. ई-केवायसी आवश्यक आहे. स्थिती योजनेच्या पृष्ठावरील पोर्टलवर पाहा.",
        href: "/yojana/pm-kisan/",
      },
    ],
  },
  majorSchemes: {
    heading: "अलीकडील मोठ्या योजना",
    items: [
      {
        title: "पीएम विकसित भारत रोजगार योजना",
        note: "₹99,446 कोटींच्या तरतुदीतून दोन वर्षांत 3.5 कोटींहून अधिक नोकऱ्यांना प्रोत्साहन. नवीन नोकरी 1 ऑगस्ट 2025 ते 31 जुलै 2027 दरम्यान निर्माण झालेली असावी.",
        href: "/yojana/pm-viksit-bharat-rozgar/",
      },
      {
        title: "पीएम-सेतू",
        note: "1,000 सरकारी आयटीआयच्या उन्नतीसाठी ₹60,000 कोटी. यात 200 हब आणि 800 स्पोक आयटीआय आहेत.",
        href: "/yojana/pm-setu/",
      },
      {
        title: "पीएमएवाय-शहरी 2.0",
        note: "पाच वर्षांत 1 कोटी शहरी कुटुंबांना घर बांधण्यासाठी, खरेदीसाठी किंवा भाड्याने घेण्यासाठी मदत.",
        href: "/yojana/pmay-urban/",
      },
      {
        title: "पीएम सूर्य घर: मोफत वीज योजना",
        note: "1 कोटी घरांच्या छतावर सौर ऊर्जा. योजनेची तरतूद ₹75,021 कोटी आहे.",
        href: "/yojana/pm-surya-ghar/",
      },
      {
        title: "टीडीआयपी",
        note: "दूरसंचार मानके, स्वदेशी नावीन्य आणि 6G साठी 2026 ते 2031 पर्यंत ₹203 कोटींची तरतूद.",
        href: "/yojana/tdip/",
      },
      {
        title: "आयटी हार्डवेअर पीएलआय 2.0 आणि घटक निर्मिती",
        note: "आयटी हार्डवेअर पीएलआय 2.0 ची तरतूद ₹17,000 कोटी आहे. इलेक्ट्रॉनिक्स घटक निर्मिती योजनेची तरतूद ₹22,919 कोटी आहे. दोन्ही इलेक्ट्रॉनिक्स मंत्रालयाच्या आहेत.",
        href: "/yojana/it-hardware-pli/",
      },
      {
        title: "पीएम विश्वकर्मा",
        note: "पारंपरिक कारागिरांसाठी कौशल्य प्रशिक्षण, टूलकिट आणि मदत.",
        href: "/yojana/pm-vishwakarma/",
      },
    ],
  },
  centralPill: (category) => `केंद्रीय योजना · ${category}`,
  exams: "परीक्षा",
  allExams: "सर्व परीक्षा",
  centralSchemes: "केंद्रीय योजना",
  seeAll: "सर्व पहा",
  stateSchemes: "राज्य योजना",
  chooseState: "राज्य निवडा",
  examSection: "येणाऱ्या स्पर्धा परीक्षा आणि निकाल",
  topicsAndStates: "विषय आणि राज्ये",
  disclaimer:
    "ही सामान्य माहिती आहे, सरकारी आदेश नाही. अर्ज, शुल्क किंवा कागदपत्रे देण्यापूर्वी त्याच पानावरील अधिकृत दुव्याची अधिसूचना वाचा. ही साइट रक्कम किंवा निवडीचे वचन देत नाही.",
  footer:
    "कोणत्याही मंत्रालयाची अधिकृत वेबसाइट नाही. येथील माहिती संक्षेप आहे. रक्कम, वय, तारीख आणि पात्रता बदलू शकते. अर्ज फक्त अधिकृत पोर्टलवर करा.",
  about: "आमच्याबद्दल",
  policy: "संपादकीय धोरण",
  contact: "संपर्क",
  center: "केंद्र",
  centralGov: "केंद्र सरकार",
  centralKicker: "केंद्र सरकार",
  centralLead: (count) =>
    `${count} योजना. लाभ, पात्रता आणि अर्जाचा मार्ग संक्षेपात आहे. अंतिम अटी मंत्रालयाच्या वेबसाइटवर वाचा.`,
  centralDescription: "केंद्र सरकारच्या प्रमुख योजनांचा संक्षेप आणि अधिकृत पोर्टल.",
  statesKicker: "राज्ये आणि केंद्रशासित प्रदेश",
  statesLead:
    "ज्या राज्यांची योजना जोडलेली आहे, त्यांच्या नावाभोवती हिरवे वर्तुळ दिसते. बाकी राज्यांची यादी तयार आहे, योजना पुढच्या अद्यतनात जोडल्या जातील. केंद्रीय योजना जवळजवळ प्रत्येक राज्यात स्वतंत्रपणे चालतात.",
  statesDescription: "राज्य सरकारांच्या प्रमुख योजना, संक्षेप आणि अधिकृत दुवे.",
  stateTitle: (name) => `${name}च्या योजना`,
  stateDescription: (name) => `${name} सरकारच्या योजनांचा संक्षेप.`,
  stateMissing: (name) =>
    `${name}ची स्वतंत्र राज्य योजना अद्याप या यादीत नाही. केंद्रीय योजना तेथेही लागू असू शकतात.`,
  seeCentral: "केंद्रीय योजना पहा",
  stateFallbackTitle: "राज्य",
  benefits: "लाभ",
  eligibility: "पात्रता",
  documents: "कागदपत्रे",
  howToApply: "अर्ज कसा करावा",
  overview: "एका नजरेत",
  caution: "अर्ज करण्यापूर्वी",
  faq: "वारंवार विचारले जाणारे प्रश्न",
  readGuide: "संपूर्ण माहिती वाचा",
  guideKicker: "सविस्तर मार्गदर्शक",
  estimateAmount: "बँक कर्जाची रक्कम (₹)",
  estimateResult: "अंदाजित अनुदान",
  estimateNote:
    "ही केवळ हिशोबाची उदाहरणे आहे. खरे अनुदान बँकेने दिलेल्या कर्जावर, पात्रतेवर, मालमत्तेच्या तपासणीवर आणि जिल्ह्याच्या आदेशावर अवलंबून असते.",
  homeAboutTitle: "या साइटवर काय आहे",
  homeAbout:
    "प्रत्येक योजनेचा लेख लाभ, पात्रता, कागदपत्रे आणि अर्जाचा मार्ग सांगतो आणि अधिकृत पोर्टलशी जोडलेला असतो. अर्ज, शुल्क किंवा कागदपत्रे फक्त त्या अधिकृत पत्त्यावर द्या. रक्कम, वय आणि तारीख विभाग बदलू शकतो.",
  homeFaq: [
    {
      q: "ही एखाद्या मंत्रालयाची वेबसाइट आहे का?",
      a: "नाही. ही खाजगी माहिती साइट आहे. योजनेची अंतिम अट संबंधित विभागाच्या पोर्टलवर किंवा कार्यालयात वाचा.",
    },
    {
      q: "रक्कम आणि तारीख कुठे पक्की करावी?",
      a: "त्या योजनेच्या पानावर दिलेल्या अधिकृत दुव्यावर. येथे लिहिलेली रक्कम प्रसिद्ध नियमाचा संक्षेप आहे.",
    },
    {
      q: "हिंदी लेख इंग्रजी आणि मराठीत कसा उघडतो?",
      a: "हिंदी पत्त्यावर उपसर्ग नसतो. इंग्रजीसाठी पत्त्यापुढे /en/ आणि मराठीसाठी /mr/ लागतो. तीनही पत्ते शोध इंजिनसाठी वेगळे आहेत.",
    },
    {
      q: "अर्ज या साइटवर होतो का?",
      a: "नाही. फॉर्म, शुल्क आणि कागदपत्रे विभागाच्या पोर्टलवर किंवा सांगितलेल्या कार्यालयात जातात. अनुदान मिळवून देण्याच्या नावाखाली दलालाला पैसे देऊ नका.",
    },
  ],
  officialPortal: (name) => `अधिकृत पोर्टल: ${name}`,
  relatedSchemes: "याच विषयातील आणखी योजना",
  reviewed: "तपासणी",
  centralScheme: "केंद्रीय योजना",
  stateScheme: "राज्य योजना",
  schemeFallback: "योजना",
  examKicker: "भरती आणि प्रवेश",
  examTitle: "येणाऱ्या स्पर्धा परीक्षा आणि निकाल",
  examLead:
    "या चालू अधिसूचनेच्या तारखा नाहीत. प्रत्येक परीक्षेचे स्वरूप, अभ्यास आणि आयोगाची अधिकृत वेबसाइट येथे आहे. अर्ज भरण्यापूर्वी त्या वर्षीची अधिसूचना वाचा.",
  examDescription:
    "यूपीएससी, एसएससी, बँकिंग, रेल्वे, शिक्षक पात्रता आणि प्रवेश परीक्षांचा संक्षेप, अधिकृत निकाल पानासह.",
  examFallback: "परीक्षा",
  education: "शैक्षणिक अर्हता",
  ageRules: "वय आणि अटी",
  pattern: "परीक्षेचे स्वरूप",
  officialSite: (name) => `अधिकृत साइट: ${name}`,
  relatedExams: "याच गटातील परीक्षा",
  categoryTitle: (name) => `${name}च्या योजना`,
  categoryDescription: (name) => `${name}शी जोडलेल्या केंद्र आणि राज्य योजना.`,
  categoryEmpty: "या विषयावर अद्याप कोणतीही योजना यादीत नाही.",
  topicFallback: "विषय",
  homeCrumb: "मुख्यपृष्ठ",
  back: "← मागे",
  searchTitle: "शोध",
  searchDescription: `${SITE_NAME} वर योजना किंवा परीक्षा शोधा.`,
  searchWord: "शोध शब्द",
  searchPlaceholderPage: "जसे शेतकरी, नीट, लाडकी बहिण",
  searchPrompt: "योजनेचे नाव, राज्य, मंत्रालय किंवा परीक्षा लिहा.",
  searchCount: (query, schemes, exams) => `“${query}” साठी ${schemes} योजना आणि ${exams} परीक्षा.`,
  searchEmpty: "काही सापडले नाही. दुसरे शब्द वापरा, किंवा अधिकृत पोर्टल पाहा.",
  aboutTitle: "आमच्याबद्दल",
  aboutDescription: `${SITE_NAME} केंद्र आणि राज्य योजनांची पात्रता आणि लाभ कसा घ्यावा, हे थोडक्यात सांगते.`,
  aboutLead: `${SITE_NAME} सांगते की योजना कोणासाठी आहे, लाभ काय आहे, आणि तो कसा घ्यावा. अधिकृत पोर्टलचा दुवा प्रत्येक पानावर आहे.`,
  aboutSections: [
    {
      heading: "आम्ही काय लिहितो",
      body: "प्रत्येक पान मूळ लेख आहे: लाभ, पात्रता, कागदपत्रे आणि अर्जाचे टप्पे. बातमी संस्थेची प्रत येथे चिकटवली जात नाही. परीक्षा पाने अधिसूचनेची तारीख छापत नाहीत, कारण तारीख आयोग बदलतो.",
    },
    {
      heading: "आम्ही काय नाही",
      body: `${SITE_NAME} कोणतेही मंत्रालय, आयोग किंवा बँक नाही. येथील लेख कायदेशीर, आर्थिक किंवा भरती सल्ला नाही. अर्ज, शुल्क आणि कागदपत्रे फक्त अधिकृत वेबसाइटवर द्या.`,
    },
    {
      heading: "तंत्रज्ञान",
      body: "साइट Next.js, React आणि TypeScript वर आहे, Bootstrap सह. सामग्री Django आणि Django REST Framework मधूनही दिली जाऊ शकते, जेणेकरून संपादक योजना जोडू शकतील.",
    },
    {
      heading: "भाषा",
      body: "लेख हिंदीत लिहिला जातो. इंग्रजी आणि मराठी त्याच लेखातून दिली जाते. रक्कम आणि अटींसाठी अधिकृत पोर्टल अंतिम आहे.",
    },
  ],
  policyTitle: "संपादकीय धोरण",
  policyDescription: `${SITE_NAME} योजना आणि परीक्षेची माहिती कशी निवडते आणि दुरुस्त करते.`,
  policyDate: "लागू दिनांक: 19 नोव्हेंबर 2026",
  policySections: [
    {
      heading: "स्रोत",
      body: "रक्कम, वय, कागदपत्रे आणि अर्जाचा मार्ग सरकारी पोर्टल, विभागाचे पान किंवा परीक्षा आयोगाच्या साइटशी जुळवला जातो. प्रत्येक योजना आणि परीक्षेवर तोच दुवा दिला जातो.",
    },
    {
      heading: "मर्यादा",
      body: "लेख प्रौढ वाचकासाठी सामान्य माहिती आहे. ही पात्रतेची पावती नाही. राज्य यादीत नाव नसणे, किंवा पोर्टलवर वेगळा नियम असणे, हे विभागाचे निर्णय आहे.",
    },
    {
      heading: "जाहिरात",
      body: "पुढे एखादा प्रायोजित ब्लॉक आला तर तो लेखापासून वेगळा चिन्हांकित केला जाईल. जाहिरात हे ठरवणार नाही की योजनेचा लाभ कसा लिहायचा.",
    },
  ],
  corrections: "दुरुस्ती",
  policyFixBefore: "चुकीची रक्कम, तुटलेला दुवा किंवा बदललेला नियम दिसला तर पानाचा पत्ता आणि अधिकृत दुवा पाठवा:",
  policyFixAfter:
    ". छोटे दुरुस्ती पानावर केली जाते. चुकीच्या ओळीमुळे कोणी चुकीच्या कार्यालयात जाऊ शकले असते, तर पानावर दुरुस्तीची नोंद जोडली जाते.",
  contactTitle: "संपर्क",
  contactDescription: `${SITE_NAME} वर दुरुस्ती किंवा प्रश्न पाठवा.`,
  contactLead: `${SITE_NAME} वर एखाद्या योजना किंवा परीक्षेतील चुकीसाठी ईमेल करा. अधिकृत अर्ज या पत्त्यावर पाठवू नका. अर्ज त्या मंत्रालय किंवा आयोगाच्या साइटवर होतो.`,
  emailLabel: "ईमेल",
  name: "नाव",
  message: "संदेश",
  openEmail: "ईमेल उघडा",
  terms: "नियम व अटी",
  termsTitle: "नियम व अटी",
  termsDescription: `${SITE_NAME} वापरण्याचे नियम. ही साइट एखाद्या मंत्रालयाची वेबसाइट नाही.`,
  termsDate: "लागू तारीख: 1 डिसेंबर 2026",
  termsSections: [
    {
      heading: "संमती",
      body: `ही वेबसाइट उघडणे किंवा वाचणे म्हणजे तुम्ही हे नियम मान्य करता. एखादा नियम मान्य नसेल तर ${SITE_NAME} वापरू नका.`,
    },
    {
      heading: "आम्ही कोण",
      body: `${SITE_NAME} ही खाजगी माहिती साइट आहे. येथे केंद्र आणि राज्य योजना आणि परीक्षांचे लेख सोप्या भाषेत आहेत. ही एखाद्या मंत्रालय, विभाग किंवा आयोगाची वेबसाइट नाही, आणि कोणत्याही सरकारी कार्यालयाशी संलग्न किंवा मान्यताप्राप्त नाही.`,
    },
    {
      heading: "फक्त माहिती",
      body: "लेख सामान्य माहितीसाठी आहेत. रक्कम, वय, पात्रता, तारीख आणि अर्जाची पद्धत विभाग न सांगता बदलू शकतो. फॉर्म किंवा कागदपत्र जमा करण्यापूर्वी त्या पानावरील अधिकृत पोर्टलची अधिसूचना वाचा.",
    },
    {
      heading: "सल्ला नाही",
      body: "येथील लेख कायदेशीर, आर्थिक, भरती किंवा अधिकृत सल्ला नाही. या माहितीवर केलेले कोणतेही काम तुमची स्वतःची जबाबदारी आहे.",
    },
    {
      heading: "वाचकाची जबाबदारी",
      body: "साइट फक्त कायदेशीर कामासाठी वापरा. लेखाची परवानगीशिवाय नक्कल किंवा पुनर्प्रकाशन करू नका. साइटला हानी, हॅक किंवा सेवा बंद करण्याचा प्रयत्न करू नका.",
    },
    {
      heading: "लेखावरील हक्क",
      body: "अन्यथा लिहिले नसेल तर या साइटचे लेख, मजकूर आणि रचना या वेबसाइटची आहे. वैयक्तिक वाचनासाठी पृष्ठ उघडू शकता आणि दुवा शेअर करू शकता. लेखी परवानगीशिवाय संपूर्ण लेख पुन्हा छापणे मना आहे.",
    },
    {
      heading: "बाह्य दुवे",
      body: "योजना आणि परीक्षेची पाने अधिकृत पोर्टलशी जोडलेली असतात. त्या साइटची सामग्री, गोपनीयता आणि उपलब्धता आमच्या नियंत्रणात नाही. तेथे जाणे तुमच्या स्वतःच्या विवेकावर आहे. अर्ज, शुल्क आणि कागदपत्र फक्त त्या अधिकृत पत्त्यावर जमा करा.",
    },
    {
      heading: "साइट उघडी राहणे",
      body: "आम्ही साइट उघडी ठेवण्याचा प्रयत्न करतो. देखभाल किंवा तांत्रिक अडथळ्यामुळे पृष्ठ काही काळ बंद राहू शकते. अखंड उपलब्धतेचे वचन नाही.",
    },
    {
      heading: "जबाबदारीची मर्यादा",
      body: "कायदा ज्या मर्यादेपर्यंत परवानगी देतो, या साइटच्या वापरातून किंवा येथे लिहिलेल्या माहितीवर विश्वास ठेवण्यातून झालेल्या प्रत्यक्ष किंवा अप्रत्यक्ष हानीसाठी साइट जबाबदार नाही. अर्जापूर्वी अधिकृत सूचना स्वतः तपासा.",
    },
    {
      heading: "नियमांतील बदल",
      body: "हे नियम पूर्वसूचनेशिवाय बदलू शकतात. नवीन मजकूर या पानावर आल्यावर लागू होतो.",
    },
    {
      heading: "कायदा",
      body: "हे नियम भारताच्या कायद्यानुसार वाचले जातील. या साइटच्या वापराशी संबंधित वाद भारतातील योग्य न्यायालयाच्या क्षेत्रात असेल.",
    },
  ],
  termsContactBefore: "या नियमांवर प्रश्न असल्यास लिहा:",
  notFoundTitle: "पान सापडले नाही",
  notFoundBody: `हा पत्ता ${SITE_NAME} वर नाही. शोध उघडा, किंवा मुख्यपृष्ठावर परत या.`,
  homePage: "मुख्यपृष्ठ",
};

const COPY: Record<Locale, Copy> = { hi, en, mr };

export function messages(locale: Locale): Copy {
  return COPY[locale];
}
