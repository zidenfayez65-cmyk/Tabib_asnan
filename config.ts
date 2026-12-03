/* ============================================================================
   إعدادات العيادة — عدّل جميع بيانات الموقع من هنا فقط
   CLINIC SETTINGS — Edit all clinic data here in one place
   ========================================================================== */

export const CLINIC = {
  /* اسم العيادة */
  name: {
    ar: "عيادة الدكتور كنتاش لطب الأسنان",
    fr: "Clinique Dentaire Dr Kentache",
  },
  shortName: {
    ar: "عيادة الدكتور كنتاش",
    fr: "Clinique Dr Kentache",
  },

  /* --------------------------------------------------------------------------
     ⚠️ رقم الهاتف وواتساب — استبدل الرقم الحالي برقم العيادة الفعلي
     ⚠️ PHONE & WHATSAPP — Replace with the real clinic number
     الصيغة: رمز الدولة + الرقم بدون "+" وبدون مسافات (مثال: 213551234567)
     Format: country code + number, no "+" and no spaces (e.g. 213551234567)
  -------------------------------------------------------------------------- */
  phoneIntl: "213000000000", // ← عدّل هنا / EDIT HERE
  phoneDisplay: "+213 000 000 000", // ← نص العرض / DISPLAY TEXT

  /* العنوان */
  address: {
    ar: "750 مسكن، عمارة D38، قسنطينة، الجزائر",
    fr: "750 Logements, Immeuble D38, Constantine, Algérie",
  },
  /* استعلام الخريطة (Google Maps) */
  mapQuery: "750 Logements, Constantine, Algeria",

  /* البريد الإلكتروني (اختياري) */
  email: "contact@clinique-kentache.dz",
};

/* روابط سريعة */
export const whatsappLink = (message?: string) =>
  `https://wa.me/${CLINIC.phoneIntl}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const telLink = `tel:+${CLINIC.phoneIntl}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC.mapQuery
)}`;

export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  CLINIC.mapQuery
)}&output=embed`;

/* ============================================================================
   أوقات العمل — عدّل الأيام والساعات من هنا
   WORKING HOURS — Edit days & hours here
   الأيام: 0 = الأحد ... 6 = السبت (كما في JavaScript)
   Days: 0 = Sunday ... 6 = Saturday (JavaScript convention)
   الصيغة: "HH:MM" بنظام 24 ساعة — null تعني مغلق / "HH:MM" 24h — null = closed
   ========================================================================== */
export interface DayHours {
  day: number; // 0..6
  open: string | null;
  close: string | null;
}

export const WORKING_HOURS: DayHours[] = [
  { day: 6, open: "09:00", close: "17:00" }, // السبت / Saturday
  { day: 0, open: "09:00", close: "17:00" }, // الأحد / Sunday
  { day: 1, open: "09:00", close: "17:00" }, // الاثنين / Monday
  { day: 2, open: "09:00", close: "17:00" }, // الثلاثاء / Tuesday
  { day: 3, open: "09:00", close: "17:00" }, // الأربعاء / Wednesday
  { day: 4, open: "09:00", close: "17:00" }, // الخميس / Thursday
  { day: 5, open: null, close: null }, // الجمعة / Friday — مغلق / closed
];

/* ============================================================================
   صور الموقع — استبدل الروابط بصور العيادة الفعلية عند توفرها
   SITE IMAGES — Replace with real clinic photos when available
   ========================================================================== */
export const IMAGES = {
  heroMain:
    "https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  heroSecondary:
    "https://images.pexels.com/photos/6627416/pexels-photo-6627416.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  about:
    "https://images.pexels.com/photos/5355834/pexels-photo-5355834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  booking:
    "https://images.pexels.com/photos/3881296/pexels-photo-3881296.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

/* معرض الصور */
export interface GalleryPhoto {
  src: string;
  category: "clinic" | "treatment" | "equipment" | "smile";
}

export const GALLERY: GalleryPhoto[] = [
  {
    src: "https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "clinic",
  },
  {
    src: "https://images.pexels.com/photos/5355834/pexels-photo-5355834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "treatment",
  },
  {
    src: "https://images.pexels.com/photos/6629415/pexels-photo-6629415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "equipment",
  },
  {
    src: "https://images.pexels.com/photos/5355863/pexels-photo-5355863.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "clinic",
  },
  {
    src: "https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "smile",
  },
  {
    src: "https://images.pexels.com/photos/4269277/pexels-photo-4269277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "clinic",
  },
  {
    src: "https://images.pexels.com/photos/3881296/pexels-photo-3881296.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "treatment",
  },
  {
    src: "https://images.pexels.com/photos/6502543/pexels-photo-6502543.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "equipment",
  },
  {
    src: "https://images.pexels.com/photos/6627571/pexels-photo-6627571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "treatment",
  },
  {
    src: "https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "clinic",
  },
  {
    src: "https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "smile",
  },
  {
    src: "https://images.pexels.com/photos/5355843/pexels-photo-5355843.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    category: "equipment",
  },
];

/* الأوقات المتاحة للحجز (تُستخدم في نموذج الحجز) */
export const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
];
