"use client";

import { useState } from "react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Fact, GOLD, LILAC, Slide } from "./kit";

/* Is a promised sum per day possible? How many videos would have to be watched for it, and how long that takes. Prices for 1,000 videos: from about 1 to 32 US dollars, in the money of the language. */

const USD = { cur: "USD", sums: [1, 2, 5, 10, 20, 50, 100, 200, 500], prices: [1, 2, 3, 5, 7, 10, 14, 20, 30], sum: 6, price: 2 };
const EUR = { ...USD, cur: "EUR", sum: 5 };
type Money = typeof USD;
const MONEY: Record<Lang, Money> = {
  en: USD, es: USD, ar: { ...USD, sum: 3 }, fr: { ...EUR, prices: [1, 2, 3, 5, 7, 9, 13, 20, 28], price: 5 }, de: { ...EUR, prices: [1, 2, 3, 5, 7, 9, 13, 20, 28], price: 6 },
  hi: { cur: "INR", sums: [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000], prices: [100, 150, 250, 400, 600, 900, 1300, 1900, 2800], sum: 4, price: 2 },
  pt: { cur: "BRL", sums: [2, 5, 10, 20, 50, 100, 200, 500, 1000], prices: [6, 12, 18, 30, 45, 60, 80, 120, 170], sum: 5, price: 2 },
  id: { cur: "IDR", sums: [5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000, 2000000], prices: [18000, 28000, 46000, 75000, 110000, 170000, 260000, 370000, 550000], sum: 4, price: 2 },
};

type Say = { sum: string; price: string; videos: string; hours: string; one: string; day: string; more: (n: string) => string; no: [string, string]; job: [string, string]; long: [string, string]; ok: [string, string] };
const SAY: Record<Lang, Say> = {
  en: {
    sum: "Promised for each day", price: "What advertisers pay for 1,000 videos", videos: "videos a day", hours: "hours of watching, at 30 seconds each", one: "for one video, all of it", day: "One day has 24 hours", more: (n) => `${n} days in one`,
    no: ["Impossible", "The day isn't long enough, even if the app kept nothing for itself. The promise is untrue."],
    job: ["Not in real life", "You would have to watch from morning till night, and the app would have to give you everything."],
    long: ["Hardly", "Several hours of videos, day after day. And no app can pass on all it gets."],
    ok: ["The size is possible", "The sum fits into a day. Whether you get it is written in the rules of the app, not in its advert."],
  },
  hi: {
    sum: "रोज का वादा", price: "1,000 वीडियो पर विज्ञापन वाले इतना देते हैं", videos: "वीडियो हर दिन", hours: "घंटे देखना पड़ेगा, हर वीडियो 30 सेकंड", one: "एक वीडियो का, पूरा का पूरा", day: "एक दिन में 24 घंटे होते हैं", more: (n) => `एक दिन में ${n} दिन`,
    no: ["नामुमकिन", "दिन इतना लंबा होता ही नहीं, चाहे ऐप अपने लिए कुछ भी न रखे। वादा झूठा है।"],
    job: ["असल जिंदगी में नहीं", "सुबह से रात तक वीडियो देखने पड़ेंगे, और ऐप को सब कुछ आपको देना पड़ेगा।"],
    long: ["बहुत मुश्किल", "हर दिन कई घंटे सिर्फ वीडियो। और कोई ऐप अपनी पूरी कमाई नहीं बांट सकता।"],
    ok: ["रकम मुमकिन है", "इतना एक दिन में हो सकता है। मिलेगा या नहीं, यह ऐप के नियमों में लिखा होता है, विज्ञापन में नहीं।"],
  },
  es: {
    sum: "Prometido por día", price: "Lo que pagan los anunciantes por 1.000 vídeos", videos: "vídeos al día", hours: "horas mirando, a 30 segundos cada uno", one: "por un vídeo, todo entero", day: "Un día tiene 24 horas", more: (n) => `${n} días en uno`,
    no: ["Imposible", "El día no da para tanto, ni aunque la app no se quedara con nada. La promesa es falsa."],
    job: ["En la vida real, no", "Tendrías que mirar vídeos de la mañana a la noche, y la app tendría que dártelo todo."],
    long: ["Casi imposible", "Varias horas de vídeos, un día tras otro. Y ninguna app puede repartir todo lo que ingresa."],
    ok: ["La cantidad es posible", "Cabe en un día. Si la recibes o no lo dicen las reglas de la app, no su anuncio."],
  },
  pt: {
    sum: "Prometido por dia", price: "Quanto os anunciantes pagam por 1.000 vídeos", videos: "vídeos por dia", hours: "horas assistindo, 30 segundos cada", one: "por um vídeo, o valor inteiro", day: "Um dia tem 24 horas", more: (n) => `${n} dias em um`,
    no: ["Impossível", "O dia não é tão longo, mesmo que o app não ficasse com nada. A promessa é falsa."],
    job: ["Na vida real, não", "Você teria que assistir de manhã até a noite, e o app teria que dar tudo para você."],
    long: ["Muito difícil", "Várias horas de vídeos, dia após dia. E nenhum app consegue repassar tudo o que recebe."],
    ok: ["O valor é possível", "Cabe em um dia. Se você recebe ou não está nas regras do app, não no anúncio."],
  },
  fr: {
    sum: "Promis par jour", price: "Ce que les annonceurs paient pour 1 000 vidéos", videos: "vidéos par jour", hours: "heures à regarder, 30 secondes chacune", one: "pour une vidéo, la totalité", day: "Un jour compte 24 heures", more: (n) => `${n} jours en un seul`,
    no: ["Impossible", "La journée n’est pas assez longue, même si l’appli ne gardait rien pour elle. La promesse est fausse."],
    job: ["Pas dans la vraie vie", "Il faudrait regarder du matin au soir, et l’appli devrait tout vous donner."],
    long: ["Presque impossible", "Plusieurs heures de vidéos, jour après jour. Et aucune appli ne peut reverser tout ce qu’elle touche."],
    ok: ["Le montant est possible", "Il tient dans une journée. Si vous le recevez, ce sont les règles de l’appli qui le disent, pas sa publicité."],
  },
  de: {
    sum: "Versprochen pro Tag", price: "So viel zahlen Werbekunden für 1.000 Videos", videos: "Videos am Tag", hours: "Stunden zuschauen, je 30 Sekunden", one: "für ein Video, der ganze Betrag", day: "Ein Tag hat 24 Stunden", more: (n) => `${n} Tage an einem`,
    no: ["Unmöglich", "So lang ist kein Tag, selbst wenn die App nichts für sich behielte. Das Versprechen stimmt nicht."],
    job: ["Im echten Leben nicht", "Du müsstest von früh bis spät zuschauen, und die App müsste dir alles geben."],
    long: ["Kaum", "Mehrere Stunden Videos, Tag für Tag. Und keine App kann alles weitergeben, was sie einnimmt."],
    ok: ["Die Größe ist möglich", "Die Summe passt in einen Tag. Ob du sie bekommst, steht in den Regeln der App und nicht in ihrer Werbung."],
  },
  ar: {
    sum: "المبلغ الموعود في اليوم", price: "ما يدفعه المعلنون مقابل 1,000 فيديو", videos: "فيديو في اليوم", hours: "ساعة مشاهدة، 30 ثانية لكل فيديو", one: "مقابل فيديو واحد، المبلغ كله", day: "في اليوم 24 ساعة", more: (n) => `${n} يوماً في يوم واحد`,
    no: ["مستحيل", "اليوم لا يكفي، حتى لو لم يحتفظ التطبيق بشيء لنفسه. الوعد غير صحيح."],
    job: ["ليس في الواقع", "عليك أن تشاهد من الصباح إلى الليل، وعلى التطبيق أن يعطيك كل شيء."],
    long: ["صعب جداً", "ساعات من الفيديوهات يوماً بعد يوم. ولا يستطيع أي تطبيق أن يوزع كل ما يصله."],
    ok: ["المبلغ ممكن", "يتسع له يوم واحد. أما هل ستحصل عليه فهذا مكتوب في قواعد التطبيق وليس في إعلانه."],
  },
  id: {
    sum: "Dijanjikan per hari", price: "Bayaran pengiklan untuk 1.000 video", videos: "video per hari", hours: "jam menonton, 30 detik per video", one: "untuk satu video, seluruhnya", day: "Satu hari ada 24 jam", more: (n) => `${n} hari dalam sehari`,
    no: ["Mustahil", "Sehari tidak cukup, bahkan kalau aplikasinya tidak menyimpan apa pun. Janjinya tidak benar."],
    job: ["Tidak dalam kehidupan nyata", "Anda harus menonton dari pagi sampai malam, dan aplikasinya harus memberikan semuanya."],
    long: ["Hampir tidak mungkin", "Berjam-jam video, hari demi hari. Dan tidak ada aplikasi yang bisa membagikan semua pemasukannya."],
    ok: ["Jumlahnya mungkin", "Muat dalam sehari. Dapat atau tidak, itu tertulis di aturan aplikasi, bukan di iklannya."],
  },
};
const LOCALE: Record<Lang, string> = { en: "en-US", hi: "en-IN", es: "es-MX", pt: "pt-BR", fr: "fr", de: "de", ar: "en-US", id: "id" };

export default function Promise_({ lang }: DemoProps) {
  const t = SAY[lang], m = MONEY[lang], at = LOCALE[lang], [sum, setSum] = useState(m.sum), [price, setPrice] = useState(m.price);
  const money = (v: number, digits = 0) => v.toLocaleString(at, { style: "currency", currency: m.cur, minimumFractionDigits: digits, maximumFractionDigits: digits, currencyDisplay: "narrowSymbol" });
  const videos = Math.round((m.sums[sum] / m.prices[price]) * 1000), hours = (videos * 30) / 3600, days = hours / 24, one = m.prices[price] / 1000;
  const kind = hours > 24 ? "no" : hours > 8 ? "job" : hours > 2 ? "long" : "ok", [head, text] = t[kind], bad = kind !== "ok";
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
      <div className="grid content-start gap-6">
        <Slide label={t.sum} show={money(m.sums[sum])} value={sum} min={0} max={8} set={setSum} />
        <Slide label={t.price} show={money(m.prices[price])} value={price} min={0} max={8} set={setPrice} />
        <div className="rounded-2xl p-5" style={{ background: bad ? "rgb(253 178 40 / .14)" : "rgb(207 168 255 / .14)" }} aria-live="polite">
          <p className="text-2xl leading-snug font-semibold" style={{ color: bad ? GOLD : LILAC }}>{head}</p>
          <p className="mt-1.5 min-h-20 leading-relaxed">{text}</p>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          <Fact gold={bad} v={videos.toLocaleString(at)}>{t.videos}</Fact>
          <Fact gold={bad} v={hours.toLocaleString(at, { maximumFractionDigits: hours < 10 ? 1 : 0 })}>{t.hours}</Fact>
          <Fact v={money(one, m.cur === "IDR" ? 0 : m.cur === "INR" ? 2 : 3)}>{t.one}</Fact>
        </div>
        <div aria-hidden className="mt-8 grid grid-cols-12 gap-1.5 sm:gap-2" dir="ltr">
          {Array.from({ length: 24 }, (_, i) => { const full = Math.max(0, Math.min(1, hours - i)); return <span key={i} className="relative block aspect-square overflow-hidden rounded-md bg-white/[0.09] sm:rounded-lg"><span className="absolute inset-x-0 bottom-0 transition-[height] duration-500" style={{ height: `${full * 100}%`, background: bad ? GOLD : LILAC, transitionDelay: `${i * 12}ms` }} /></span>; })}
        </div>
        <p className="mt-3 flex flex-wrap justify-between gap-x-5 gap-y-1 text-sm"><span>{t.day}</span>{days > 1 && <span className="font-semibold text-[#fdb228]">{t.more(days.toLocaleString(at, { maximumFractionDigits: days < 10 ? 1 : 0 }))}</span>}</p>
      </div>
    </div>
  );
}
