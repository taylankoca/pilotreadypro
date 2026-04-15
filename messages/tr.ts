const messages = {
  meta: {
    title: "Pilot Ready Pro",
    description: "Pilot eğitimi değerlendirme platformu",
  },
  nav: {
    home: "Ana sayfa",
    dashboard: "Panel",
    login: "Giriş yap",
    logout: "Çıkış",
  },
  home: {
    heroTitle: "Daha akıllı çalışın. Güvenle geçin.",
    heroSubtitle:
      "Anında geri bildirim ve zamanlı oturumlarla uçuş hattı için pratik odaklı değerlendirmeler.",
    ctaLogin: "Giriş yap",
    ctaDashboard: "Panele git",
    featureTimed: "20 dakikalık zamanlı sınavlar",
    featureRandom: "Rastgele sorular",
    featureReview: "Ayrıntılı inceleme",
  },
  auth: {
    loginErrorInvalid: "E-posta veya şifre hatalı.",
    loginErrorSession: "Oturum süresi doldu. Lütfen tekrar giriş yapın.",
    loginErrorMissing: "E-posta ve şifre gerekli.",
    loginTitle: "Giriş yap",
    loginSubtitle: "Pilot Ready Pro hesabınızla giriş yapın.",
    email: "E-posta",
    password: "Şifre",
    submit: "Devam",
    forgot: "Şifrenizi mi unuttunuz?",
    forgotTitle: "Şifreyi sıfırla",
    forgotSubtitle:
      "E-postanızı girin. Bu demoda yalnızca bir onay mesajı gösterilir.",
    forgotSubmit: "İstek gönder",
    forgotSuccess:
      "Bu adres için bir hesap varsa kısa süre içinde talimat alırsınız.",
  },
  dashboard: {
    title: "Eğitim",
    subtitle: "Başlamak için bir sınav seçin.",
    startQuiz: "Sınavı başlat",
    minutes: "20 dk",
    questions: "20 soru",
    needLogin: "Eğitim paneline erişmek için giriş yapın.",
  },
  quiz: {
    timer: "Kalan süre",
    progress: "Soru",
    of: "/",
    correct: "Doğru",
    incorrect: "Yanlış",
    next: "İleri",
    finish: "Bitir",
    selectAnswer: "Bir yanıt seçin",
    noSession: "Sınav oturumu yok. Panele dönün.",
  },
  results: {
    title: "Sonuçlar",
    scoreLabel: "Puan",
    percentLabel: "Yüzde",
    feedbackExcellent: "Olağanüstü performans.",
    feedbackGreat: "Sağlam iş—tutarlılığı artırın.",
    feedbackGood: "İyi çaba—zayıf alanları gözden geçirin.",
    feedbackNeedsWork: "Konuyu gözden geçirin ve hazır olunca tekrar deneyin.",
    review: "Soru incelemesi",
    yourAnswer: "Yanıtınız",
    correctAnswer: "Doğru yanıt",
    unanswered: "Yanıtsız",
    backHome: "Ana sayfa",
    retake: "Tekrar dene",
    noResults: "Gösterilecek sonuç yok. Önce bir sınavı tamamlayın.",
  },
  consent: {
    title: "Çerezler ve analitik",
    description:
      "Platformu geliştirmek için isteğe bağlı analitik kullanıyoruz. Gerekli olmayan çerezleri kabul veya reddedebilirsiniz.",
    accept: "Kabul et",
    reject: "Reddet",
  },
  footer: {
    credit: "Pilot Ready Pro",
    by: "—",
    author: "Taylan Koca",
  },
};

export type MessageDictionary = typeof messages;
export default messages;
