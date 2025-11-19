import { Dictionary } from "@/lib/i18n/types";

export const dictionary: Dictionary = {
  languageLabel: "O'zbekcha",
  localeSwitcher: "Tilni tanlang",
  navigation: [
    { slug: "", label: "Bosh sahifa" },
    { slug: "solutions", label: "Yechimlar" },
    { slug: "software-development", label: "Dasturiy ishlab chiqish" },
    { slug: "cash-solutions", label: "Kassa yechimlari" },
    { slug: "import-substitution", label: "Import o'rnini bosish" },
    { slug: "clients", label: "Mijozlar" },
    { slug: "partners", label: "Hamkorlar" },
    { slug: "about", label: "Kompaniya haqida" },
    { slug: "contact", label: "Aloqa" },
    { slug: "adm", label: "ADM portali" }
  ],
  shared: {
    tagline: "Moliyaviy ko'priklar. Bugundan kelajakka",
    contact: {
      heading: "Biz bilan bog'laning, vazifalaringizni muhokama qiling va FinBridge biznesingizga qanday yordam berishini bilib oling",
      addressLabel: "Manzil",
      address: "Nestone, block-E, office-009, Toshkent, O'zbekiston",
      emailLabel: "Elektron pochta",
      email: "mail@finbridge.uz",
      phoneLabel: "Telefon",
      phones: ["+998 (97) 725 77-23", "+998 (97) 101 27-72"]
    },
    clients: [
      {
        name: "Hamkorbank",
        highlight:
          "Hamkorbank FinBridge'ga ATM va self-servis tarmog'ining ishonchliligini oshirish uchun tayanadi. Hamkorligimiz moliyaviy operatsiyalar samaradorligini oshirish va eng yuqori xavfsizlik standartlarini saqlashga qaratilgan.",
        description:
          "Hamkorbank — O'zbekistondagi eng yirik xususiy banklardan biri bo'lib, innovatsion bank yechimlari hamda korporativ va chakana mijozlarga e'tibori bilan tanilgan. Bank kreditlar, omonatlar va raqamli xizmatlar kabi keng moliyaviy portfelni taqdim etadi.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/HamkorBank-01-1.png"
      },
      {
        name: "Davrbank",
        highlight:
          "FinBridge Davrbank uchun raqamli bank tizimlarini optimallashtirishda muhim rol o'ynaydi va mijozlar uchun self-servis imkoniyatlarini kengaytiradi. Yechimlarimiz bankka uzluksiz, xavfsiz va qulay real vaqt tranzaksiyalarini ta'minlashga yordam beradi.",
        description:
          "Davrbank — O'zbekistonda jadal rivojlanayotgan tijorat banki bo'lib, jismoniy shaxslar va kichik biznes uchun zamonaviy moliyaviy xizmatlarni taklif etadi. Bank mijozlarga yo'naltirilgan yondashuvi va yangi texnologiyalarni joriy etishga intilishi bilan ajralib turadi.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/DAVR_BANK-01.png"
      },
      {
        name: "Eurasian Bank",
        highlight:
          "Eurasian Bank self-servis tizimlari samaradorligini oshirish va bank mahsulotlaridan foydalanish qulayligini yaxshilash uchun FinBridge bilan hamkorlik qiladi.",
        description:
          "Eurasian Bank — Qozog'istondagi yetakchi xususiy banklardan biri bo'lib, jismoniy va yuridik shaxslar uchun keng moliyaviy xizmatlarni ko'rsatadi hamda raqamli texnologiyalarni faol joriy etadi.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/cdnlogo.com_eurasian-bank.svg"
      },
      {
        name: "IpotekaBank",
        highlight:
          "FinBridge IpotekaBankga ipoteka va raqamli xizmatlarni optimallashtirib, keng mijozlar bazasi uchun bank operatsiyalarini tez va ishonchli bajarishga yordam beradi.",
        description:
          "IpotekaBank — ipoteka kreditlash va uy-joy sektorini rivojlantirishga ixtisoslashgan davlat banki bo'lib, chakana va korporativ bank xizmatlarida katta tajribaga ega.",
        logo: "https://finbridge.uz/wp-content/uploads/2025/08/ipotekabank-01.png"
      }
    ]
  },
  home: {
    hero: {
      title: "FinBridge",
      highlight: "Moliyaviy ko'priklar. Bugundan kelajakka",
      description:
        "Bizning vazifamiz bank amaliyotlarini avtomatlashtiradigan va optimallashtiradigan ilg'or, ishonchli yechimlarni joriy etishdir. Ular foydalanuvchilar uchun qulay, samarali va xavfsiz bo'lishini ta'minlaydi.",
      extended:
        "FinBridge banklar uchun avtomatlashtirilgan depozit mashinalari, bankomatlar va ma'muriy kassalarni o'z ichiga olgan to'liq yechimlar majmuasini taklif etadi. Mahsulotlarimiz yuqori tezlikdagi va xavfsiz operatsiyalarni, bank tizimlari bilan integratsiyani hamda Uzcard, Humo, Visa, Mastercard va Paynet to'lov tarmoqlarini qo'llab-quvvatlaydi.",
      primaryCta: { label: "Biz bilan bog'lanish", href: "contact" },
      secondaryCta: { label: "FinBridge yechimlari", href: "solutions" },
      downloadCta: { label: "Prezentatsiyani yuklab oling", href: "#download" }
    },
    pillars: [
      {
        title: "Avtomatlashtirilgan depozit mashinalari (ADM)",
        description:
          "Naqd pulni qabul qilish va qayta ishlash jarayonlarini optimallashtirib, samaradorlik va xavfsizlikni oshiramiz.",
        href: "solutions#adm"
      },
      {
        title: "Bankomatlar (ATM)",
        description:
          "Bankomat parkini boshqarish uchun xavfsizlik va mijozlar qulayligiga yo'naltirilgan innovatsion yechimlarni taqdim etamiz.",
        href: "solutions#atm"
      },
      {
        title: "Ma'muriy kassalar",
        description:
          "Kassir ishlarini avtomatlashtiruvchi zamonaviy tizimlarni joriy qilib, tezlik, aniqlik va nazoratni kuchaytiramiz.",
        href: "solutions#cash-desks"
      }
    ],
    why: {
      title: "Nega FinBridge bilan hamkorlik qilish kerak?",
      description:
        "FinBridge yuqori yuklamalarda ham barqaror ishlaydigan va turli tizimlarga bemalol ulanadigan to'lov yechimlariga ixtisoslashgan IT xizmatlarini taqdim etadi. Bizning yechimlarimiz banklar, to'lov tizimlari va self-servis terminallari operatorlari uchun ishonchlilik va samaradorlik talablariga javob beradi.",
      closing:
        "Biz oson kengayadigan va moslashuvchan modul to'lov arxitekturalarini yaratamiz. FinBridge bilan siz bugungi maqsadlarni kelajakdagi o'sish bilan bog'laydigan moliyaviy ko'priklarni barpo etasiz."
    },
    flow: {
      title: "FinBridge ekotizimi qanday ishlaydi",
      subtitle: "Bank infratuzilmasi va tashqi xizmatlarni yagona platformada birlashtiruvchi arxitektura",
      steps: [
        {
          title: "ATM va ADM integratsiyasi",
          description:
            "GRG va Hyosung qurilmalari FinBridge xavfsiz shlyuzi orqali bank tizimiga ulanadi va operatsiyalar doimiy monitoring qilinadi."
        },
        {
          title: "Tashqi to'lov tarmoqlari",
          description:
            "Visa, Uzcard, Humo va Paynet bank shinasiga integratsiya qilinib, kassalar va bankomatlar orqali operatsiyalarni FinBridge yordamida amalga oshirish imkonini beradi."
        },
        {
          title: "Monitoring va ma'lumotlar",
          description:
            "Tranzaksiyalar va qurilmalar holati real vaqt rejimida tahlil qilinadi, ma'lumotlar IABS bazasiga uzatilib, tezkor choralar ko'riladi."
        },
        {
          title: "Naqd pulni qayta ishlash",
          description:
            "Bank kassalari FinBridge orqali naqd pulni tezkor qayta ishlaydi va ichki hamda tashqi to'lov tizimlari bilan integratsiyani ta'minlaydi."
        }
      ]
    },
    trust: {
      title: "Mijozlarimiz safiga qo'shiling",
      intro:
        "Mijozlarimiz FinBridge'ni ishonchli mahsulotlari, yuqori unumdorligi va konkret biznes maqsadlariga moslashuvchan yechimlari uchun tanlaydi.",
      items: [
        {
          title: "Ishonchli platformalar",
          description:
            "Biz eng qat'iy xavfsizlik va barqarorlik talablari asosida dasturiy ta'minot yaratamiz."
        },
        {
          title: "Yuqori o'tkazuvchanlik",
          description:
            "Tizimlarimiz katta hajmdagi tranzaksiyalarni tez va barqaror qayta ishlaydi."
        },
        {
          title: "Moslashuvchan yondashuv",
          description:
            "Har bir joriy etish muassasaning o'ziga xos ehtiyojlariga moslab sozlanadi."
        },
        {
          title: "Mutaxassis jamoa",
          description:
            "FinBridge mutaxassislari bank sohasidagi muhim tizimlarni yaratish bo'yicha ko'p yillik tajribaga ega."
        }
      ]
    },
    clients: {
      title: "Mijozlarimiz",
      subtitle: "FinBridge'ga ishongan tashkilotlar",
      cta: { label: "Barcha voqealar", href: "clients" }
    }
  },
  about: {
    hero: {
      title: "FinBridge haqida",
      intro:
        "FinBridge moliya bozorlari va bank avtomatlashtirishini yangi yondashuv bilan rivojlantiradi. Muhandislarimiz tajriba va innovatsiyani birlashtirib, mijozlarimiz muvaffaqiyatini ta'minlaydigan yechimlarni yaratadi."
    },
    focus: {
      paragraphs: [
        "Texnologiya va moliyaviy xizmatlar bo'yicha ko'p yillik tajribamiz sanoat bilimlari va zamonaviy amaliyotlarni uyg'unlashtirib, yuqori natijalarga erishishga yordam beradi.",
        "Biz sinovdan o'tgan metodologiyalar va ilg'or vositalardan foydalanib, murakkab avtomatlashtirish vazifalarini hal qilamiz hamda mijozlarga biznes maqsadlarini amalga oshirish uchun zarur resurslarni beramiz."
      ]
    },
    values: {
      title: "Bizni ajratib turadigan jihatlar",
      items: [
        {
          title: "Professional tajriba",
          description:
            "Chuqur soha bilimlari va ishonchli natijalar asosida yuqori sifatli mahsulot va xizmatlarni yetkazib beramiz."
        },
        {
          title: "Sinovdan o'tgan strategiyalar",
          description:
            "Tarixiy ma'lumotlar, bozor tendensiyalari va zamonaviy texnologiyalarni birlashtirgan yondashuvlarimiz amalda sinovdan o'tgan."
        },
        {
          title: "Individual qo'llab-quvvatlash",
          description:
            "Har bir tashkilot uchun mos konsultatsiyalar berib, texnologik investitsiyalarni barqaror o'sishga aylantiramiz."
        }
      ]
    },
    mission: {
      title: "Bizning missiyamiz",
      paragraphs: [
        "Biz mijozlarning farovonligi va raqobatbardoshligini ta'minlaydigan yechimlar orqali moliya bozorlari va bank avtomatlashtirishiga yangi sifat bag'ishlaymiz.",
        "Har bir loyihada shaffoflik, halollik va samaradorlik prinsiplariga amal qilamiz, bu esa uzoq muddatli ishonchli hamkorlikni yaratadi.",
        "Maqsadimiz — murakkab moliyaviy va texnologik muhitda mijozlarimizga ishonch bilan harakat qilishlari uchun zarur vosita va yordamni taqdim etish."
      ]
    }
  },
  solutions: {
    hero: {
      title: "FinBridge yechimlari",
      description:
        "Biz dasturiy ta'minot va ekspert xizmatlarini uyg'unlashtirib, banklarga naqd pulni boshqarish, self-servis qurilmalar va raqamli kanallarni ishonch bilan nazorat qilish imkonini beramiz."
    },
    categories: [
      {
        title: "Avtomatlashtirilgan depozit mashinalari (ADM)",
        description:
          "Bank infratuzilmasiga xavfsiz ulanish va FinBridge monitoringi bilan naqd pulni qabul qilish va qayta ishlash.",
        href: "cash-solutions#adm"
      },
      {
        title: "Bankomatlar (ATM)",
        description:
          "Uzcard, Humo, Visa, Mastercard va Paynet tarmoqlarini qo'llab-quvvatlovchi to'liq bankomat parkini boshqarish.",
        href: "solutions#atm"
      },
      {
        title: "Ma'muriy kassalar",
        description:
          "Filial ishini tezlashtiradigan va jarayonlarni shaffof qiladigan avtomatlashtirilgan kassir tizimlari.",
        href: "cash-solutions#cash-desks"
      },
      {
        title: "Kassa yechimlari",
        description:
          "Cash Management.FB kutish vaqtini qisqartiradi, naqd pullarni nazorat qiladi va kassirlarga tushadigan yukni kamaytiradi.",
        href: "cash-solutions"
      },
      {
        title: "Dasturiy ta'minot ishlab chiqish",
        description:
          "Zamonaviy texnologiyalar va chaqqon yondashuv orqali kengaytiriladigan bank tizimlarini loyihalashtirib, modernizatsiya qilamiz.",
        href: "software-development"
      },
      {
        title: "Import o'rnini bosish",
        description:
          "FinBridge mahsulotlari xorijiy dasturiy ta'minotni xavfsizlik va samaradorlikni saqlagan holda almashtiradi.",
        href: "import-substitution"
      }
    ]
  },
  software: {
    hero: {
      title: "Dasturiy ta'minot ishlab chiqish",
      tagline: "Biz murakkab vazifalarni hal qilamiz va yuqori yuklamali ilovalarni yetkazib beramiz.",
      description:
        "Jamoalarimiz tranzaksiyani qayta ishlash, bankomatlarni boshqarish va kassir jarayonlarini avtomatlashtirish uchun ishonchli yechimlar yaratishda ilg'or texnologiya va metodologiyalardan foydalanadi."
    },
    strengths: [
      {
        title: "Texnologiyaga tayanganmiz",
        description:
          "Bozor bilan birga rivojlanadigan, masshtablanadigan va xavfsiz tizimlarni yaratish uchun zamonaviy vositalardan foydalanamiz."
      },
      {
        title: "Butun respublika bo'ylab tajriba",
        description: "O'zbekistondagi yetakchi tashkilotlar bilan murakkab loyihalarni amalga oshirish tajribasiga egamiz."
      },
      {
        title: "Natijaga yo'naltirilganmiz",
        description:
          "Har bir bosqichda mijozlarning biznes maqsadlari bilan uyg'unlashib, uzoq muddatli o'sishni qo'llab-quvvatlaymiz."
      }
    ],
    services: {
      title: "Xizmat ko'lami",
      intro:
        "Banklar va moliyaviy tashkilotlar uchun dasturiy ta'minotning to'liq hayotiy tsiklini qamrab olamiz.",
      items: [
        "Arxitekturani loyihalash va rejalashtirish",
        "Prototip yaratish va funksional sinov",
        "To'liq miqyosli yechim ishlab chiqish",
        "Yangi tizimlarni mavjud infratuzilmaga integratsiya qilish",
        "Ma'lumotlarni ko'chirish va sinxronlashtirish",
        "Ishga tushirilgandan keyingi qo'llab-quvvatlash"
      ]
    },
    technologies: {
      title: "Foydalanadigan texnologiyalar",
      items: [
        "Dasturlash tillari: C#, Java, PHP, JavaScript, Python",
        "Platformalar: .NET, .NET Core, Linux, Windows",
        "Texnologiyalar: OpenAPI, WPF, MySQL, Oracle, ASP.NET, SQLite, PostgreSQL, Bootstrap"
      ]
    },
    modernization: {
      title: "Modernizatsiya imkoniyatlari",
      items: [
        "Yuqori yuklamali barqaror tizimlar muhandisligi",
        "Eskirgan ilovalarni zamonaviy talablar darajasiga ko'tarish",
        "Yuqori unumli veb-ilovalar ishlab chiqish",
        "To'lovlarni qabul qilish bo'yicha xavfsiz yechimlar yaratish",
        "Self-servis qurilmalari uchun dasturiy ta'minot",
        "Individual talablar uchun moslashtirilgan yechimlar"
      ]
    },
    closing:
      "Mavjud ilovalarni yangilaymiz va har bir vazifa uchun kerakli ekspertizaga ega jamoalarni shakllantiramiz."
  },
  cash: {
    hero: {
      title: "Naqd pul operatsiyalarini avtomatlashtirish",
      description:
        "Cash Management.FB banklar uchun mo'ljallangan naqd pulni boshqarish va monitoring qilish bo'yicha innovatsion platforma."
    },
    challenges: {
      title: "Xizmat ko'rsatish vaqtini tahlil qilish",
      paragraphs: [
        "Tadqiqotlar hatto oddiy operatsiyalar uchun ham mijozlar uzoq kutishini ko'rsatdi.",
        "Odatdagi tashrif to'lov topshirig'ini so'rash, kassir orqali depozit kiritish va operatorga qaytishni o'z ichiga oladi."
      ],
      list: [
        "To'lov topshirig'i uchun o'rtacha kutish: kamida 15 daqiqa",
        "Kassir orqali naqd kiritish vaqti: yana 15 daqiqa",
        "Operatorga qaytish va yana kutish: taxminan 10 daqiqa",
        "Oddiy operatsiyaning umumiy vaqti: 40 daqiqadan ko'p"
      ]
    },
    improvements: {
      title: "Samaradorlikdagi yutuqlar",
      items: [
        "Barcha operatsiyalar uchun bitta oynali xizmat — mijozlar bo'limdan bo'limga o'tmaydi",
        "Mablag'lar darhol hisobga o'tkaziladi",
        "Avtomatik tekshiruvlar kassir yuklamasini kamaytiradi",
        "Naqd pul oqimlarini real vaqtda shaffof nazorat qilish"
      ]
    },
    features: {
      title: "Asosiy imkoniyatlar",
      items: [
        "Keng qamrovli xizmat uchun ko'p tilli interfeys",
        "Qog'oz aylanmasini kamaytiruvchi elektron hujjat almashinuvi",
        "Mijozlar va xodimlar uchun yuqori samaradorlik"
      ]
    },
    conclusion:
      "Xizmat vaqtining qisqarishi mijozlar qoniqishini oshiradi va bank obro'sini mustahkamlaydi, jarayonlarni hamma uchun qulay qiladi."
  },
  import: {
    hero: {
      title: "FinBridge — import o'rnini bosishdagi hamkoringiz",
      description:
        "Biz xalqaro samaradorlik va xavfsizlik standartlariga javob beradigan, xorijiy mahsulotlarni to'liq almashtira oladigan mahalliy moliyaviy texnologiyalarni yaratamiz."
    },
    reasons: {
      title: "Nega FinBridge",
      items: [
        "Mahalliy talablarni inobatga olgan self-servis va avtomatlashtirilgan qurilmalar uchun ishonchli yechimlar",
        "Raqobatbardoshlikni saqlovchi yuqori xavfsizlik va sifat standartlari",
        "Ortiqcha xarajatlarsiz mavjud tizimlar bilan moslashuvchan integratsiya"
      ]
    },
    offerings: [
      {
        title: "Bankomat va kiosk dasturi",
        description:
          "FinBridge dasturlari self-servis qurilmalarini uzluksiz ishlatadi va import yechimlar o'rnini funksionallikni yo'qotmasdan bosadi."
      },
      {
        title: "To'lov tizimlari va Open API",
        description:
          "To'lovlarni qabul qilish va tranzaksiyalarni boshqarish uchun Open API'ni to'liq qo'llab-quvvatlaydigan platformalarni joriy etamiz."
      },
      {
        title: "Qo'llab-quvvatlash va xizmat ko'rsatish",
        description:
          "Joriy etish va o'qitishdan boshlab, mavjud tizimlarni uzluksiz takomillashtirishgacha bo'lgan to'liq qo'llab-quvvatlashni taqdim etamiz."
      }
    ],
    cases: {
      title: "Mijoz hikoyalari",
      description:
        "Hamkorbank va Eurasian Bank uchun xorijiy komponentlarni muvaffaqiyatli almashtirdik, barqarorlik va yuqori xavfsizlikni ta'minladik."
    },
    support: {
      title: "Har bir bosqichda yo'l-yo'riq",
      description:
        "FinBridge o'tish jarayonida mijozlarni kuzatib boradi, trening, tizim sozlamalari va silliq migratsiyani ta'minlaydi."
    },
    cta: { label: "Aloqa", href: "contact" }
  },
  clientsPage: {
    hero: {
      title: "Bizga ishonadigan mijozlar",
      description:
        "Yetakchi bank va moliyaviy institutlar operatsion samaradorlik va xizmat ishonchliligini oshirish uchun FinBridge bilan hamkorlik qiladi."
    },
    profiles: []
  },
  partners: {
    title: "Hamkorlar",
    description: "Moliyaviy ko'priklar. Bugundan kelajakka"
  },
  contact: {
    hero: {
      title: "Biz bilan bog'laning",
      description:
        "Biz bilan bog'lanib, ustuvor yo'nalishlaringizni muhokama qiling va FinBridge tashkilotingizga qanday yordam berishini bilib oling."
    },
    details: {
      addressLabel: "Manzil",
      emailLabel: "Elektron pochta",
      phoneLabel: "Telefon"
    },
    formNote: "Aloqa formasidan foydalanish uchun brauzeringizda JavaScript'ni yoqing."
  },
  adm: {
    title: "ADM portali",
    description:
      "Bu bo'lim ma'muriy depozit mashinalari uchun mo'ljallangan. Sizni FinBridge'ning himoyalangan portaliga yo'naltiramiz.",
    button: {
      label: "ADM portaliga o'tish",
      href: "http://adm.finbridge.uz:8000/",
      external: true
    }
  },
  footer: {
    rights: "FinBridge.uz — Moliyaviy ko'priklar. Bugundan kelajakka"
  }
};

dictionary.clientsPage.profiles = dictionary.shared.clients;

export default dictionary;
