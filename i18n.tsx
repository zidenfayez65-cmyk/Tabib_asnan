import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/* ============================================================================
   نظام اللغتين: العربية (RTL) والفرنسية (LTR)
   Bilingual system: Arabic (RTL) & French (LTR)
   ========================================================================== */

export type Lang = "ar" | "fr";

interface ServiceText {
  title: string;
  desc: string;
}

export interface Dict {
  dir: "rtl" | "ltr";
  nav: {
    home: string;
    services: string;
    gallery: string;
    testimonials: string;
    hours: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    badge: string;
    titleA: string;
    titleB: string;
    titleC: string;
    subtitle: string;
    ctaWhatsapp: string;
    ctaServices: string;
    trust1: string;
    trust2: string;
    trust3: string;
    card1Title: string;
    card1Text: string;
    card2Title: string;
    card2Text: string;
    scroll: string;
  };
  marquee: string[];
  about: {
    kicker: string;
    title: string;
    titleAccent: string;
    text1: string;
    text2: string;
    features: { title: string; text: string }[];
    cta: string;
  };
  services: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    list: ServiceText[];
    book: string;
  };
  gallery: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    note: string;
    filters: Record<string, string>;
    captions: Record<string, string>;
  };
  testimonials: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    emptyTitle: string;
    emptyText: string;
    cta: string;
    ctaText: string;
  };
  hours: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    closed: string;
    openNow: string;
    closedNow: string;
    days: string[];
    note: string;
  };
  booking: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    name: string;
    namePh: string;
    phone: string;
    phonePh: string;
    service: string;
    servicePh: string;
    date: string;
    time: string;
    timePh: string;
    notes: string;
    notesPh: string;
    submit: string;
    success: string;
    required: string;
    sideTitle: string;
    sideText: string;
    sidePoints: string[];
    whatsappMsg: (
      name: string,
      phone: string,
      service: string,
      date: string,
      time: string,
      notes: string
    ) => string;
  };
  contact: {
    kicker: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    phoneTitle: string;
    phoneText: string;
    whatsappTitle: string;
    whatsappText: string;
    addressTitle: string;
    hoursTitle: string;
    hoursText: string;
    callBtn: string;
    whatsappBtn: string;
    directionsBtn: string;
    mapTitle: string;
  };
  footer: {
    about: string;
    quickLinks: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    madeWith: string;
  };
  whatsappFloat: string;
  langName: string;
  otherLangName: string;
}

/* ------------------------------- العربية ------------------------------- */
const ar: Dict = {
  dir: "rtl",
  nav: {
    home: "الرئيسية",
    services: "خدماتنا",
    gallery: "المعرض",
    testimonials: "آراء المرضى",
    hours: "أوقات العمل",
    contact: "اتصل بنا",
    bookNow: "احجز موعدك",
  },
  hero: {
    badge: "عيادة متخصصة في طب الأسنان",
    titleA: "ابتسامتك الجميلة",
    titleB: "تبدأ من هنا",
    titleC: "",
    subtitle:
      "في عيادة الدكتور كنتاش لطب الأسنان نجمع بين أحدث التقنيات والخبرة الطبية والاهتمام الكامل براحتك، لنمنحك ابتسامة صحية وجميلة تدوم.",
    ctaWhatsapp: "احجز موعدك عبر واتساب",
    ctaServices: "اكتشف خدماتنا",
    trust1: "تعقيم وفق أعلى المعايير",
    trust2: "أحدث المعدات والتقنيات",
    trust3: "عناية مخصصة لكل مريض",
    card1Title: "راحتك أولويتنا",
    card1Text: "أجواء هادئة وعناية فائقة في كل خطوة",
    card2Title: "موعدك القادم",
    card2Text: "احجز الآن عبر واتساب في ثوانٍ",
    scroll: "مرّر للأسفل",
  },
  marquee: [
    "علاج تسوس الأسنان",
    "تنظيف وتبييض الأسنان",
    "تقويم الأسنان",
    "زراعة الأسنان",
    "علاج العصب",
    "التركيبات والتجميل",
    "جراحة الفم والأسنان",
  ],
  about: {
    kicker: "من نحن",
    title: "رعاية متكاملة لصحة",
    titleAccent: "أسنانك وابتسامتك",
    text1:
      "عيادة الدكتور كنتاش لطب الأسنان هي وجهتك الموثوقة للعناية بصحة فمك وأسنانك، حيث نقدّم تشخيصاً دقيقاً وعلاجات متقدمة بأيدي خبيرة وباستخدام أحدث المعدات الطبية.",
    text2:
      "نؤمن أن زيارة طبيب الأسنان يجب أن تكون تجربة مريحة ومطمئنة، لذلك نحرص على شرح كل خطوة من خطوات العلاج والاستماع إلى احتياجاتك قبل البدء.",
    features: [
      {
        title: "تعقيم صارم",
        text: "بروتوكولات تعقيم صارمة لضمان سلامتك في كل زيارة.",
      },
      {
        title: "تقنيات حديثة",
        text: "معدات متطورة لتشخيص أدق وعلاج أسرع وأكثر راحة.",
      },
      {
        title: "اهتمام شخصي",
        text: "خطة علاج مصممة خصيصاً لاحتياجاتك وميزانيتك.",
      },
      {
        title: "شفافية كاملة",
        text: "شرح واضح للتكاليف وخيارات العلاج قبل البدء.",
      },
    ],
    cta: "احجز استشارتك الآن",
  },
  services: {
    kicker: "خدماتنا",
    title: "خدمات طب أسنان",
    titleAccent: "شاملة ومتكاملة",
    subtitle:
      "نقدّم مجموعة كاملة من العلاجات الوقائية والتجميلية والجراحية لتلبية جميع احتياجاتك، من الفحص الدوري حتى زراعة الأسنان.",
    list: [
      {
        title: "علاج تسوس الأسنان",
        desc: "إزالة التسوس بدقة وترميم السن بحشوات متينة وطبيعية المظهر تحافظ على قوة السن ومظهره.",
      },
      {
        title: "تنظيف وتبييض الأسنان",
        desc: "إزالة الجير والتصبغات وتنظيف عميق لصحة اللثة، مع تبييض آمن يمنحك ابتسامة أكثر إشراقاً.",
      },
      {
        title: "تقويم الأسنان",
        desc: "تصحيح ترتيب الأسنان والعضّة بأحدث أساليب التقويم لابتسامة متناسقة وصحية.",
      },
      {
        title: "زراعة الأسنان",
        desc: "تعويض الأسنان المفقودة بزرعات ثابتة تدوم طويلاً وتمنحك مظهراً ووظيفة طبيعية تماماً.",
      },
      {
        title: "علاج العصب",
        desc: "علاج جذور الأسنان بدقة عالية للحفاظ على السن الطبيعي وتخفيف الألم بفعالية.",
      },
      {
        title: "التركيبات والتجميل",
        desc: "تيجان وجسور وقشرة تجميلية (فينير) مصممة بعناية لابتسامة مثالية وطبيعية المظهر.",
      },
      {
        title: "جراحة الفم والأسنان",
        desc: "خلع الأسنان بما فيها ضرس العقل، والجراحات الصغيرة للفم بأيدي خبيرة وبأقل قدر من الانزعاج.",
      },
    ],
    book: "احجز هذه الخدمة",
  },
  gallery: {
    kicker: "معرض الصور",
    title: "جولة داخل",
    titleAccent: "عيادتنا",
    subtitle:
      "أجواء عصرية ومريحة ومعدات متطورة — كل تفصيلة في عيادتنا مصممة لراحتك واطمئنانك.",
    note: "سيتم استبدال هذه الصور بصور العيادة الفعلية عند توفرها.",
    filters: {
      all: "الكل",
      clinic: "العيادة",
      treatment: "العلاج",
      equipment: "المعدات",
      smile: "ابتسامات",
    },
    captions: {
      clinic: "أجواء العيادة",
      treatment: "غرفة العلاج",
      equipment: "معدات متطورة",
      smile: "ابتسامة مشرقة",
    },
  },
  testimonials: {
    kicker: "آراء المرضى",
    title: "ماذا يقول",
    titleAccent: "مرضانا؟",
    subtitle: "ثقة مرضانا هي أغلى ما نملك، ويسعدنا مشاركة تجاربهم الحقيقية هنا قريباً.",
    emptyTitle: "قريباً: آراء حقيقية من مرضانا",
    emptyText:
      "نعمل على جمع تقييمات وآراء مرضانا الحقيقية لعرضها هنا. إذا زرتنا من قبل، يسعدنا أن تشاركنا تجربتك عبر واتساب.",
    cta: "شاركنا رأيك عبر واتساب",
    ctaText: "رأيك يهمنا ويساعدنا على تقديم خدمة أفضل",
  },
  hours: {
    kicker: "أوقات العمل",
    title: "مواعيدنا",
    titleAccent: "لخدمتكم",
    subtitle: "نستقبلكم في الأوقات التالية — يُفضّل حجز موعد مسبق عبر واتساب لتجنّب الانتظار.",
    closed: "مغلق",
    openNow: "مفتوح الآن",
    closedNow: "مغلق حالياً",
    days: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
    note: "للحالات المستعجلة، تواصل معنا عبر واتساب وسنرد عليك في أقرب وقت.",
  },
  booking: {
    kicker: "حجز المواعيد",
    title: "احجز",
    titleAccent: "موعدك الآن",
    subtitle:
      "املأ النموذج التالي وسيتم تحويلك إلى واتساب لإرسال طلب الحجز مباشرة إلى العيادة.",
    name: "اسم المريض",
    namePh: "مثال: محمد بن أحمد",
    phone: "رقم الهاتف",
    phonePh: "06 / 05 ...",
    service: "الخدمة المطلوبة",
    servicePh: "اختر الخدمة",
    date: "التاريخ المفضل",
    time: "الوقت المفضل",
    timePh: "اختر الوقت",
    notes: "ملاحظات إضافية (اختياري)",
    notesPh: "اكتب أي تفاصيل تود إخبارنا بها...",
    submit: "احجز موعدك الآن",
    success: "تم تجهيز طلبك! سيتم فتح واتساب لإرساله.",
    required: "يرجى ملء جميع الحقول المطلوبة",
    sideTitle: "لماذا تحجز معنا؟",
    sideText:
      "حجزك عبر واتساب سريع ومباشر — بدون انتظار وبدون تعقيدات. فريقنا يرد عليك لتأكيد الموعد المناسب لك.",
    sidePoints: [
      "تأكيد فوري لموعدك عبر واتساب",
      "تذكير بالموعد قبل الزيارة",
      "إمكانية إعادة الجدولة بسهولة",
    ],
    whatsappMsg: (name, phone, service, date, time, notes) =>
      `مرحباً عيادة الدكتور كنتاش لطب الأسنان،\nأود حجز موعد:\n\n• الاسم: ${name}\n• الهاتف: ${phone}\n• الخدمة: ${service}\n• التاريخ: ${date}\n• الوقت: ${time}${
        notes ? `\n• ملاحظات: ${notes}` : ""
      }\n\nشكراً لكم.`,
  },
  contact: {
    kicker: "اتصل بنا",
    title: "يسعدنا",
    titleAccent: "تواصلك معنا",
    subtitle: "فريقنا جاهز للإجابة عن استفساراتك وحجز موعدك في أي وقت.",
    phoneTitle: "الهاتف",
    phoneText: "اتصل بنا مباشرة خلال أوقات العمل",
    whatsappTitle: "واتساب",
    whatsappText: "أسرع طريقة لحجز موعدك أو الاستفسار",
    addressTitle: "العنوان",
    hoursTitle: "أوقات العمل",
    hoursText: "السبت – الخميس (انظر التفاصيل)",
    callBtn: "اتصال مباشر",
    whatsappBtn: "مراسلة واتساب",
    directionsBtn: "الاتجاهات",
    mapTitle: "موقع العيادة على الخريطة",
  },
  footer: {
    about:
      "عيادة الدكتور كنتاش لطب الأسنان — رعاية متكاملة لصحة أسنانك وابتسامتك بأحدث التقنيات واهتمام كامل براحتك.",
    quickLinks: "روابط سريعة",
    servicesTitle: "خدماتنا",
    contactTitle: "تواصل معنا",
    rights: "جميع الحقوق محفوظة",
    madeWith: "صُنع بعناية لخدمة ابتسامتك",
  },
  whatsappFloat: "تواصل معنا عبر واتساب",
  langName: "العربية",
  otherLangName: "Français",
};

/* ------------------------------- Français ------------------------------- */
const fr: Dict = {
  dir: "ltr",
  nav: {
    home: "Accueil",
    services: "Nos services",
    gallery: "Galerie",
    testimonials: "Témoignages",
    hours: "Horaires",
    contact: "Contact",
    bookNow: "Prendre rendez-vous",
  },
  hero: {
    badge: "Clinique dentaire spécialisée",
    titleA: "Votre beau sourire",
    titleB: "commence ici",
    titleC: "",
    subtitle:
      "À la Clinique Dentaire Dr Kentache, nous allions technologies de pointe, expertise médicale et attention totale à votre confort, pour vous offrir un sourire sain et éclatant.",
    ctaWhatsapp: "Réserver via WhatsApp",
    ctaServices: "Découvrir nos services",
    trust1: "Stérilisation aux plus hauts standards",
    trust2: "Équipements et technologies modernes",
    trust3: "Soins personnalisés pour chaque patient",
    card1Title: "Votre confort, notre priorité",
    card1Text: "Une ambiance apaisante et un soin attentionné",
    card2Title: "Votre prochain rendez-vous",
    card2Text: "Réservez en quelques secondes via WhatsApp",
    scroll: "Faites défiler",
  },
  marquee: [
    "Traitement des caries",
    "Nettoyage & blanchiment",
    "Orthodontie",
    "Implants dentaires",
    "Traitement de canal",
    "Prothèses & esthétique",
    "Chirurgie buccale",
  ],
  about: {
    kicker: "À propos",
    title: "Des soins complets pour",
    titleAccent: "vos dents et votre sourire",
    text1:
      "La Clinique Dentaire Dr Kentache est votre adresse de confiance pour la santé de votre bouche et de vos dents, avec un diagnostic précis et des traitements avancés réalisés par une main experte et des équipements de dernière génération.",
    text2:
      "Nous croyons qu'une visite chez le dentiste doit être une expérience confortable et rassurante. C'est pourquoi nous expliquons chaque étape du traitement et écoutons vos besoins avant de commencer.",
    features: [
      {
        title: "Stérilisation rigoureuse",
        text: "Des protocoles de stérilisation stricts pour votre sécurité à chaque visite.",
      },
      {
        title: "Technologies modernes",
        text: "Des équipements avancés pour un diagnostic précis et un traitement plus rapide et confortable.",
      },
      {
        title: "Attention personnalisée",
        text: "Un plan de traitement conçu sur mesure selon vos besoins et votre budget.",
      },
      {
        title: "Transparence totale",
        text: "Une explication claire des coûts et des options avant de commencer.",
      },
    ],
    cta: "Réservez votre consultation",
  },
  services: {
    kicker: "Nos services",
    title: "Des soins dentaires",
    titleAccent: "complets et variés",
    subtitle:
      "Nous proposons une gamme complète de traitements préventifs, esthétiques et chirurgicaux pour répondre à tous vos besoins, du bilan de contrôle à l'implant dentaire.",
    list: [
      {
        title: "Traitement des caries",
        desc: "Élimination précise de la carie et restauration de la dent avec des obturations solides et d'aspect naturel.",
      },
      {
        title: "Nettoyage & blanchiment",
        desc: "Détartrage et nettoyage en profondeur pour des gencives saines, avec un blanchiment en douceur pour un sourire plus éclatant.",
      },
      {
        title: "Orthodontie",
        desc: "Correction de l'alignement des dents et de l'occlusion avec les techniques orthodontiques modernes.",
      },
      {
        title: "Implants dentaires",
        desc: "Remplacement des dents manquantes par des implants stables et durables, pour un aspect et une fonction naturels.",
      },
      {
        title: "Traitement de canal",
        desc: "Traitement de racine précis pour conserver la dent naturelle et soulager efficacement la douleur.",
      },
      {
        title: "Prothèses & esthétique",
        desc: "Couronnes, bridges et facettes esthétiques conçus avec soin pour un sourire parfait et naturel.",
      },
      {
        title: "Chirurgie buccale",
        desc: "Extractions, y compris dents de sagesse, et petite chirurgie buccale réalisée avec expertise et un minimum d'inconfort.",
      },
    ],
    book: "Réserver ce service",
  },
  gallery: {
    kicker: "Galerie",
    title: "Visitez",
    titleAccent: "notre clinique",
    subtitle:
      "Une ambiance moderne et confortable, des équipements de pointe — chaque détail de notre clinique est pensé pour votre confort et votre sérénité.",
    note: "Ces photos seront remplacées par les photos réelles de la clinique dès qu'elles seront disponibles.",
    filters: {
      all: "Tout",
      clinic: "La clinique",
      treatment: "Soins",
      equipment: "Équipements",
      smile: "Sourires",
    },
    captions: {
      clinic: "Ambiance de la clinique",
      treatment: "Salle de soins",
      equipment: "Équipements modernes",
      smile: "Un sourire éclatant",
    },
  },
  testimonials: {
    kicker: "Témoignages",
    title: "Ce que disent",
    titleAccent: "nos patients",
    subtitle:
      "La confiance de nos patients est notre bien le plus précieux, et nous serons ravis de partager leurs expériences réelles ici très bientôt.",
    emptyTitle: "Bientôt : des avis réels de nos patients",
    emptyText:
      "Nous rassemblons actuellement les avis authentiques de nos patients pour les afficher ici. Si vous nous avez déjà rendu visite, partagez votre expérience via WhatsApp.",
    cta: "Partagez votre avis via WhatsApp",
    ctaText: "Votre avis compte et nous aide à mieux vous servir",
  },
  hours: {
    kicker: "Horaires d'ouverture",
    title: "Nos horaires",
    titleAccent: "pour vous servir",
    subtitle:
      "Nous vous accueillons aux horaires suivants — pensez à réserver via WhatsApp pour éviter toute attente.",
    closed: "Fermé",
    openNow: "Ouvert maintenant",
    closedNow: "Actuellement fermé",
    days: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
    note: "Pour les urgences, contactez-nous via WhatsApp et nous vous répondrons dès que possible.",
  },
  booking: {
    kicker: "Rendez-vous",
    title: "Réservez",
    titleAccent: "votre rendez-vous",
    subtitle:
      "Remplissez le formulaire ci-dessous et vous serez redirigé vers WhatsApp pour envoyer votre demande directement à la clinique.",
    name: "Nom du patient",
    namePh: "Ex. : Mohamed Ben Ahmed",
    phone: "Numéro de téléphone",
    phonePh: "06 / 05 ...",
    service: "Service souhaité",
    servicePh: "Choisir un service",
    date: "Date souhaitée",
    time: "Heure souhaitée",
    timePh: "Choisir l'heure",
    notes: "Remarques (optionnel)",
    notesPh: "Écrivez tout détail que vous souhaitez nous communiquer...",
    submit: "Réserver mon rendez-vous",
    success: "Votre demande est prête ! WhatsApp va s'ouvrir pour l'envoyer.",
    required: "Veuillez remplir tous les champs requis",
    sideTitle: "Pourquoi réserver avec nous ?",
    sideText:
      "La réservation via WhatsApp est rapide et directe — sans attente ni complication. Notre équipe vous répond pour confirmer le créneau qui vous convient.",
    sidePoints: [
      "Confirmation immédiate via WhatsApp",
      "Rappel de rendez-vous avant la visite",
      "Possibilité de reporter facilement",
    ],
    whatsappMsg: (name, phone, service, date, time, notes) =>
      `Bonjour Clinique Dentaire Dr Kentache,\nJe souhaite prendre rendez-vous :\n\n• Nom : ${name}\n• Téléphone : ${phone}\n• Service : ${service}\n• Date : ${date}\n• Heure : ${time}${
        notes ? `\n• Remarques : ${notes}` : ""
      }\n\nMerci.`,
  },
  contact: {
    kicker: "Contact",
    title: "Nous serons ravis",
    titleAccent: "de vous lire",
    subtitle: "Notre équipe est prête à répondre à vos questions et à réserver votre rendez-vous.",
    phoneTitle: "Téléphone",
    phoneText: "Appelez-nous directement pendant les horaires d'ouverture",
    whatsappTitle: "WhatsApp",
    whatsappText: "Le moyen le plus rapide pour réserver ou poser une question",
    addressTitle: "Adresse",
    hoursTitle: "Horaires",
    hoursText: "Samedi – Jeudi (voir détails)",
    callBtn: "Appeler",
    whatsappBtn: "Écrire sur WhatsApp",
    directionsBtn: "Itinéraire",
    mapTitle: "Localisation de la clinique",
  },
  footer: {
    about:
      "Clinique Dentaire Dr Kentache — des soins complets pour la santé de vos dents et de votre sourire, avec des technologies modernes et une attention totale à votre confort.",
    quickLinks: "Liens rapides",
    servicesTitle: "Nos services",
    contactTitle: "Contact",
    rights: "Tous droits réservés",
    madeWith: "Conçu avec soin pour votre sourire",
  },
  whatsappFloat: "Contactez-nous sur WhatsApp",
  langName: "Français",
  otherLangName: "العربية",
};

const DICTS: Record<Lang, Dict> = { ar, fr };

/* ------------------------------ Provider ------------------------------ */
interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue>({
  lang: "ar",
  setLang: () => {},
  t: ar,
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem("clinic-lang");
      return saved === "fr" || saved === "ar" ? saved : "ar";
    } catch {
      return "ar";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = DICTS[lang].dir;
    try {
      localStorage.setItem("clinic-lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === "ar" ? "fr" : "ar")),
    []
  );

  const value = useMemo(
    () => ({ lang, setLang, t: DICTS[lang], toggleLang }),
    [lang, setLang, toggleLang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
