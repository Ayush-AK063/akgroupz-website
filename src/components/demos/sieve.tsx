"use client";

import { useState } from "react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Btn, Fact, GOLD, LILAC } from "./kit";

/* 100 people open the same survey. Every question sends some of them home, and at the end there are fewer places than people. An example with made-up numbers, and it says so. */

const LEFT = [100, 58, 31, 14, 8]; // after each step; the last one is the number of places
type Say = { steps: [q: string, why: string][]; still: string; out: string; go: string; first: string; again: string; you: string; made: string };
const SAY: Record<Lang, Say> = {
  en: {
    steps: [["100 people open the survey", "A company wants to hear from drivers between 25 and 45 who live in a city."], ["\"How old are you?\"", "Everybody under 25 and over 45 is out. Their opinion isn't worse, it just wasn't ordered."], ["\"Do you live in a city?\"", "Whoever lives in the country is out after two questions."], ["\"Do you drive a car?\"", "The third question, and now most have gone. You may have needed two minutes to get here."], ["\"Sorry, this survey is full\"", "14 fit, but only 8 places were left. The last six did nothing wrong, they were too late."]],
    still: "still in", out: "sent home", go: "Next question", first: "Start the survey", again: "Once more", you: "The golden dot is you", made: "An example with invented numbers. The way it works is real.",
  },
  hi: {
    steps: [["100 लोग सर्वे खोलते हैं", "एक कंपनी को 25 से 45 साल के, शहर में रहने वाले और गाड़ी चलाने वाले लोग चाहिए।"], ["\"आपकी उम्र क्या है?\"", "25 से कम और 45 से ज्यादा वाले बाहर। उनकी राय खराब नहीं है, बस उसकी जरूरत नहीं थी।"], ["\"क्या आप शहर में रहते हैं?\"", "गांव में रहने वाले दो सवाल बाद बाहर।"], ["\"क्या आप गाड़ी चलाते हैं?\"", "तीसरा सवाल, और अब ज्यादातर लोग जा चुके हैं। यहां तक आने में दो मिनट लग गए होंगे।"], ["\"माफ करें, सर्वे भर चुका है\"", "14 लोग सही थे, पर जगह सिर्फ 8 बची थी। आखिरी छह ने कुछ गलत नहीं किया, वे बस देर से आए।"]],
    still: "अभी अंदर", out: "बाहर हुए", go: "अगला सवाल", first: "सर्वे शुरू करें", again: "फिर से", you: "सुनहरा बिंदु आप हैं", made: "यह उदाहरण है, नंबर बनाए हुए हैं। तरीका असली है।",
  },
  es: {
    steps: [["100 personas abren la encuesta", "Una empresa busca conductores de entre 25 y 45 años que vivan en una ciudad."], ["«¿Qué edad tienes?»", "Fuera los menores de 25 y los mayores de 45. Su opinión no es peor, simplemente no se encargó."], ["«¿Vives en una ciudad?»", "Quien vive en el campo queda fuera tras dos preguntas."], ["«¿Conduces?»", "La tercera pregunta, y ya se ha ido la mayoría. Quizá has tardado dos minutos en llegar hasta aquí."], ["«Lo sentimos, la encuesta está completa»", "Encajaban 14, pero solo quedaban 8 plazas. Los seis últimos no hicieron nada mal, llegaron tarde."]],
    still: "siguen dentro", out: "se han ido", go: "Siguiente pregunta", first: "Empezar la encuesta", again: "Otra vez", you: "El punto dorado eres tú", made: "Un ejemplo con números inventados. La forma en que funciona es real.",
  },
  pt: {
    steps: [["100 pessoas abrem a pesquisa", "Uma empresa quer ouvir motoristas de 25 a 45 anos que moram em cidade."], ["\"Quantos anos você tem?\"", "Quem tem menos de 25 ou mais de 45 sai. A opinião deles não é pior, só não foi encomendada."], ["\"Você mora em cidade?\"", "Quem mora no interior rural sai depois de duas perguntas."], ["\"Você dirige?\"", "Terceira pergunta, e a maioria já foi embora. Você talvez tenha levado dois minutos até aqui."], ["\"Desculpe, a pesquisa está completa\"", "14 serviam, mas só restavam 8 vagas. Os últimos seis não fizeram nada errado, chegaram tarde."]],
    still: "ainda dentro", out: "saíram", go: "Próxima pergunta", first: "Começar a pesquisa", again: "De novo", you: "O ponto dourado é você", made: "Um exemplo com números inventados. O jeito como funciona é real.",
  },
  fr: {
    steps: [["100 personnes ouvrent le sondage", "Une entreprise veut l’avis de conducteurs de 25 à 45 ans qui vivent en ville."], ["« Quel âge avez-vous ? »", "Les moins de 25 ans et les plus de 45 ans sortent. Leur avis ne vaut pas moins, il n’était pas commandé."], ["« Vivez-vous en ville ? »", "Ceux qui vivent à la campagne sortent après deux questions."], ["« Conduisez-vous ? »", "Troisième question, et la plupart sont partis. Il vous a peut-être fallu deux minutes pour arriver ici."], ["« Désolé, ce sondage est complet »", "14 convenaient, mais il ne restait que 8 places. Les six derniers n’ont rien fait de mal, ils sont arrivés trop tard."]],
    still: "encore là", out: "partis", go: "Question suivante", first: "Commencer le sondage", again: "Encore une fois", you: "Le point doré, c’est vous", made: "Un exemple avec des chiffres inventés. Le principe, lui, est réel.",
  },
  de: {
    steps: [["100 Leute öffnen die Umfrage", "Eine Firma will Autofahrer zwischen 25 und 45 hören, die in der Stadt wohnen."], ["„Wie alt bist du?“", "Alle unter 25 und über 45 sind raus. Ihre Meinung ist nicht schlechter, sie wurde nur nicht bestellt."], ["„Wohnst du in der Stadt?“", "Wer auf dem Land lebt, ist nach zwei Fragen draußen."], ["„Fährst du Auto?“", "Die dritte Frage, und die meisten sind weg. Bis hierher hast du vielleicht zwei Minuten gebraucht."], ["„Diese Umfrage ist leider voll“", "14 hätten gepasst, aber nur 8 Plätze waren noch frei. Die letzten sechs haben nichts falsch gemacht, sie waren zu spät."]],
    still: "noch dabei", out: "nach Hause geschickt", go: "Nächste Frage", first: "Umfrage starten", again: "Noch einmal", you: "Der goldene Punkt bist du", made: "Ein Beispiel mit ausgedachten Zahlen. So funktioniert es aber wirklich.",
  },
  ar: {
    steps: [["100 شخص يفتحون الاستبيان", "شركة تريد رأي سائقين بين 25 و45 سنة يعيشون في مدينة."], ["«كم عمرك؟»", "يخرج من هم دون 25 وفوق 45. رأيهم ليس أسوأ، لكنه لم يُطلب."], ["«هل تعيش في مدينة؟»", "من يعيش في الريف يخرج بعد سؤالين."], ["«هل تقود سيارة؟»", "السؤال الثالث، وقد خرج معظمهم. ربما احتجت إلى دقيقتين للوصول إلى هنا."], ["«عذراً، اكتمل العدد»", "كان 14 مناسبين، لكن بقي 8 أماكن فقط. الستة الأخيرون لم يخطئوا، لقد تأخروا فقط."]],
    still: "ما زالوا داخل الاستبيان", out: "خرجوا", go: "السؤال التالي", first: "ابدأ الاستبيان", again: "مرة أخرى", you: "النقطة الذهبية هي أنت", made: "مثال بأرقام من عندنا، لكن الطريقة حقيقية.",
  },
  id: {
    steps: [["100 orang membuka survei", "Sebuah perusahaan mencari pengemudi berusia 25 sampai 45 tahun yang tinggal di kota."], ["\"Berapa usia Anda?\"", "Yang di bawah 25 dan di atas 45 keluar. Pendapat mereka tidak lebih buruk, hanya tidak dipesan."], ["\"Apakah Anda tinggal di kota?\"", "Yang tinggal di desa keluar setelah dua pertanyaan."], ["\"Apakah Anda menyetir mobil?\"", "Pertanyaan ketiga, dan sebagian besar sudah pergi. Mungkin Anda butuh dua menit untuk sampai di sini."], ["\"Maaf, survei ini sudah penuh\"", "14 orang cocok, tetapi hanya tersisa 8 tempat. Enam yang terakhir tidak salah apa-apa, mereka hanya terlambat."]],
    still: "masih ikut", out: "dipulangkan", go: "Pertanyaan berikutnya", first: "Mulai survei", again: "Sekali lagi", you: "Titik emas adalah Anda", made: "Contoh dengan angka karangan. Cara kerjanya nyata.",
  },
};
/** Every person has a fixed place in the queue out of the door, spread over the whole field. The reader (person 44) is among the last six. */
const ORDER = Array.from({ length: 100 }, (_, i) => (i * 37 + 11) % 100), YOU = ORDER.indexOf(10);

export default function Sieve({ lang }: DemoProps) {
  const t = SAY[lang], [at, setAt] = useState(0), left = LEFT[at], [head, text] = t.steps[at], end = at === LEFT.length - 1;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
      <div className="flex flex-col">
        <div aria-hidden className="flex gap-1.5">{LEFT.map((_, i) => <span key={i} className="h-1 grow rounded-full transition-colors duration-300" style={{ background: i <= at ? LILAC : "rgb(255 255 255 / .14)" }} />)}</div>
        <div key={at} aria-live="polite" className="mt-6 motion-safe:animate-[chapter_0.4s_ease-out]"><p className="text-2xl leading-snug font-semibold text-balance text-white">{head}</p><p className="mt-2.5 min-h-24 leading-relaxed">{text}</p></div>
        <div className="mt-3 grid grid-cols-2 gap-5"><Fact v={left}>{t.still}</Fact><Fact gold v={100 - left}>{t.out}</Fact></div>
        <div className="mt-7">{end ? <Btn onClick={() => setAt(0)}><RotateCcw aria-hidden className="size-4" />{t.again}</Btn> : <Btn main onClick={() => setAt(at + 1)}>{at ? t.go : t.first}<ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" /></Btn>}</div>
      </div>
      <div>
        <div aria-hidden className="grid grid-cols-10 gap-2 sm:gap-2.5" dir="ltr">
          {ORDER.map((o, i) => { const on = o < left, you = i === YOU; return <span key={i} className="aspect-square rounded-full transition-[opacity,scale] duration-500" style={{ background: you ? GOLD : LILAC, opacity: on ? 1 : you ? 0.5 : 0.1, scale: on ? "1" : "0.55", transitionDelay: `${(o % 10) * 25}ms`, boxShadow: you ? "0 0 0 3px rgb(253 178 40 / .3)" : undefined }} />; })}
        </div>
        <p className="mt-4 text-sm"><span className="font-medium text-[#fdb228]">{t.you}.</span> {t.made}</p>
      </div>
    </div>
  );
}
