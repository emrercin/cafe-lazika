export type Locale = "tr" | "en";

type Copy = {
  menu: {
    istanbul: string;
    rize: string;
    branches: string;
    urunler: string;
    magaza: string;
    basvuru: string;
  };
  heroTagline: string;
  heroIntro: string;
  heroFresh: string;
  heroCta: string;
  storyTastyTitle: string;
  storyTastyText: string;
  storyTeaTitle: string;
  storyTeaText: string;
  storyRegionalTitle: string;
  storyRegionalText: string;
  istanbulTitle: string;
  istanbulText: string;
  rizeTitle: string;
  rizeText: string;
  rizeInstagramLead: string;
  rizeInstagramHandle: string;
  rizeInstagramHref: string;
  urunlerTitle: string;
  applicationHeading: string;
  applicationBody: string;
  applicationFooter: string;
  contactPhoneDisplay: string;
  contactPhoneHref: string;
  contactEmails: string[];
  formTitle: string;
  formSubtitle: string;
  formLabels: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    investmentRange: string;
    message: string;
    consent: string;
    submit: string;
    submitting: string;
    privacy: string;
  };
  formPlaceholders: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    message: string;
  };
  investmentLabels: [string, string, string, string];
  footer: string;
};

export const copyByLocale: Record<Locale, Copy> = {
  tr: {
    menu: {
      istanbul: "İstanbul",
      rize: "Rize",
      branches: "Şubeler",
      urunler: "Ürünler",
      magaza: "Mağaza",
      basvuru: "Başvuru",
    },
    heroTagline: "~ Tazeliğin Adresi ~",
    heroIntro:
      "Café Lazika'nın dünyaya vermek istediği mesaj çok sade: Her şey taze, her zaman taze. Ardeşen'deki merkezimize gelen misafirlerimiz, neden diğer şehirlerde olmadığımızı, neden Starbucks'a, Nero'ya ve üçüncü nesil kahvecilere mahkum edildiğimizi sorguluyorlar. Café Lazika projesi aslında sizlerden, sizlerin ilgisinden doğdu.",
    heroFresh:
      "Tüm çaylarımızı taze taze demliyoruz. Tüm pastalarımızı, atıştırmalıklarımızı günlük ve taze olarak hazırlıyoruz. Felsefemize bir şey daha ekledik: Her şey taze, her zaman taze. Kötü çay, kötü kahve ve tatsız gıdalara karşı duruyoruz.",
    heroCta: "Bize ulaşın",
    storyTastyTitle: "Lezzetli Bir Deneyim",
    storyTastyText:
      "Lezzetli Lazika çaylarının yanına, lezzetli kahveler ve atıştırmalıklar ekledik. Asıl önemli olan sizin kendi mekanınız gibi hissetmeniz, keyifli vakit geçirmeniz ve sağlıklı atıştırmalıklarımızla \"çok iyi ya\" hissini yaşamanız.",
    storyTeaTitle: "Çaya Saygıyla Başlayan Yolculuk",
    storyTeaText:
      "Yola çıkarken \"çaya saygı\" dedik. Café Lazika'lar da bu çaya saygının son aşamasıdır. Sizlere çaylarımızı, çayın ve sizin hak ettiğiniz gibi, en iyi şekilde sunmak asıl amacımız.",
    storyRegionalTitle: "Bölgesel El Emekleri",
    storyRegionalText:
      "Café Lazika'nın içinde bir dükkan da bulunuyor. Bölgede el emeği ürünler üreten kadın arkadaşlarımızın ürünlerini sergileyerek, onların size ulaşmasına aracı olmaya çalışıyoruz. Bu bize çok önemli geliyor.",
    istanbulTitle: "İstanbul'da Lazika sıcaklığı",
    istanbulText:
      "Şehrin ritmine uyum sağlarken aynı felsefeyi sürdürüyoruz: taze demleme, günlük lezzetler ve içten bir misafirperverlik.",
    rizeTitle: "Cafe Lazika — Rize",
    rizeText:
      "Café Lazika Rize Çarşı AVM içinde bulunuyor. Misafirlerimizi burada taze çaylarımız, kahvelerimiz, lezzetli tatlı ve atıştırmalıklarla karşılıyoruz.",
    rizeInstagramLead:
      "Instagram hesabımızdan da Café Lazika'daki en yeni gelişmeleri takip edebilirsiniz:",
    rizeInstagramHandle: "@cafelazika",
    rizeInstagramHref: "https://www.instagram.com/cafelazika",
    urunlerTitle: "Ürünlerimiz",
    applicationHeading: "Ailemize Katılın",
    applicationBody:
      "Bunu bir bayilik olarak adlandırmak istemiyoruz çünkü biz, bayilik vermekten ziyade, işimizi seven, bizimle aynı yolda yürümek isteyen, Lazika'yı Anadolu'nun çay ve kahve kültürünü yaşatmak isteyen uzun yol arkadaşları arıyoruz. Eğer kafanızda bir Café Lazika açmak için uygun bir yer varsa, sizi ailemize katılmaya davet ediyoruz.",
    applicationFooter: "Eğer aynı düşünceleri paylaşıyorsanız, lütfen bize haber verin, konuşalım.",
    contactPhoneDisplay: "0464 715 22 27",
    contactPhoneHref: "tel:+904647152227",
    contactEmails: ["info@lazika.com.tr", "seray.sari@lazika.com.tr"],
    formTitle: "Başvuru formu",
    formSubtitle: "Aşağıdaki formu doldurun; ekibimiz en kısa sürede size dönsün.",
    formLabels: {
      fullName: "Ad Soyad",
      email: "E-posta",
      phone: "Telefon",
      location: "Şehir / Ülke",
      investmentRange: "Yatırım Aralığı",
      message: "Mesaj",
      consent:
        "Franchise fırsatları hakkında tarafıma iletişim kurulmasını kabul ediyorum ve gizlilik politikasını onaylıyorum.",
      submit: "Başvuruyu Gönder",
      submitting: "Gönderiliyor...",
      privacy: "Gizlilik Politikası",
    },
    formPlaceholders: {
      fullName: "Ad Soyad",
      email: "ornek@email.com",
      phone: "+90 5XX XXX XX XX",
      location: "İstanbul, Türkiye",
      message: "Lokasyon, yatırım planı ve hedeflerinizi yazın.",
    },
    investmentLabels: ["50.000$ altı", "50.000$ - 100.000$", "100.000$ - 250.000$", "250.000$+"],
    footer: "Cafe Lazika — Tazeliğin adresi",
  },
  en: {
    menu: {
      istanbul: "Istanbul",
      rize: "Rize",
      branches: "Branches",
      urunler: "Products",
      magaza: "Store",
      basvuru: "Apply",
    },
    heroTagline: "~ Where freshness lives ~",
    heroIntro:
      "The message Café Lazika wants to share with the world is simple: everything fresh, always fresh. Guests who visit our hub in Ardeşen ask why we are not yet in other cities — why people should be limited to the big chains and third-wave coffee alone. The Café Lazika project was born from you, from your interest.",
    heroFresh:
      "We brew every tea fresh. We prepare all our cakes and snacks daily and fresh. We added one more line to our philosophy: everything fresh, always fresh. We stand against bad tea, bad coffee, and dull food.",
    heroCta: "Contact us",
    storyTastyTitle: "A delicious experience",
    storyTastyText:
      "Alongside Lazika teas, we added quality coffee and snacks. What matters most is that you feel at home, enjoy your time, and leave with that “this is really good” feeling thanks to our wholesome treats.",
    storyTeaTitle: "A journey that starts with respect for tea",
    storyTeaText:
      'We set out with “respect for tea.” Café Lazika locations are the natural next step. Our goal is to serve our teas the way tea — and you — deserve.',
    storyRegionalTitle: "Regional handmade goods",
    storyRegionalText:
      "Inside Café Lazika there is also a small shop. We showcase handmade products from women makers in the region and try to help their work reach you. That matters deeply to us.",
    istanbulTitle: "Istanbul warmth, same Lazika spirit",
    istanbulText:
      "We keep the same philosophy in the city: fresh brewing, daily flavours, and genuine hospitality that matches the pace of Istanbul.",
    rizeTitle: "Cafe Lazika — Rize",
    rizeText:
      "Café Lazika is inside Rize Çarşı AVM. Here we welcome you with fresh teas, coffee, desserts, and snacks.",
    rizeInstagramLead: "Follow the latest news from Café Lazika on Instagram:",
    rizeInstagramHandle: "@cafelazika",
    rizeInstagramHref: "https://www.instagram.com/cafelazika",
    urunlerTitle: "Our products",
    applicationHeading: "Join our family",
    applicationBody:
      "We do not really want to call this a franchise, because we are looking for long-term partners who love the work, want to walk the same path, and want to keep Lazika and Anatolia’s tea and coffee culture alive — rather than “selling franchises.” If you have a location in mind for a Café Lazika, we invite you to join our family.",
    applicationFooter: "If this resonates with you, please get in touch — let’s talk.",
    contactPhoneDisplay: "+90 464 715 22 27",
    contactPhoneHref: "tel:+904647152227",
    contactEmails: ["info@lazika.com.tr", "seray.sari@lazika.com.tr"],
    formTitle: "Application form",
    formSubtitle: "Fill in the form below and our team will get back to you shortly.",
    formLabels: {
      fullName: "Full Name",
      email: "Email",
      phone: "Phone",
      location: "City / Country",
      investmentRange: "Investment Range",
      message: "Message",
      consent:
        "I agree to be contacted about franchise opportunities and accept the privacy policy.",
      submit: "Send application",
      submitting: "Submitting...",
      privacy: "Privacy Policy",
    },
    formPlaceholders: {
      fullName: "Full name",
      email: "name@email.com",
      phone: "+90 5XX XXX XX XX",
      location: "London, UK",
      message: "Tell us about your market, budget, and goals.",
    },
    investmentLabels: ["Under $50k", "$50k - $100k", "$100k - $250k", "$250k+"],
    footer: "Cafe Lazika — Where freshness lives",
  },
};
