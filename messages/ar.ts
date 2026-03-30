import type { MessageDictionary } from "./en";

const messages: MessageDictionary = {
  meta: {
    title: "Pilot Ready Pro",
    description: "منصة تقييم تدريب الطيارين",
  },
  nav: {
    home: "الرئيسية",
    dashboard: "لوحة التحكم",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
  },
  home: {
    heroTitle: "تدرّب بذكاء. نجح بثقة.",
    heroSubtitle:
      "تقييمات عملية مع تغذية راجعة فورية وجلسات زمنية مناسبة لخط الطيران.",
    ctaLogin: "تسجيل الدخول",
    ctaDashboard: "اذهب إلى لوحة التحكم",
    featureTimed: "اختبارات زمنية 20 دقيقة",
    featureRandom: "أسئلة عشوائية",
    featureReview: "مراجعة مفصلة",
  },
  auth: {
    loginTitle: "تسجيل الدخول",
    loginSubtitle: "تسجيل دخول تجريبي للعرض.",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    submit: "متابعة",
    forgot: "نسيت كلمة المرور؟",
    forgotTitle: "إعادة تعيين كلمة المرور",
    forgotSubtitle: "أدخل بريدك. في هذا العرض نعرض رسالة تأكيد فقط.",
    forgotSubmit: "إرسال الطلب",
    forgotSuccess: "إن وُجد حساب لهذا العنوان ستصلك تعليمات قريبًا.",
  },
  dashboard: {
    title: "التدريب",
    subtitle: "اختر اختبارًا للبدء.",
    startQuiz: "بدء الاختبار",
    minutes: "20 د",
    questions: "20 سؤالًا",
    needLogin: "سجّل الدخول للوصول إلى لوحة التدريب.",
  },
  quiz: {
    timer: "الوقت المتبقي",
    progress: "سؤال",
    of: "من",
    correct: "صحيح",
    incorrect: "خطأ",
    next: "التالي",
    finish: "إنهاء",
    selectAnswer: "اختر إجابة",
    noSession: "لا توجد جلسة. ابدأ من لوحة التحكم.",
  },
  results: {
    title: "النتائج",
    scoreLabel: "النتيجة",
    percentLabel: "النسبة",
    feedbackExcellent: "أداء ممتاز.",
    feedbackGreat: "عمل جيد—واصل الاتساق.",
    feedbackGood: "جهد جيد—راجع النقاط الضعيفة.",
    feedbackNeedsWork: "راجع المادة ثم أعد المحاولة.",
    review: "مراجعة الأسئلة",
    yourAnswer: "إجابتك",
    correctAnswer: "الإجابة الصحيحة",
    unanswered: "بدون إجابة",
    backHome: "الرئيسية",
    retake: "إعادة الاختبار",
    noResults: "لا توجد نتائج. أكمل اختبارًا أولًا.",
  },
  consent: {
    title: "ملفات تعريف الارتباط والتحليلات",
    description:
      "نستخدم تحليلات اختيارية لتحسين المنصة. يمكنك رفض ملفات تعريف الارتباط غير الضرورية.",
    accept: "قبول",
    reject: "رفض",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "بواسطة",
    author: "Taylan Koca",
  },
};

export default messages;
