import type { Lang } from "./types";

/* How the guides are sorted on their list, and the words for it. The order is also the order of "Read next". */

export const SUBJECTS = [
  { id: "games", groups: ["spin-win", "scratch", "quiz", "tictactoe", "latent", "luck", "future"] },
  { id: "rewards", groups: ["start", "leaderboard", "bonus", "tasks", "diamonds", "invite", "redeem", "rules"] },
  { id: "arrows", groups: ["a-start", "a-stars", "a-shop", "a-lands", "a-levels", "a-hard", "arrows"] },
  { id: "apps", groups: ["play", "no-investment", "legit", "kinds", "promise", "surveys", "no-invites", "quiz-legit", "withdraw", "codes", "spin"] },
] as const;

type Shelf = {
  /** For the language switcher, read out by screen readers */
  language: string;
  /** "2 min read" */
  min: string;
  count: string;
  subjects: Record<(typeof SUBJECTS)[number]["id"], [title: string, text: string]>;
  /** Our puzzle game, at the end of its guides */
  arrow: [text: string, go: string, solutions: string];
};

export const SHELF: Record<Lang, Shelf> = {
  en: {
    language: "Language", min: "{n} min read", count: "{n} guides",
    subjects: {
      games: ["Clinko, game by game", "How each game works, what it brings, and where your decision counts."],
      rewards: ["Clinko: bonuses, leaderboard, rewards", "From the first ten minutes to the top three of the week."],
      arrows: ["Arrow Puzzle", "The rules, the stars, the shop, and help when a board is full."],
      apps: ["Rewards apps in general", "What is genuine, what you can expect, and where to keep your hands off."],
    },
    arrow: ["Our logic game for Android: 100 picture boards in ten lands, and every one has a way out. It is in testing right now.", "See the game", "Solutions for all 100 levels"],
  },
  hi: {
    language: "भाषा", min: "{n} मिनट", count: "{n} गाइड",
    subjects: {
      games: ["Clinko के सभी गेम", "हर गेम कैसे चलता है, क्या मिलता है और कहां आपका दिमाग काम आता है।"],
      rewards: ["Clinko: बोनस, लीडरबोर्ड और रिवॉर्ड", "पहले दस मिनट से लेकर हफ्ते के टॉप 3 तक।"],
      arrows: ["Arrow Puzzle", "नियम, स्टार, शॉप और भरे हुए बोर्ड को हल करने का तरीका।"],
      apps: ["रिवॉर्ड ऐप की सच्चाई", "कौन सा असली है, क्या उम्मीद रखें और कहां से दूर रहें।"],
    },
    arrow: ["हमारा दिमागी गेम, Android के लिए: दस दुनिया में 100 तस्वीर वाले बोर्ड, और हर बोर्ड का रास्ता है। अभी इसकी टेस्टिंग चल रही है।", "गेम देखें", "सभी 100 लेवल के हल (अंग्रेज़ी में)"],
  },
  es: {
    language: "Idioma", min: "{n} min de lectura", count: "{n} guías",
    subjects: {
      games: ["Clinko, juego por juego", "Cómo funciona cada juego, qué da y dónde cuenta tu decisión."],
      rewards: ["Clinko: bonos, clasificación y recompensas", "De los primeros diez minutos al top 3 de la semana."],
      arrows: ["Arrow Puzzle", "Las reglas, las estrellas, la tienda y ayuda cuando el tablero está lleno."],
      apps: ["Apps de recompensas en general", "Qué es serio, qué puedes esperar y de qué conviene alejarse."],
    },
    arrow: ["Nuestro juego de lógica para Android: 100 tableros con dibujos en diez mundos, y todos tienen salida. Ahora mismo está en pruebas.", "Ver el juego", "Soluciones de los 100 niveles (en inglés)"],
  },
  pt: {
    language: "Idioma", min: "{n} min de leitura", count: "{n} guias",
    subjects: {
      games: ["Clinko, jogo por jogo", "Como cada jogo funciona, o que ele dá e onde a sua decisão conta."],
      rewards: ["Clinko: bônus, ranking e recompensas", "Dos primeiros dez minutos ao top 3 da semana."],
      arrows: ["Arrow Puzzle", "As regras, as estrelas, a loja e ajuda quando o tabuleiro está cheio."],
      apps: ["Apps de recompensas em geral", "O que é sério, o que esperar e de onde manter distância."],
    },
    arrow: ["Nosso jogo de lógica para Android: 100 tabuleiros com desenhos em dez mundos, e todos têm saída. Está em testes agora.", "Ver o jogo", "Soluções das 100 fases (em inglês)"],
  },
  fr: {
    language: "Langue", min: "{n} min de lecture", count: "{n} guides",
    subjects: {
      games: ["Clinko, jeu par jeu", "Comment marche chaque jeu, ce qu’il rapporte et où votre choix compte."],
      rewards: ["Clinko : bonus, classement et récompenses", "Des dix premières minutes jusqu’au top 3 de la semaine."],
      arrows: ["Arrow Puzzle", "Les règles, les étoiles, la boutique, et de l’aide quand le plateau est plein."],
      apps: ["Les applis à récompenses en général", "Ce qui est sérieux, ce qu’on peut attendre, et ce qu’il faut éviter."],
    },
    arrow: ["Notre jeu de logique pour Android : 100 plateaux dessinés dans dix mondes, et chacun a une solution. Il est en test en ce moment.", "Voir le jeu", "Solutions des 100 niveaux (en anglais)"],
  },
  de: {
    language: "Sprache", min: "{n} Min. Lesezeit", count: "{n} Ratgeber",
    subjects: {
      games: ["Clinko, Spiel für Spiel", "Wie jedes Spiel geht, was es bringt und wo deine Entscheidung zählt."],
      rewards: ["Clinko: Boni, Bestenliste, Prämien", "Von den ersten zehn Minuten bis in die Top 3 der Woche."],
      arrows: ["Arrow Puzzle", "Regeln, Sterne, Shop und Hilfe, wenn das Feld voll ist."],
      apps: ["Prämien-Apps allgemein", "Was seriös ist, was man erwarten kann und wovon man die Finger lässt."],
    },
    arrow: ["Unser Logikspiel für Android: 100 Bilderfelder in zehn Welten, und jedes ist lösbar. Es wird gerade getestet.", "Zum Spiel", "Lösungen für alle 100 Level (auf Englisch)"],
  },
  ar: {
    language: "اللغة", min: "قراءة في {n} د", count: "{n} دليلاً",
    subjects: {
      games: ["ألعاب Clinko واحدة واحدة", "كيف تعمل كل لعبة، وماذا تعطيك، وأين يكون القرار لك."],
      rewards: ["Clinko: المكافآت اليومية والترتيب والاستبدال", "من أول عشر دقائق إلى المراكز الثلاثة الأولى في الأسبوع."],
      arrows: ["Arrow Puzzle", "القواعد والنجوم والمتجر، ومساعدة عندما تمتلئ اللوحة."],
      apps: ["تطبيقات المكافآت عموماً", "ما الصادق منها، وماذا تتوقع، وعمّا تبتعد."],
    },
    arrow: ["لعبتنا المنطقية لأندرويد: 100 لوحة مرسومة في عشرة عوالم، ولكل لوحة حل. وهي الآن في مرحلة الاختبار.", "شاهد اللعبة", "حلول المراحل المئة كلها (بالإنجليزية)"],
  },
  id: {
    language: "Bahasa", min: "{n} menit baca", count: "{n} panduan",
    subjects: {
      games: ["Clinko, game demi game", "Cara kerja tiap game, apa yang didapat, dan di mana keputusan Anda berpengaruh."],
      rewards: ["Clinko: bonus, papan peringkat, hadiah", "Dari sepuluh menit pertama sampai tiga besar minggu ini."],
      arrows: ["Arrow Puzzle", "Aturan, bintang, toko, dan bantuan saat papan penuh."],
      apps: ["Aplikasi berhadiah secara umum", "Mana yang asli, apa yang bisa diharapkan, dan apa yang sebaiknya dihindari."],
    },
    arrow: ["Game logika kami untuk Android: 100 papan bergambar di sepuluh dunia, dan semuanya punya jalan keluar. Saat ini masih diuji.", "Lihat game", "Solusi untuk 100 level (dalam bahasa Inggris)"],
  },
};
