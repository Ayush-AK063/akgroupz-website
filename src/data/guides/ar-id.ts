import type { ClinkoText } from "./es-pt";
import type { Lang } from "./types";

/* Arabic and Indonesian. Same rules as in en.ts: Clinko is ours and we say so, no promised income, never that Clinko pays money for coins. */

const day = { published: "2026-12-27", updated: "2026-12-27" };
const base = (lang: Lang) => ({ lang, ...day });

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
