import type { Lang } from "./types";

/* The few words around the guides, in every language. A new language needs an entry here, its code in LANGS (types.ts) and its guides in index.ts; pages, links and the sitemap follow by themselves. */

type Words = {
  /** The language in its own words */
  name: string;
  /** For dates */
  locale: string;
  guides: string;
  also: string;
  by: string;
  next: string;
  ask: string;
  /** Above something to try out */
  tryit: string;
  /** Around the chapters of a long page */
  chapters: { count: string; all: string; one: string; list: string; next: string; back: string };
  card: string;
  get: string;
  about: string;
  list: { title: string; description: string; heading: string; short: string };
};

export const WORDS: Record<Lang, Words> = {
  en: {
    name: "English",
    locale: "en-GB",
    guides: "Guides",
    also: "Also in",
    by: "By the AKgroupz team · Updated",
    next: "Read next",
    ask: "Questions people ask",
    tryit: "Try it",
    chapters: { count: "{n} short chapters. Tap one to open it.", all: "Open all", one: "One at a time", list: "All chapters", next: "Next chapter", back: "Previous chapter" },
    card: "Our own free rewards app: play quick games, collect coins and pick from the rewards shown in the app. Nothing to pay. For ages 18 and over.",
    get: "Get it on Google Play",
    about: "About Clinko",
    list: {
      title: "Guides: Free Rewards Apps, Play and Earn Games, Puzzles | AKgroupz",
      description: "Honest guides from the makers of Clinko: free earning apps, play-and-earn games, legit or fake, games that give gift cards, and how to solve arrow puzzles.",
      heading: "Straight answers about free rewards apps and games",
      short: "Which apps are genuine, how free games can afford rewards, and where to be careful. We make apps like these ourselves, so we can also tell you what happens on the inside.",
    },
  },
  hi: {
    name: "हिन्दी",
    locale: "hi-IN",
    guides: "गाइड",
    also: "और भाषाओं में",
    by: "AKgroupz टीम ने लिखा · अपडेट",
    next: "और पढ़ें",
    ask: "लोग यह भी पूछते हैं",
    tryit: "खुद आज़माएं",
    chapters: { count: "{n} छोटे हिस्से। जो पढ़ना हो, उस पर टैप करें।", all: "सब खोलें", one: "एक-एक करके", list: "सभी हिस्से", next: "अगला हिस्सा", back: "पिछला हिस्सा" },
    card: "हमारा अपना फ्री रिवॉर्ड ऐप: गेम खेलो, कॉइन जमा करो और ऐप में दिख रहे रिवॉर्ड चुनो। कोई पैसा नहीं लगता। सिर्फ 18+ के लिए।",
    get: "Google Play पर देखें",
    about: "Clinko के बारे में",
    list: {
      title: "पैसा कमाने वाला गेम और फ्री रिवॉर्ड ऐप: सही जानकारी | AKgroupz",
      description: "Clinko बनाने वालों की सीधी जानकारी: पैसा कमाने वाला गेम, बिना पैसा लगाए अर्निंग ऐप, रियल या फेक की जांच और रिडीम कोड के असली तरीके।",
      heading: "फ्री रिवॉर्ड ऐप और गेम की सीधी जानकारी",
      short: "कौन सा ऐप असली है, गेम इनाम कैसे दे पाते हैं और कहां संभल कर रहना है। हम खुद ऐसे ऐप बनाते हैं, इसलिए अंदर की बात भी बताते हैं।",
    },
  },
  es: {
    name: "Español",
    locale: "es",
    guides: "Guías",
    also: "También en",
    by: "Por el equipo de AKgroupz · Actualizado el",
    next: "Sigue leyendo",
    ask: "Preguntas frecuentes",
    tryit: "Pruébalo",
    chapters: { count: "{n} capítulos cortos. Toca uno para abrirlo.", all: "Abrir todos", one: "De uno en uno", list: "Todos los capítulos", next: "Siguiente capítulo", back: "Capítulo anterior" },
    card: "Nuestra propia app de recompensas gratis: juega partidas cortas, reúne monedas y elige entre las recompensas que muestra la app. No se paga nada. Solo para mayores de 18 años.",
    get: "Ver en Google Play",
    about: "Sobre Clinko",
    list: {
      title: "Juegos y apps de recompensas gratis: guías claras | AKgroupz",
      description: "Guías claras de los creadores de Clinko: juegos para ganar dinero, cómo saber si una app es real o falsa y cómo resolver juegos de flechas.",
      heading: "Respuestas claras sobre juegos y apps de recompensas",
      short: "Qué apps son serias, cómo puede dar premios un juego gratis y dónde hay que tener cuidado. Nosotros hacemos apps así, por eso también contamos cómo funcionan por dentro.",
    },
  },
  pt: {
    name: "Português",
    locale: "pt-BR",
    guides: "Guias",
    also: "Também em",
    by: "Pela equipe AKgroupz · Atualizado em",
    next: "Leia também",
    ask: "Perguntas frequentes",
    tryit: "Experimente",
    chapters: { count: "{n} capítulos curtos. Toque em um para abrir.", all: "Abrir todos", one: "Um de cada vez", list: "Todos os capítulos", next: "Próximo capítulo", back: "Capítulo anterior" },
    card: "Nosso próprio app de recompensas grátis: jogue partidas curtas, junte moedas e escolha entre as recompensas mostradas no app. Não se paga nada. Só para maiores de 18 anos.",
    get: "Ver no Google Play",
    about: "Sobre o Clinko",
    list: {
      title: "Jogos e apps de recompensas grátis: guias diretos | AKgroupz",
      description: "Guias diretos de quem criou o Clinko: jogo que ganha dinheiro, como saber se um app é confiável ou golpe e como resolver jogos de setas.",
      heading: "Respostas diretas sobre jogos e apps de recompensas",
      short: "Quais apps são sérios, como um jogo grátis consegue dar prêmios e onde é preciso ter cuidado. Nós fazemos apps assim, então também contamos como funciona por dentro.",
    },
  },
  fr: {
    name: "Français",
    locale: "fr",
    guides: "Guides",
    also: "Aussi en",
    by: "Par l'équipe AKgroupz · Mis à jour le",
    next: "À lire ensuite",
    ask: "Questions fréquentes",
    tryit: "À vous d’essayer",
    chapters: { count: "{n} chapitres courts. Touchez-en un pour l’ouvrir.", all: "Tout ouvrir", one: "Un par un", list: "Tous les chapitres", next: "Chapitre suivant", back: "Chapitre précédent" },
    card: "Notre propre appli de récompenses gratuite : jouez de courtes parties, collectez des pièces et choisissez parmi les récompenses affichées dans l'appli. Rien à payer. Réservée aux plus de 18 ans.",
    get: "Voir sur Google Play",
    about: "À propos de Clinko",
    list: {
      title: "Jeux et applis à récompenses gratuits : nos guides | AKgroupz",
      description: "Des guides clairs par les créateurs de Clinko : jeux pour gagner de l'argent, appli fiable ou arnaque, et comment réussir un jeu de flèches.",
      heading: "Des réponses claires sur les jeux et applis à récompenses",
      short: "Quelles applis sont sérieuses, comment un jeu gratuit peut offrir des récompenses et où il faut faire attention. Nous créons ce genre d'applis, alors nous expliquons aussi l'envers du décor.",
    },
  },
  de: {
    name: "Deutsch",
    locale: "de",
    guides: "Ratgeber",
    also: "Auch auf",
    by: "Vom AKgroupz-Team · Aktualisiert am",
    next: "Weiterlesen",
    ask: "Häufige Fragen",
    tryit: "Selbst ausprobieren",
    chapters: { count: "{n} kurze Kapitel. Zum Öffnen antippen.", all: "Alle öffnen", one: "Einzeln lesen", list: "Alle Kapitel", next: "Nächstes Kapitel", back: "Voriges Kapitel" },
    card: "Unsere eigene kostenlose Prämien-App: kurze Spiele spielen, Münzen sammeln und aus den Prämien wählen, die die App anzeigt. Kostet nichts. Nur für Erwachsene ab 18.",
    get: "Bei Google Play ansehen",
    about: "Über Clinko",
    list: {
      title: "Kostenlose Prämien-Apps und Spiele: Ratgeber | AKgroupz",
      description: "Klare Ratgeber von den Machern von Clinko: mit Spielen Geld verdienen, seriöse Apps erkennen und Pfeil-Puzzles lösen.",
      heading: "Klare Antworten zu kostenlosen Prämien-Apps und Spielen",
      short: "Welche Apps seriös sind, wie ein kostenloses Spiel Prämien geben kann und wo Vorsicht gilt. Wir machen selbst solche Apps und erzählen deshalb auch, wie es innen aussieht.",
    },
  },
  ar: {
    name: "العربية",
    locale: "ar-u-nu-latn",
    guides: "أدلة",
    also: "بلغات أخرى",
    by: "كتبه فريق AKgroupz · آخر تحديث",
    next: "اقرأ أيضاً",
    ask: "أسئلة شائعة",
    tryit: "جرّب بنفسك",
    chapters: { count: "عدد الأقسام القصيرة: {n}. اضغط على أي قسم لفتحه.", all: "افتح الكل", one: "قسماً بعد قسم", list: "كل الأقسام", next: "القسم التالي", back: "القسم السابق" },
    card: "تطبيق المكافآت المجاني الخاص بنا: العب جولات قصيرة، واجمع العملات، واختر من المكافآت المعروضة داخل التطبيق. لا تدفع شيئاً. لمن بلغ 18 عاماً فأكثر.",
    get: "شاهده في Google Play",
    about: "عن Clinko",
    list: {
      title: "ألعاب وتطبيقات المكافآت المجانية: أدلة واضحة | AKgroupz",
      description: "أدلة واضحة من صنّاع Clinko: ألعاب ربح المال بدون إيداع، وكيف تعرف التطبيق الصادق من الاحتيال، وكيف تحل لعبة الأسهم.",
      heading: "إجابات واضحة عن ألعاب وتطبيقات المكافآت",
      short: "أي التطبيقات جاد، وكيف تقدم لعبة مجانية مكافآت، وأين يجب الحذر. نحن نصنع تطبيقات كهذه، لذلك نخبرك أيضاً بما يحدث في الداخل.",
    },
  },
  id: {
    name: "Bahasa Indonesia",
    locale: "id",
    guides: "Panduan",
    also: "Bahasa lain",
    by: "Oleh tim AKgroupz · Diperbarui",
    next: "Baca juga",
    ask: "Pertanyaan yang sering muncul",
    tryit: "Coba sendiri",
    chapters: { count: "{n} bab singkat. Ketuk satu untuk membukanya.", all: "Buka semua", one: "Satu per satu", list: "Semua bab", next: "Bab berikutnya", back: "Bab sebelumnya" },
    card: "Aplikasi hadiah gratis buatan kami: mainkan ronde singkat, kumpulkan koin, dan pilih dari hadiah yang tampil di aplikasi. Tidak ada yang perlu dibayar. Khusus usia 18 tahun ke atas.",
    get: "Lihat di Google Play",
    about: "Tentang Clinko",
    list: {
      title: "Game dan Aplikasi Berhadiah Gratis: Panduan Jelas | AKgroupz",
      description: "Panduan jelas dari pembuat Clinko: game penghasil uang, cara mengenali aplikasi asli atau penipuan, dan cara menyelesaikan game panah.",
      heading: "Jawaban jelas tentang game dan aplikasi berhadiah",
      short: "Aplikasi mana yang serius, bagaimana game gratis bisa memberi hadiah, dan di mana harus berhati-hati. Kami sendiri membuat aplikasi seperti ini, jadi kami juga menceritakan bagian dalamnya.",
    },
  },
};

export const isRtl = (lang: Lang) => lang === "ar";
/** Scripts whose signs above and below the letters need more room between the lines */
export const isTall = (lang: Lang) => lang === "ar" || lang === "hi";
