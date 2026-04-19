// i18n - Internationalization support for MediReminder

export type Language = 'en' | 'th';

export interface Translations {
  // Navbar
  home: string;
  features: string;
  howItWorks: string;
  faq: string;
  downloadApp: string;

  // Hero
  healthPriority: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroDescription: string;
  downloadNow: string;
  learnMore: string;
  downloads: string;
  appRating: string;
  support: string;

  // Features
  keyFeatures: string;
  featuresTitle: string;
  featuresSubtitle: string;
  medicationReminders: string;
  medicationRemindersDesc: string;
  easyScheduling: string;
  easySchedulingDesc: string;
  notificationsTracking: string;
  notificationsTrackingDesc: string;
  caregiverSupport: string;
  caregiverSupportDesc: string;
  trustedByProfessionals: string;
  trustedByProfessionalsDesc: string;
  hipaaCompliant: string;
  drugWarnings: string;
  refillReminders: string;
  multiLanguage: string;
  healthcareAward: string;
  bestMedApp: string;
  healthcareQuote: string;

  // How It Works
  simpleProcess: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  addMedication: string;
  addMedicationDesc: string;
  setSchedule: string;
  setScheduleDesc: string;
  getReminded: string;
  getRemindedDesc: string;
  readyToStart: string;
  getStartedFree: string;

  // Benefits
  whyChooseUs: string;
  benefitsTitle: string;
  benefitsSubtitle: string;
  improvedHealth: string;
  improvedHealthDesc: string;
  adherenceRate: string;
  peaceOfMind: string;
  peaceOfMindDesc: string;
  alwaysWatching: string;
  easyForEveryone: string;
  easyForEveryoneDesc: string;
  easeOfUse: string;
  moreReasonsTitle: string;
  freeToUse: string;
  worksOffline: string;
  securePrivate: string;
  iosAndroid: string;
  lowBattery: string;
  happyUsers: string;

  // Testimonials
  testimonials: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  yearsOld: string;
  downloadOn: string;

  // FAQ
  faqTitle: string;
  faqSubtitle: string;
  faqContact: string;
  contactSupport: string;
  isFree: string;
  isFreeAns: string;
  howReminderWorks: string;
  howReminderWorksAns: string;
  isSecure: string;
  isSecureAns: string;
  canFamilySee: string;
  canFamilySeeAns: string;
  noInternet: string;
  noInternetAns: string;
  multiplePeople: string;
  multiplePeopleAns: string;

  // Footer
  quickLinks: string;
  resources: string;
  privacyPolicy: string;
  termsOfService: string;
  accessibility: string;
  supportCenter: string;
  contactUs: string;
  footerDesc: string;
  medicalDisclaimer: string;

  // App mockup (Hero section)
  goodMorning: string;
  johnsMedicine: string;
  afterBreakfast: string;
  daily: string;
  upcomingToday: string;
  vitaminD: string;
  metformin: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Navbar
    home: 'Home',
    features: 'Features',
    howItWorks: 'How It Works',
    faq: 'FAQ',
    downloadApp: 'Download App',

    // Hero
    healthPriority: 'Your Health, Our Priority',
    heroTitle: 'Never Miss a',
    heroTitleAccent: 'Dose Again',
    heroDescription: 'MediReminder helps you remember to take your medication on time through smart notifications, simple scheduling, and an easy-to-use interface.',
    downloadNow: 'Download Now',
    learnMore: 'Learn More',
    downloads: 'Downloads',
    appRating: 'App Rating',
    support: 'Support',

    // Features
    keyFeatures: 'Key Features',
    featuresTitle: 'Everything You Need for',
    featuresSubtitle: 'MediReminder provides all the tools you need to manage your medications effectively and maintain your health routine.',
    medicationReminders: 'Medication Reminders',
    medicationRemindersDesc: "Get timely notifications when it's time to take your medicine. Never miss a dose again with customizable reminder alerts.",
    easyScheduling: 'Easy Scheduling',
    easySchedulingDesc: 'Simple and intuitive scheduling system. Set up your medication times in just a few taps with our user-friendly interface.',
    notificationsTracking: 'Notifications & Tracking',
    notificationsTrackingDesc: "Track your medication history and receive persistent notifications until you confirm you've taken your dose.",
    caregiverSupport: 'Caregiver Support',
    caregiverSupportDesc: 'Share medication schedules with family members or caregivers. They can monitor your adherence and receive alerts.',
    trustedByProfessionals: 'Trusted by Healthcare Professionals',
    trustedByProfessionalsDesc: 'MediReminder is recommended by doctors and pharmacists worldwide. Our app helps patients stay on track with their medication regimens and improves overall health outcomes.',
    hipaaCompliant: 'HIPAA compliant data security',
    drugWarnings: 'Drug interaction warnings',
    refillReminders: 'Prescription refill reminders',
    multiLanguage: 'Multi-language support',
    healthcareAward: 'HealthCare Awards 2025',
    bestMedApp: 'Best Medication App',
    healthcareQuote: '"MediReminder has significantly improved patient adherence in our practice."',

    // How It Works
    simpleProcess: 'Simple Process',
    howItWorksTitle: 'How It',
    howItWorksSubtitle: 'Getting started with MediReminder is easy. Just follow these three simple steps to never miss a medication dose again.',
    addMedication: 'Add Your Medication',
    addMedicationDesc: 'Simply enter your medication name, dosage, and frequency. You can add multiple medications and customize each one.',
    setSchedule: 'Set Your Schedule',
    setScheduleDesc: 'Choose when and how often you need to take each medication. Set specific times that fit your daily routine.',
    getReminded: 'Get Reminded',
    getRemindedDesc: "Receive gentle reminders at the right time. Confirm when you've taken your dose and let us track your progress.",
    readyToStart: 'Ready to get started? Download the app and set up in under 2 minutes.',
    getStartedFree: 'Get Started Free',

    // Benefits
    whyChooseUs: 'Why Choose Us',
    benefitsTitle: 'Benefits of Using',
    benefitsSubtitle: 'Discover how MediReminder can improve your daily life and help you maintain better health habits.',
    improvedHealth: 'Improved Health Consistency',
    improvedHealthDesc: 'Stay consistent with your medication schedule. Studies show that regular medication adherence leads to better health outcomes and faster recovery.',
    adherenceRate: 'Adherence Rate',
    peaceOfMind: 'Peace of Mind',
    peaceOfMindDesc: 'Never worry about forgetting to take your medicine. Our reliable reminder system ensures you and your loved ones have one less thing to stress about.',
    alwaysWatching: 'Always Watching',
    easyForEveryone: 'Easy for Everyone',
    easyForEveryoneDesc: 'Designed with simplicity in mind. Large buttons, clear text, and intuitive navigation make it perfect for elderly users and everyone else.',
    easeOfUse: 'Ease of Use',
    moreReasonsTitle: 'More Reasons to Choose MediReminder',
    freeToUse: 'Completely free to use with no hidden charges',
    worksOffline: "Works offline - no internet required for reminders",
    securePrivate: 'Secure and private - your data stays on your device',
    iosAndroid: 'Works with iOS and Android devices',
    lowBattery: "Low battery consumption - won't drain your phone",
    happyUsers: 'Happy Users',

    // Testimonials
    testimonials: 'Testimonials',
    testimonialsTitle: 'What Our Users',
    testimonialsSubtitle: 'Join thousands of satisfied users who have transformed their medication management with MediReminder.',
    yearsOld: 'years old',
    downloadOn: 'Download on',

    // FAQ
    faqTitle: 'Frequently Asked',
    faqSubtitle: "Got questions? We've got answers. If you can't find what you're looking for, feel free to contact our support team.",
    faqContact: "Still have questions? We're here to help.",
    contactSupport: 'Contact Support',
    isFree: 'Is MediReminder free to use?',
    isFreeAns: 'Yes! MediReminder is completely free to download and use. We offer all core features at no cost. We may introduce premium features in the future, but all essential medication reminder functionality will remain free forever.',
    howReminderWorks: 'How does the reminder system work?',
    howReminderWorksAns: "Once you set up your medication schedule, MediReminder will send you notifications at the specified times. You can customize notification sounds and intensity. The app will keep reminding you until you confirm you've taken your medication.",
    isSecure: 'Is my health data secure and private?',
    isSecureAns: 'Absolutely. Your privacy is our top priority. All your medication data is stored securely on your device and is never shared with third parties. We comply with HIPAA guidelines and use industry-standard encryption to protect your information.',
    canFamilySee: 'Can family members or caregivers see my medication schedule?',
    canFamilySeeAns: "Yes! Our caregiver support feature allows you to share your medication schedule with trusted family members or caregivers. They can view your schedule and receive alerts if you miss a dose, providing peace of mind for everyone involved.",
    noInternet: 'What happens if I don\'t have internet access?',
    noInternetAns: 'MediReminder works completely offline! All your medication schedules are stored locally on your device, and reminders will work even without an internet connection. When you regain connectivity, any sync features will resume automatically.',
    multiplePeople: 'Can I use MediReminder for multiple people or pets?',
    multiplePeopleAns: "Currently, MediReminder is designed for individual use. However, you can add multiple medications for yourself in one account. We're working on adding family profiles in future updates to support managing medications for multiple family members.",

    // Footer
    quickLinks: 'Quick Links',
    resources: 'Resources',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    accessibility: 'Accessibility',
    supportCenter: 'Support Center',
    contactUs: 'Contact Us',
    footerDesc: 'Helping you never miss a dose. MediReminder is your trusted companion for managing medications and maintaining better health.',
    medicalDisclaimer: 'Medical Disclaimer: MediReminder is designed to help you remember to take your medications, but it is not a substitute for professional medical advice. Always consult with your healthcare provider about your medications and health conditions. In case of emergency, call your local emergency services immediately.',

    // App mockup
    goodMorning: 'Good Morning!',
    johnsMedicine: "John's Medicine",
    afterBreakfast: 'After breakfast',
    daily: 'Daily',
    upcomingToday: 'Upcoming Today',
    vitaminD: 'Vitamin D',
    metformin: 'Metformin',
  },
  th: {
    // Navbar
    home: 'หน้าแรก',
    features: 'คุณสมบัติ',
    howItWorks: 'วิธีการใช้',
    faq: 'คำถามที่พบบ่อย',
    downloadApp: 'ดาวน์โหลดแอป',

    // Hero
    healthPriority: 'สุขภาพของคุณคือสิ่งสำคัญของเรา',
    heroTitle: 'ไม่พลาดการรับประทานยาอีก',
    heroTitleAccent: 'แม้แต่มื้อเดียว',
    heroDescription: 'MediReminder ช่วยให้คุณจำได้ทันเวลาโดยการแจ้งเตือนอัจฉริยะ การตั้งเวลาที่ง่าย และอินเตอร์เฟซที่ใช้งานง่าย',
    downloadNow: 'ดาวน์โหลดเลย',
    learnMore: 'เรียนรู้เพิ่มเติม',
    downloads: 'การดาวน์โหลด',
    appRating: 'คะแนนแอป',
    support: 'การสนับสนุน',

    // Features
    keyFeatures: 'คุณสมบัติหลัก',
    featuresTitle: 'ทุกอย่างที่คุณต้องการเพื่อ',
    featuresSubtitle: 'MediReminder มอบเครื่องมือทั้งหมดที่คุณต้องการเพื่อจัดการยาอย่างมีประสิทธิภาพและรักษาสุขภาพของคุณ',
    medicationReminders: 'การแจ้งเตือนการรับประทานยา',
    medicationRemindersDesc: 'รับการแจ้งเตือนทันทีเมื่อถึงเวลารับประทานยา ไม่พลาดมื้อยาอีกต่อไปด้วยการแจ้งเตือนที่ปรับแต่งได้',
    easyScheduling: 'การตั้งเวลาที่ง่าย',
    easySchedulingDesc: 'ระบบตั้งเวลาที่เรียบง่ายและใช้งานง่าย ตั้งเวลารับประทานยาได้ในไม่กี่คลิกด้วยอินเตอร์เฟซที่เป็นมิตรกับผู้ใช้',
    notificationsTracking: 'การแจ้งเตือนและติดตาม',
    notificationsTrackingDesc: 'ติดตามประวัติการรับประทานยาและรับการแจ้งเตือนจนกว่าคุณจะยืนยันว่ารับประทานยาแล้ว',
    caregiverSupport: 'การสนับสนุนผู้ดูแล',
    caregiverSupportDesc: 'แบ่งปันตารางการรับประทานยากับครอบครัวหรือผู้ดูแล พวกเขาสามารถติดตามการรับประทานยาและรับการแจ้งเตือนได้',
    trustedByProfessionals: 'ได้รับความไว้วางใจจากแพทย์ผู้เชี่ยวชาญ',
    trustedByProfessionalsDesc: 'MediReminder ได้รับการแนะนำจากแพทย์และเภสัชกรทั่วโลก แอปของเราช่วยให้ผู้ป่วยยึดติดกับการรับประทานยาได้ดีขึ้นและปรับปรุงสุขภาพโดยรวม',
    hipaaCompliant: 'ความปลอดภัยข้อมูลตามมาตรฐาน HIPAA',
    drugWarnings: 'การเตือนปฏิกิริยาของยา',
    refillReminders: 'การแจ้งเตือนการสั่งยาใหม่',
    multiLanguage: 'รองรับหลายภาษา',
    healthcareAward: 'รางวัล Healthcare 2025',
    bestMedApp: 'แอปยาดีที่สุด',
    healthcareQuote: '"MediReminder ได้ปรับปรุงการรับประทานยาของผู้ป่วยในการดูแลของเราอย่างมาก"',

    // How It Works
    simpleProcess: 'กระบวนการง่ายๆ',
    howItWorksTitle: 'มันทำงาน',
    howItWorksSubtitle: 'เริ่มต้นใช้งาน MediReminder ได้ง่าย เพียงทำตามสามขั้นตอนง่ายๆ เพื่อไม่พลาดการรับประทานยาอีกต่อไป',
    addMedication: 'เพิ่มยาของคุณ',
    addMedicationDesc: 'เพียงป้อนชื่อยา ขนาดยา และความถี่ คุณสามารถเพิ่มยาหลายชนิดและปรับแต่งแต่ละชนิดได้',
    setSchedule: 'ตั้งเวลา',
    setScheduleDesc: 'เลือกเมื่อและบ่อยแค่ไหนที่คุณต้องรับประทานยาแต่ละชนิด ตั้งเวลาที่เหมาะกับกิจวัตรประจำวันของคุณ',
    getReminded: 'รับการแจ้งเตือน',
    getRemindedDesc: 'รับการแจ้งเตือนทันเวลา ยืนยันเมื่อคุณรับประทานยาแล้ว และให้เราติดตามความก้าวหน้าของคุณ',
    readyToStart: 'พร้อมเริ่มต้นหรือยัง? ดาวน์โหลดแอปและตั้งค่าในเวลาไม่ถึง 2 นาที',
    getStartedFree: 'เริ่มฟรี',

    // Benefits
    whyChooseUs: 'ทำไมต้องเลือกเรา',
    benefitsTitle: 'ประโยชน์ของการใช้',
    benefitsSubtitle: 'ค้นพบว่า MediReminder สามารถปรับปรุงชีวิตประจำวันของคุณและช่วยให้คุณรักษานิสัยสุขภาพที่ดีได้อย่างไร',
    improvedHealth: 'ความสม่ำเสมอในการรักษาสุขภาพ',
    improvedHealthDesc: 'รักษาความสม่ำเสมอในการรับประทานยา การศึกษาชี้ว่าการรับประทานยาอย่างสม่ำเสมอนำไปสู่สุขภาพที่ดีขึ้นและการฟื้นตัวที่เร็วกว่า',
    adherenceRate: 'อัตราการรับประทานยา',
    peaceOfMind: 'ความสบายใจ',
    peaceOfMindDesc: 'ไม่ต้องกังวลว่าจะลืมรับประทานยา ระบบแจ้งเตือนที่เชื่อถือได้ของเราช่วยให้คุณและคนที่คุณรักมีเรื่องน้อยลงที่ต้องกังวล',
    alwaysWatching: 'ตลอด 24 ชม.',
    easyForEveryone: 'ใช้งานง่ายสำหรับทุกคน',
    easyForEveryoneDesc: 'ออกแบบด้วยความเรียบง่าย ปุ่มใหญ่ ข้อความชัดเจน และการนำทางที่เข้าใจง่าย เหมาะสำหรับผู้สูงอายุและทุกคน',
    easeOfUse: 'ความง่ายในการใช้งาน',
    moreReasonsTitle: 'เหตุผลเพิ่มเติมในการเลือก MediReminder',
    freeToUse: 'ใช้งานฟรีโดยไม่มีค่าใช้จ่ายที่ซ่อนไว้',
    worksOffline: 'ทำงานได้แม้ไม่มีอินเทอร์เน็ต - ไม่ต้องเชื่อมต่อเพื่อรับการแจ้งเตือน',
    securePrivate: 'ปลอดภัยและเป็นส่วนตัว - ข้อมูลของคุณอยู่ในอุปกรณ์ของคุณเท่านั้น',
    iosAndroid: 'ใช้ได้กับระบบ iOS และ Android',
    lowBattery: 'ใช้แบตเตอรี่ต่ำ - ไม่ทำให้แบตเตอรี่หมดเร็ว',
    happyUsers: 'ผู้ใช้ที่พึงพอใจ',

    // Testimonials
    testimonials: 'เสียงจากผู้ใช้',
    testimonialsTitle: 'ผู้ใช้ของเราพูดอย่างไร',
    testimonialsSubtitle: 'ร่วมกับผู้ใช้หลายพันคนที่ปรับเปลี่ยนการจัดการยาด้วย MediReminder',
    yearsOld: 'ปี',
    downloadOn: 'ดาวน์โหลดบน',

    // FAQ
    faqTitle: 'คำถามที่พบบ่อย',
    faqSubtitle: 'มีคำถามหรือไม่? เรามีคำตอบ หากคุณไม่พบสิ่งที่ต้องการ ติดต่อทีมสนับสนุนของเราได้เลย',
    faqContact: 'ยังมีคำถามอยู่หรือไม่? เราพร้อมช่วยเหลือ',
    contactSupport: 'ติดต่อสนับสนุน',
    isFree: 'MediReminder ใช้ฟรีหรือไม่?',
    isFreeAns: 'ใช่! MediReminder สามารถดาวน์โหลดและใช้งานได้ฟรีทั้งหมด เราเสนอคุณสมบัติหลักทั้งหมดโดยไม่มีค่าใช้จ่าย เราอาจเพิ่มคุณสมบัติพรีเมียมในอนาคต แต่คุณสมบัติการแจ้งเตือนยาที่จำเป็นจะยังคงฟรีตลอดไป',
    howReminderWorks: 'ระบบแจ้งเตือนทำงานอย่างไร?',
    howReminderWorksAns: 'เมื่อคุณตั้งค่าตารางการรับประทานยา MediReminder จะส่งการแจ้งเตือนให้คุณในเวลาที่กำหนด คุณสามารถปรับแต่งเสียงและความเข้มของการแจ้งเตือนได้ แอปจะยังคงแจ้งเตือนคุณจนกว่าคุณจะยืนยันว่ารับประทานยาแล้ว',
    isSecure: 'ข้อมูลสุขภาพของฉันปลอดภัยและเป็นส่วนตัวหรือไม่?',
    isSecureAns: 'แน่นอน ความเป็นส่วนตัวของคุณคือสิ่งสำคัญที่สุดของเรา ข้อมูลยาทั้งหมดของคุณจัดเก็บอย่างปลอดภัยบนอุปกรณ์ของคุณและไม่เคยแชร์กับบุคคลที่สาม เราปฏิบัติตามแนวทาง HIPAA และใช้การเข้ารหัสมาตรฐานอุตสาหกรรมเพื่อปกป้องข้อมูลของคุณ',
    canFamilySee: 'ครอบครัวหรือผู้ดูแลสามารถดูตารางยาของฉันได้หรือไม่?',
    canFamilySeeAns: 'ได้! คุณสมบัติการสนับสนุนผู้ดูแลของเราช่วยให้คุณแบ่งปันตารางยากับครอบครัวหรือผู้ดูแลที่คุณไว้วางใจ พวกเขาสามารถดูตารางของคุณและรับการแจ้งเตือนหากคุณพลาดมื้อยา ทำให้ทุกคนสบายใจ',
    noInternet: 'เกิดอะไรขึ้นถ้าฉันไม่มีอินเทอร์เน็ต?',
    noInternetAns: 'MediReminder ทำงานได้แม้ออฟไลน์! ตารางยาทั้งหมดของคุณจัดเก็บในอุปกรณ์ของคุณ และการแจ้งเตือนจะทำงานได้แม้ไม่มีการเชื่อมต่ออินเทอร์เน็ต เมื่อคุณกลับมาเชื่อมต่อได้ คุณสมบัติการซิงค์จะกลับมาทำงานโดยอัตโนมัติ',
    multiplePeople: 'ฉันสามารถใช้ MediReminder สำหรับหลายคนหรือสัตว์เลี้ยงได้หรือไม่?',
    multiplePeopleAns: 'ปัจจุบัน MediReminder ออกแบบมาสำหรับการใช้งานส่วนบุคคล อย่างไรก็ตาม คุณสามารถเพิ่มยาหลายชนิดสำหรับตัวคุณเองในบัญชีเดียว เรากำลังพัฒนาโปรไฟล์ครอบครัวในการอัปเดตในอนาคตเพื่อรองรับการจัดการยาสำหรับสมาชิกครอบครัวหลายคน',

    // Footer
    quickLinks: 'ลิงก์ด่วน',
    resources: 'แหล่งข้อมูล',
    privacyPolicy: 'นโยบายความเป็นส่วนตัว',
    termsOfService: 'ข้อกำหนดการใช้งาน',
    accessibility: 'การเข้าถึง',
    supportCenter: 'ศูนย์สนับสนุน',
    contactUs: 'ติดต่อเรา',
    footerDesc: 'ช่วยให้คุณไม่พลาดมื้อยา MediReminder เป็นเพื่อนที่คุณไว้วางใจในการจัดการยาและรักษาสุขภาพที่ดี',
    medicalDisclaimer: 'ข้องทางการแพทย์: MediReminder ออกแบบมาเพื่อช่วยให้คุณจำได้ว่าต้องรับประทานยา แต่ไม่ใช่การทดแทนคำแนะนำทางการแพทย์ ปรึกษาแพทย์ของคุณเสมอเกี่ยวกับยาและสภาพสุขภาพของคุณ ในกรณีฉุกเฉิน โทรเรียกบริการฉุกเฉินในพื้นที่ของคุณทันที',

    // App mockup
    goodMorning: 'สวัสดีตอนเช้า!',
    johnsMedicine: 'ยาของจอห์น',
    afterBreakfast: 'หลังอาหารเช้า',
    daily: 'ทุกวัน',
    upcomingToday: 'ยาที่กำลังจะมาถึงวันนี้',
    vitaminD: 'วิตามินดี',
    metformin: 'เมตฟอร์มิน',
  },
};