import type { ClinkoText } from "./es-pt";
import type { Guide, Lang } from "./types";

/* Arabic and Indonesian. Same rules as in en.ts: Clinko is ours and we say so, no promised income, never that Clinko pays money for coins. */

const day = { published: "2026-12-27", updated: "2026-12-27" };
const base = (lang: Lang) => ({ lang, ...day });
const REPORT = "/guides/real-or-fake-earning-app#where-to-report";

export const AR: Guide[] = [
  {
    ...base("ar"),
    slug: "play-games-and-earn-rewards",
    group: "play",
    clinko: true,
    title: "ألعاب ربح المال بدون إيداع: كيف تعمل فعلاً (2027)",
    heading: "ألعاب ربح المال بدون إيداع: كيف تعمل فعلاً؟",
    description: "حقيقة ألعاب ربح المال المجانية: من يدفع المكافآت، وماذا تتوقع منها، والفرق بينها وبين القمار، وكيف تختار تطبيقاً آمناً.",
    short: "ألعاب المكافآت المجانية تعرض إعلانات وتعيد جزءاً منها إلى اللاعبين على شكل عملات أو نقاط داخل التطبيق. هي إضافة صغيرة وليست راتباً، ولا تدفع فيها شيئاً لتلعب.",
    blocks: [
      { h: "كيف تقدم لعبة مجانية مكافآت؟" },
      { p: "يدفع المعلن للتطبيق مبلغاً صغيراً كلما شوهد إعلان. يحتفظ التطبيق بجزء ويحول جزءاً آخر إلى عملات لك. لهذا تكون المكافآت صغيرة، ولهذا يظهر فيديو قبلها في أغلب الأحيان." },
      { h: "اللعب المجاني غير اللعب بالمال" },
      { table: { head: ["", "تطبيق مكافآت مجاني", "لعبة بالمال"], rows: [["التكلفة", "لا شيء", "رسوم دخول أو إيداع أو رهان"], ["ما قد تخسره", "بعض الوقت", "مالك"], ["من يدفع المكافآت", "المعلنون", "اللاعبون الآخرون"]] } },
      { p: "إذا طلبت منك اللعبة إيداعاً قبل أن تربح فأغلقها. اللعب بالمال قمار، وهو ممنوع في دول كثيرة." },
      { h: "أنواع الألعاب" },
      { list: ["**ألعاب الحظ:** عجلة الحظ وبطاقات الكشط والنرد، والجولة لا تتجاوز ثواني.", "**ألعاب المهارة:** أسئلة المعلومات وإكس أو والألغاز، وهنا تحسم معرفتك النتيجة.", "**قوائم المتصدرين بلا رسوم:** يحصل الأكثر نشاطاً في الأسبوع على مكافأة إضافية."] },
      { p: "[Clinko](/ar/clinko) تطبيقنا نحن، فاقرأ هذا وأنت تعلم ذلك: هو مجاني، وفيه تسع ألعاب سريعة وقائمة متصدرين أسبوعية، وتُستبدل العملات بالمكافآت المعروضة داخل التطبيق. تُفتح المكافآت دولة بعد دولة، والبداية من الهند." },
      { h: "كيف تستفيد أكثر من وقتك" },
      { steps: ["ادخل كل يوم، فالمكافأة اليومية أقل الطرق جهداً.", "ابدأ بمهام اليوم، لأن اللعب يُحسب فيها أيضاً في الغالب.", "اختر أسئلة المعلومات إن كنت تعرف الموضوع، فالقرار فيها لك لا للحظ.", "أوقف VPN، فكثير من هذه التطبيقات لا يعمل معه."] },
      { h: "قبل التثبيت" },
      { p: "انظر إلى الحد الأدنى للاستبدال، والمدة، والمتاح في بلدك، والعمر المطلوب. ثم اقرأ أحدث التقييمات لا أفضلها. القائمة الكاملة هنا: [تطبيق صادق أم احتيال؟](/ar/guides/real-or-fake-earning-app)" },
    ],
    faq: [
      { q: "ما اللعبة التي تعطي مكافآت بدون إيداع؟", a: "أي تطبيق مكافآت جاد، فهو مجاني ويعيش من الإعلانات. وإن طلب إيداعاً فليس منها." },
      { q: "كم يمكن أن أربح من اللعب؟", a: "القليل، ويختلف حسب البلد والإعلانات المتاحة والوقت. احذر ممن يعدك بمبلغ محدد كل يوم." },
      { q: "هل توجد ألعاب تعطي المكافأة فوراً؟", a: "العملات تصل فوراً، أما الاستبدال فيأخذ وقتاً أطول في معظم التطبيقات لأنها تتحقق من الغش أولاً." },
    ],
  },
  {
    ...base("ar"),
    slug: "real-or-fake-earning-app",
    group: "legit",
    clinko: true,
    title: "تطبيق ربح المال صادق أم احتيال؟ 10 علامات تكشفه",
    heading: "هل تطبيق ربح المال هذا صادق أم احتيال؟ عشرة فحوص سريعة",
    description: "كيف تعرف في خمس دقائق أن تطبيق ربح المال صادق: عشرة فحوص، وأشهر حيل الاحتيال، وماذا تفعل إذا دفعت بالفعل.",
    short: "أسرع اختبار: هل يطلب منك مالاً؟ التطبيق الصادق لا يطلب أبداً. بعد ذلك انظر من أين جاء، ومن يقف خلفه، وهل قواعده مكتوبة.",
    blocks: [
      { h: "الفحوص العشرة" },
      { steps: ["**لا دفع إطلاقاً،** لا للانضمام ولا للترقية ولا لتحرير رصيدك.", "**موجود في Google Play أو App Store،** وليس ملفاً من Telegram أو WhatsApp.", "**للمطور اسم** وموقع وبريد يرد عليك.", "**سياسة الخصوصية تذكر اسم الشركة.**", "**يطلب الأذونات التي يحتاجها فقط.** لا حاجة للعبة إلى قراءة رسائلك.", "**الحد الأدنى للاستبدال لا يتغير** كلما اقتربت منه.", "**هناك من يرد على التقييمات.** اقرأ الجديد منها بنجمتين وثلاث.", "**لا يعد بمبلغ يومي.**", "**لا يستعجلك** بعد تنازلي أو أماكن محدودة.", "**يمكنك حذف حسابك وبياناتك.**"] },
      { h: "حيل تعود كل عام" },
      { list: ["**رسوم السحب:** يظهر رصيد كبير، ثم يُطلب منك دفع \"ضريبة\" أولاً. ذلك الرصيد لم يكن موجوداً قط.", "**الدفعة الأولى السهلة:** مبلغ صغير ثم مجموعة \"مميزة\" بإيداع.", "**الاسم المستعار:** شعار تطبيق مشهور مع تغيير حرف واحد.", "**الدعم المزيف:** شخص في التعليقات يطلب رمزاً أو مشاركة الشاشة."] },
      { h: "هل دفعت بالفعل؟" },
      { steps: ["لا تدفع مرة أخرى، فالدفعة الثانية لا تعيد الأولى.", "اتصل ببنكك وأوقف وسيلة الدفع.", `أبلغ الشرطة أو الجهة الرسمية في بلدك. [قائمة لبعض الدول (بالإنجليزية)](${REPORT}).`, "احتفظ بالصور والأرقام والإيصالات، وأبلغ عن التطبيق في المتجر."] },
      { p: "أبقِ [Google Play Protect](https://support.google.com/googleplay/answer/2812853) مفعلاً، فهو يفحص التطبيقات قبل تثبيتها." },
      { p: "وطبّق الاختبار نفسه على تطبيقنا: [ما هو Clinko وكيف تتحقق منه](/ar/clinko)." },
    ],
    faq: [
      { q: "هل كل تطبيق في Google Play صادق؟", a: "هو أكثر أماناً من ملف مجهول، لكن انظر مع ذلك إلى المطور والأذونات وأحدث التقييمات." },
      { q: "هل أثق بصورة إثبات دفع؟", a: "لا، فهي تُصنع في ثوانٍ. التقييمات الجديدة ورد الدعم أنفع منها." },
    ],
  },
  {
    ...base("ar"),
    slug: "how-to-solve-arrow-puzzles",
    group: "arrows",
    title: "لعبة الأسهم: كيف تحل كل مرحلة، مع 7 نصائح",
    heading: "كيف تحل لعبة الأسهم؟ سبع نصائح تنفع في كل مرحلة",
    description: "علقت في لعبة الأسهم؟ قاعدة اللغز، وسبع نصائح للمراحل الصعبة، ومثال محلول، و100 مرحلة مع حلها.",
    short: "ابحث عن الأسهم التي طريقها إلى الحافة خالٍ واضغط عليها أولاً. كل سهم يخرج يفتح الطريق لغيره. ابدأ من الخارج إلى الداخل، وستصبح اللوحة أسهل مع كل ضغطة.",
    blocks: [
      { h: "القاعدة" },
      { p: "يخرج كل سهم في اتجاه رأسه. إذا كان في ذلك الخط شيء فلن يخرج. الرأس وحده هو المهم، أما الجسم فيتبع طريقه مثل الثعبان." },
      { h: "سبع نصائح" },
      { steps: ["**ابدأ من الحافة:** الأسهم المتجهة إلى الخارج حرة من البداية.", "**تابع رأس السهم بعينك** حتى النهاية قبل أن تضغط.", "**أفرغ جانباً كاملاً،** فيصبح مخرجاً للوسط.", "**ابحث عن السهم المفتاح،** ذلك الطويل الذي يعطل خمسة غيره.", "**فكر بالعكس:** من يقف أمام السهم الذي أريده؟ ومن أمام ذاك؟", "**لا يمكنك إفساد اللوحة:** السهم الذي يخرج لا يسد طريقاً أبداً.", "**احتفظ بالتلميحات** للنهاية حين تبقى أسهم قليلة."] },
      { h: "مثال محلول", id: "example" },
      { p: "هذه مرحلة \"Fish\" من [Arrow Puzzle](/products/arrow-puzzle)، وهي لعبتنا. الأرقام تبين ترتيباً صحيحاً: من 1 إلى 6 حرة من البداية، وحين يخرج 2 ينفتح الجانب الأيمن أمام 7 و8 و9." },
      { h: "لماذا تصعب بعض المراحل؟" },
      { p: "ليس السبب عدد الأسهم، بل قلة الأسهم الحرة في البداية. إذا علقت فلا تعدّ الأسهم، بل ابحث عن المخارج. في [دليل المراحل](/products/arrow-puzzle/levels) (بالإنجليزية) تجد 100 لوحة مع ترتيبها." },
    ],
    faq: [
      { q: "هل يمكن أن تصبح المرحلة بلا حل؟", a: "لا، وفق القاعدة المعروفة. كل سهم يخرج يترك مساحة أكبر فقط." },
      { q: "هل يوجد حل واحد فقط؟", a: "لا. غالباً تكون عدة أسهم حرة في الوقت نفسه، والترتيب لك." },
    ],
  },
];

export const CLINKO_AR: ClinkoText = {
  ...base("ar"),
  title: "ما هو تطبيق Clinko؟ ألعاب ومكافآت مجاناً",
  heading: "ما هو Clinko وكيف يعمل؟",
  description: "Clinko تطبيق ألعاب ومكافآت مجاني لأندرويد من AKgroupz: الألعاب، والعملات، والألماس، والدول المتاحة، وكيف تتحقق بنفسك من أنه حقيقي.",
  short: "Clinko تطبيق مكافآت مجاني لأندرويد من شركة AKgroupz. تلعب جولات قصيرة وتجمع العملات وتختار من المكافآت المعروضة داخل التطبيق. لا تدفع شيئاً. التطبيق لمن بلغ 18 عاماً فأكثر.",
  blocks: [
    { h: "ما الألعاب الموجودة؟" },
    { list: ["**Spin & Win** و**Scratch Cards:** عجلة وبطاقات كشط، وتعطي الألماس.", "**Daily Quiz:** أسئلة معلومات عامة ضد الوقت.", "**Tic Tac Toe:** إكس أو ضد الكمبيوتر بثلاثة مستويات.", "**Clinko Got Latent:** خمّن رقماً مخفياً من 0 إلى 10.", "**Balloon Pop وDice Roll وFlip the Coin:** جولات من ثوانٍ قليلة.", "**Future Games:** قصص للضحك فقط، بلا عملات."] },
    { h: "العملات والألماس" },
    { p: "تأتي **العملات** من الألعاب والمكافآت اليومية والمهام، وتُستخدم لاختيار المكافآت. أما **الألماس** فيفتح جولات معظم الألعاب. ولا يمكن شراء أي منهما." },
    { h: "المكافآت والدول" },
    { p: "تُفتح المكافآت دولة بعد دولة، والبداية من الهند. قسم **Rewards** يبين المتاح في بلدك اليوم وعدد العملات المطلوب، فانظر إليه قبل أن تبدأ الجمع. لغة التطبيق هي الإنجليزية." },
    { h: "هل هو حقيقي؟ تحقق بنفسك" },
    { p: "هو في [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) باسم **com.clinko.app**، ولا يطلب أي إيداع، و[سياسة الخصوصية](/products/clinko/privacy-policy) و[الشروط](/products/clinko/terms-and-conditions) منشورة (بالإنجليزية)، ويمكن [حذف الحساب](/products/clinko/account-deletion). وصحيح أيضاً أنه إضافة صغيرة لوقت الفراغ وليس عملاً." },
  ],
  faq: [
    { q: "هل Clinko مجاني؟", a: "نعم. لا إيداع ولا شيء للشراء. يعيش التطبيق من الإعلانات." },
    { q: "هل يعمل مع VPN؟", a: "لا. أوقفه قبل فتح التطبيق." },
    { q: "أين أجد المساعدة؟", a: "في Help & Support داخل التطبيق أو على clinko.support@gmail.com. الدعم لا يطلب كلمة مرور ولا رمزاً أبداً." },
  ],
};

export const ID: Guide[] = [
  {
    ...base("id"),
    slug: "game-penghasil-uang",
    group: "play",
    clinko: true,
    title: "Game Penghasil Uang Gratis 2027: Cara Kerja Sebenarnya",
    heading: "Game penghasil uang gratis: begini cara kerjanya yang sebenarnya",
    description: "Benarkah ada game penghasil uang tanpa modal? Siapa yang membayar hadiahnya, apa yang realistis, bedanya dengan judi, dan cara memilih aplikasi yang aman.",
    short: "Game gratis berhadiah menampilkan iklan dan membagikan sebagian hasilnya kepada pemain dalam bentuk koin atau poin. Ini tambahan kecil, bukan gaji. Dan Anda tidak perlu membayar untuk bermain.",
    blocks: [
      { h: "Bagaimana game gratis bisa memberi hadiah" },
      { p: "Pengiklan membayar aplikasi dalam jumlah kecil setiap kali iklan ditonton. Aplikasi menyimpan sebagian dan mengubah sebagian lagi menjadi koin untuk Anda. Itu sebabnya hadiahnya kecil, dan hampir selalu ada video sebelumnya." },
      { h: "Main gratis dan main pakai uang itu berbeda" },
      { table: { head: ["", "Aplikasi hadiah gratis", "Game pakai uang"], rows: [["Biayanya", "Tidak ada", "Biaya masuk, deposit, atau taruhan"], ["Yang bisa hilang", "Waktu", "Uang Anda"], ["Yang membayar hadiah", "Pengiklan", "Pemain lain"]] } },
      { p: "Kalau sebuah game meminta deposit sebelum Anda bisa mendapat apa pun, tutup saja. Itu judi, dan di banyak negara dilarang." },
      { h: "Jenis game yang ada" },
      { list: ["**Keberuntungan:** roda putar, kartu gosok, dadu. Satu ronde hanya beberapa detik.", "**Keterampilan:** kuis, tic tac toe, teka-teki. Di sini pengetahuan Anda yang menentukan.", "**Papan peringkat tanpa biaya:** pemain paling aktif setiap minggu mendapat tambahan."] },
      { p: "[Clinko](/id/clinko) adalah aplikasi kami sendiri, jadi bacalah dengan mengingat hal itu: gratis, punya sembilan game singkat dan papan peringkat mingguan, dan koinnya ditukar dengan hadiah yang tampil di aplikasi. Hadiah dibuka negara demi negara, dimulai dari India." },
      { h: "Agar waktu Anda lebih terpakai" },
      { steps: ["Masuk setiap hari: bonus harian paling ringan usahanya.", "Kerjakan tugas harian dulu, karena bermain sering ikut dihitung.", "Pilih kuis kalau Anda paham topiknya: di sana Anda yang menentukan.", "Matikan VPN. Banyak aplikasi seperti ini tidak jalan dengan VPN."] },
      { h: "Sebelum memasang" },
      { p: "Periksa batas minimum penukaran, lamanya proses, apa yang tersedia di negara Anda, dan batas usia. Lalu baca ulasan terbaru, bukan yang terbaik. Daftar lengkapnya: [asli atau penipuan?](/id/guides/aplikasi-penghasil-uang-penipuan)" },
    ],
    faq: [
      { q: "Game apa yang memberi hadiah tanpa deposit?", a: "Aplikasi hadiah yang serius: gratis dan hidup dari iklan. Kalau meminta deposit, itu bukan salah satunya." },
      { q: "Berapa yang bisa didapat dari bermain?", a: "Sedikit, tergantung negara, iklan yang tersedia, dan waktu Anda. Hati-hati dengan siapa pun yang menjanjikan jumlah tertentu per hari." },
      { q: "Adakah game yang langsung cair?", a: "Koin masuk saat itu juga. Penukarannya lebih lama di hampir semua aplikasi, karena kecurangan diperiksa dulu." },
    ],
  },
  {
    ...base("id"),
    slug: "aplikasi-penghasil-uang-penipuan",
    group: "legit",
    clinko: true,
    title: "Aplikasi Penghasil Uang Asli atau Penipuan? 10 Cara Cek",
    heading: "Aplikasi penghasil uang ini asli atau penipuan? Sepuluh cara cek cepat",
    description: "Cara mengetahui dalam lima menit apakah aplikasi penghasil uang itu asli: sepuluh pemeriksaan, modus yang sering muncul, dan langkah jika sudah membayar.",
    short: "Tes tercepat: apakah aplikasi itu meminta uang? Aplikasi yang asli tidak pernah meminta. Setelah itu lihat dari mana asalnya, siapa pembuatnya, dan apakah aturannya tertulis.",
    blocks: [
      { h: "Sepuluh pemeriksaan" },
      { steps: ["**Tidak ada pembayaran,** baik untuk bergabung, naik level, maupun mencairkan saldo.", "**Ada di Google Play atau App Store,** bukan file dari Telegram atau WhatsApp.", "**Pengembangnya punya nama,** situs, dan email yang membalas.", "**Kebijakan privasinya menyebut nama perusahaan.**", "**Hanya meminta izin yang perlu.** Game tidak perlu membaca SMS Anda.", "**Batas minimum penukaran tidak berubah** saat Anda hampir sampai.", "**Ulasan dijawab.** Baca yang terbaru dengan dua dan tiga bintang.", "**Tidak menjanjikan jumlah per hari.**", "**Tidak mendesak Anda** dengan hitung mundur atau kuota terbatas.", "**Akun dan data bisa dihapus.**"] },
      { h: "Modus yang kembali setiap tahun" },
      { list: ["**Biaya pencairan:** saldo besar muncul, tetapi Anda harus bayar \"pajak\" dulu. Saldo itu tidak pernah ada.", "**Pencairan pertama yang mudah:** jumlah kecil, lalu grup \"premium\" dengan deposit.", "**Nama pinjaman:** logo aplikasi terkenal dengan satu huruf diganti.", "**Dukungan palsu:** seseorang di komentar meminta kode atau berbagi layar."] },
      { h: "Sudah terlanjur membayar?" },
      { steps: ["Jangan membayar lagi. Pembayaran kedua tidak mengembalikan yang pertama.", "Hubungi bank Anda dan blokir alat pembayarannya.", `Laporkan ke polisi atau layanan resmi di negara Anda. [Daftar beberapa negara (bahasa Inggris)](${REPORT}).`, "Simpan tangkapan layar, nomor, dan bukti, lalu laporkan aplikasinya di toko."] },
      { p: "Biarkan [Google Play Protect](https://support.google.com/googleplay/answer/2812853) aktif: fitur ini memeriksa aplikasi sebelum dipasang." },
      { p: "Uji juga aplikasi kami dengan cara yang sama: [apa itu Clinko dan cara memeriksanya](/id/clinko)." },
    ],
    faq: [
      { q: "Apakah semua aplikasi di Google Play asli?", a: "Lebih aman daripada file dari luar, tetapi tetap periksa pengembang, izin, dan ulasan terbaru." },
      { q: "Bolehkah percaya pada bukti pembayaran?", a: "Jangan. Tangkapan layar bisa dipalsukan dalam hitungan detik. Ulasan baru dan jawaban dari dukungan lebih berguna." },
    ],
  },
  {
    ...base("id"),
    slug: "cara-menyelesaikan-game-panah",
    group: "arrows",
    title: "Game Panah Puzzle: Cara Menang di Tiap Level, 7 Tips",
    heading: "Cara menyelesaikan game panah: tujuh tips yang selalu berhasil",
    description: "Buntu di game puzzle panah? Aturannya, tujuh tips untuk level sulit, contoh yang sudah dipecahkan, dan 100 level beserta solusinya.",
    short: "Cari panah yang jalannya kosong sampai ke tepi, lalu ketuk lebih dulu. Setiap panah yang keluar membuka jalan bagi yang lain. Dari luar ke dalam, papan makin mudah di setiap ketukan.",
    blocks: [
      { h: "Aturannya" },
      { p: "Setiap panah keluar ke arah ujungnya. Kalau ada sesuatu di garis itu, panah tidak bisa keluar. Yang penting hanya ujungnya: badannya mengikuti jalurnya sendiri seperti ular." },
      { h: "Tujuh tips" },
      { steps: ["**Mulai dari tepi:** panah yang menghadap ke luar sudah bebas.", "**Ikuti ujungnya dengan mata** sampai akhir sebelum mengetuk.", "**Kosongkan satu sisi penuh:** sisi itu menjadi jalan keluar bagian tengah.", "**Temukan panah kunci,** yang panjang dan menghalangi lima panah lain.", "**Berpikir mundur:** siapa yang ada di depan panah yang ingin saya keluarkan? Dan di depannya lagi?", "**Papan tidak bisa rusak:** panah yang keluar tidak pernah menutup jalan.", "**Simpan petunjuk** untuk akhir, saat panah tinggal sedikit."] },
      { h: "Contoh yang sudah dipecahkan", id: "example" },
      { p: "Ini level \"Fish\" dari [Arrow Puzzle](/products/arrow-puzzle), game buatan kami. Angkanya menunjukkan urutan yang benar: 1 sampai 6 bebas sejak awal, dan setelah 2 keluar, sisi kanan terbuka untuk 7, 8, dan 9." },
      { h: "Mengapa level sulit terasa sulit" },
      { p: "Bukan karena jumlah panahnya, tetapi karena sedikit yang bebas di awal. Kalau buntu, berhentilah menghitung panah dan carilah jalan keluar. Di [panduan level](/products/arrow-puzzle/levels) kami (bahasa Inggris) ada 100 papan beserta urutannya." },
    ],
    faq: [
      { q: "Bisakah sebuah level menjadi mustahil?", a: "Tidak, dengan aturan klasik. Setiap panah yang keluar hanya menambah ruang." },
      { q: "Apakah solusinya hanya satu?", a: "Tidak. Biasanya beberapa panah bebas sekaligus, dan urutannya terserah Anda." },
    ],
  },
];

export const CLINKO_ID: ClinkoText = {
  ...base("id"),
  title: "Apa Itu Clinko? Aplikasi Game Berhadiah Gratis",
  heading: "Apa itu Clinko dan bagaimana cara kerjanya",
  description: "Clinko adalah aplikasi game berhadiah gratis untuk Android buatan AKgroupz. Game, koin, berlian, negara yang tersedia, dan cara memeriksa keasliannya.",
  short: "Clinko adalah aplikasi hadiah gratis untuk Android buatan AKgroupz. Anda memainkan ronde singkat, mengumpulkan koin, dan memilih dari hadiah yang tampil di aplikasi. Tidak ada yang perlu dibayar. Khusus usia 18 tahun ke atas.",
  blocks: [
    { h: "Game apa saja yang ada" },
    { list: ["**Spin & Win** dan **Scratch Cards:** roda putar dan kartu gosok; hasilnya berlian.", "**Daily Quiz:** pengetahuan umum melawan waktu.", "**Tic Tac Toe:** melawan komputer, tiga tingkat.", "**Clinko Got Latent:** tebak angka tersembunyi dari 0 sampai 10.", "**Balloon Pop, Dice Roll, dan Flip the Coin:** ronde beberapa detik.", "**Future Games:** cerita lucu, tanpa koin."] },
    { h: "Koin dan berlian" },
    { p: "**Koin** didapat dari game, bonus, dan tugas, lalu dipakai untuk memilih hadiah. **Berlian** membuka ronde di sebagian besar game. Keduanya tidak bisa dibeli." },
    { h: "Hadiah dan negara" },
    { p: "Hadiah dibuka negara demi negara, dimulai dari India. Tab **Rewards** menunjukkan apa yang tersedia hari ini di negara Anda dan berapa koin yang diperlukan: lihat dulu sebelum mulai mengumpulkan. Aplikasinya berbahasa Inggris." },
    { h: "Asli? Periksa sendiri" },
    { p: "Aplikasinya ada di [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) sebagai **com.clinko.app**, tidak meminta deposit, [kebijakan privasi](/products/clinko/privacy-policy) dan [ketentuannya](/products/clinko/terms-and-conditions) terbuka (bahasa Inggris), dan akun [bisa dihapus](/products/clinko/account-deletion). Benar juga bahwa ini hanya tambahan kecil untuk waktu luang, bukan pekerjaan." },
  ],
  faq: [
    { q: "Apakah Clinko gratis?", a: "Ya. Tidak ada deposit dan tidak ada yang dijual. Aplikasi ini hidup dari iklan." },
    { q: "Bisakah dipakai dengan VPN?", a: "Tidak. Matikan dulu sebelum membuka aplikasi." },
    { q: "Ke mana meminta bantuan?", a: "Di Help & Support dalam aplikasi atau clinko.support@gmail.com. Dukungan kami tidak pernah meminta kata sandi atau kode." },
  ],
};
