"use client";

import { useState } from "react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Choice, Fact, GOLD, LILAC, Slide } from "./kit";

/* A big number of coins says nothing without a rate: what they are worth, and how long one taps for them. */

const COINS = [1e4, 5e4, 1e5, 2.5e5, 5e5, 1e6, 2.5e6, 1e7, 5e7], RATES = [1e3, 1e4, 5e4, 1e5, 5e5, 1e6, 2e6, 1e7, 5e7], A_SECOND = 5;
type Money = { at: string; cur: string; unit: number; digits: number };
const USD = (at: string): Money => ({ at, cur: "USD", unit: 1, digits: 2 });
const MONEY: Record<Lang, Money> = { en: USD("en-US"), es: USD("es-MX"), ar: USD("en-US"), fr: { at: "fr", cur: "EUR", unit: 1, digits: 2 }, de: { at: "de", cur: "EUR", unit: 1, digits: 2 }, hi: { at: "en-IN", cur: "INR", unit: 100, digits: 2 }, pt: { at: "pt-BR", cur: "BRL", unit: 5, digits: 2 }, id: { at: "id", cur: "IDR", unit: 10000, digits: 0 } };

type Say = { coins: string; named: string; yes: string; no: string; rate: (unit: string) => string; worth: string; hours: string; hour: string; open: [string, string]; little: [string, string]; fine: [string, string] };
const SAY: Record<Lang, Say> = {
  en: { coins: "Coins on the screen", named: "Does the app name a rate?", yes: "Yes, it is written down", no: "No, nowhere", rate: (u) => `Coins for ${u}`, worth: "is what they are worth", hours: "hours of tapping for it", hour: "for one hour of tapping", open: ["Nobody knows", "Without a rate the number is a picture. The app can decide later that it is worth nothing, and it has broken no promise."], little: ["A lot of tapping", "The number is big and the value small. Many apps choose the rate so that it looks just like this."], fine: ["A small extra", "With this rate something is left. Now check whether the rate stays the same, and redeem the smallest reward first."] },
  hi: { coins: "स्क्रीन पर कॉइन", named: "क्या ऐप रेट बताता है?", yes: "हां, लिखा हुआ है", no: "नहीं, कहीं नहीं", rate: (u) => `${u} के लिए कॉइन`, worth: "इनकी असली कीमत", hours: "घंटे टैप करना पड़ेगा", hour: "एक घंटे टैप करने का", open: ["कोई नहीं जानता", "रेट के बिना नंबर सिर्फ तस्वीर है। ऐप बाद में कह सकता है कि इसकी कोई कीमत नहीं, और उसने कोई वादा भी नहीं तोड़ा।"], little: ["मेहनत बहुत, मिला थोड़ा", "नंबर बड़ा है, कीमत छोटी। कई ऐप रेट इसी तरह चुनते हैं कि ऐसा ही दिखे।"], fine: ["एक छोटा सा एक्स्ट्रा", "इस रेट पर कुछ बचता है। अब देखिए कि रेट वही रहता है या नहीं, और पहले सबसे छोटा रिवॉर्ड लीजिए।"] },
  es: { coins: "Monedas en la pantalla", named: "¿La app dice su cambio?", yes: "Sí, está escrito", no: "No, en ningún sitio", rate: (u) => `Monedas por ${u}`, worth: "es lo que valen", hours: "horas tocando para eso", hour: "por una hora tocando", open: ["Nadie lo sabe", "Sin cambio, el número es un dibujo. La app puede decidir después que no vale nada, y no ha roto ninguna promesa."], little: ["Mucho tocar", "El número es grande y el valor pequeño. Muchas apps eligen el cambio justo para que parezca así."], fine: ["Un pequeño extra", "Con este cambio queda algo. Ahora mira si el cambio sigue igual, y canjea primero la recompensa más pequeña."] },
  pt: { coins: "Moedas na tela", named: "O app informa a taxa de troca?", yes: "Sim, está escrita", no: "Não, em lugar nenhum", rate: (u) => `Moedas para ${u}`, worth: "é o que elas valem", hours: "horas tocando para isso", hour: "por uma hora tocando", open: ["Ninguém sabe", "Sem taxa de troca, o número é um desenho. O app pode decidir depois que não vale nada, e não quebrou promessa nenhuma."], little: ["Muito toque", "O número é grande e o valor é pequeno. Muitos apps escolhem a taxa exatamente para parecer assim."], fine: ["Um pequeno extra", "Com esta taxa sobra alguma coisa. Agora veja se ela continua igual e resgate primeiro a menor recompensa."] },
  fr: { coins: "Pièces à l’écran", named: "L’appli annonce-t-elle un taux ?", yes: "Oui, il est écrit", no: "Non, nulle part", rate: (u) => `Pièces pour ${u}`, worth: "c’est ce qu’elles valent", hours: "heures à taper pour cela", hour: "pour une heure à taper", open: ["Personne ne le sait", "Sans taux, le nombre est un dessin. L’appli peut décider plus tard qu’il ne vaut rien, et elle n’a rompu aucune promesse."], little: ["Beaucoup de tapes", "Le nombre est grand, la valeur petite. Beaucoup d’applis choisissent le taux justement pour cet effet."], fine: ["Un petit plus", "Avec ce taux, il reste quelque chose. Regardez maintenant s’il ne change pas, et échangez d’abord la plus petite récompense."] },
  de: { coins: "Münzen auf dem Bildschirm", named: "Nennt die App einen Kurs?", yes: "Ja, er steht da", no: "Nein, nirgends", rate: (u) => `Münzen für ${u}`, worth: "sind sie wert", hours: "Stunden tippen dafür", hour: "für eine Stunde Tippen", open: ["Das weiß niemand", "Ohne Kurs ist die Zahl ein Bild. Die App kann später entscheiden, dass sie nichts wert ist, und hat kein Versprechen gebrochen."], little: ["Viel getippt", "Die Zahl ist groß und der Wert klein. Viele Apps wählen den Kurs genau so, dass es danach aussieht."], fine: ["Ein kleines Extra", "Bei diesem Kurs bleibt etwas übrig. Sieh nach, ob er gleich bleibt, und lös zuerst die kleinste Prämie ein."] },
  ar: { coins: "العملات على الشاشة", named: "هل يذكر التطبيق سعر التحويل؟", yes: "نعم، مكتوب", no: "لا، في أي مكان", rate: (u) => `عدد العملات مقابل ${u}`, worth: "هذه قيمتها", hours: "ساعة من النقر لأجلها", hour: "مقابل ساعة من النقر", open: ["لا أحد يعرف", "بدون سعر تحويل الرقم مجرد رسم. يمكن للتطبيق أن يقرر لاحقاً أنه لا يساوي شيئاً، ولن يكون قد أخلف أي وعد."], little: ["نقر كثير", "الرقم كبير والقيمة صغيرة. كثير من التطبيقات تختار السعر ليبدو الأمر هكذا تماماً."], fine: ["إضافة صغيرة", "بهذا السعر يبقى شيء. تأكد الآن أن السعر لا يتغير، واستبدل أصغر مكافأة أولاً."] },
  id: { coins: "Koin di layar", named: "Apakah aplikasinya menyebut kurs?", yes: "Ya, tertulis", no: "Tidak, di mana pun", rate: (u) => `Koin untuk ${u}`, worth: "itulah nilainya", hours: "jam tap untuk itu", hour: "untuk satu jam tap", open: ["Tidak ada yang tahu", "Tanpa kurs, angka itu hanya gambar. Aplikasinya bisa memutuskan nanti bahwa nilainya nol, dan tidak ada janji yang dilanggar."], little: ["Banyak tap", "Angkanya besar, nilainya kecil. Banyak aplikasi sengaja memilih kurs supaya terlihat seperti ini."], fine: ["Tambahan kecil", "Dengan kurs ini masih ada sisanya. Sekarang lihat apakah kursnya tetap sama, dan tukarkan dulu hadiah terkecil."] },
};

export default function Taps({ lang }: DemoProps) {
  const t = SAY[lang], m = MONEY[lang], [coins, setCoins] = useState(6), [rate, setRate] = useState(6), [named, setNamed] = useState<"yes" | "no">("yes");
  const num = (v: number, d = 0) => v.toLocaleString(m.at, { maximumFractionDigits: d }), money = (v: number, d = m.digits) => v.toLocaleString(m.at, { style: "currency", currency: m.cur, currencyDisplay: "narrowSymbol", minimumFractionDigits: d, maximumFractionDigits: d });
  const worth = (COINS[coins] / RATES[rate]) * m.unit, hours = COINS[coins] / A_SECOND / 3600, hour = worth / hours, open = named === "no", kind = open ? "open" : hour / m.unit < 1 ? "little" : "fine", [head, text] = t[kind], bad = kind !== "fine";
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
      <div className="grid content-start gap-6">
        <Slide label={t.coins} show={num(COINS[coins])} value={coins} min={0} max={COINS.length - 1} set={setCoins} />
        <div><p className="mb-2 text-[0.95rem]">{t.named}</p><Choice label={t.named} list={[["yes", t.yes], ["no", t.no]]} now={named} set={setNamed} /></div>
        <div className={open ? "pointer-events-none opacity-30" : ""} aria-hidden={open}><Slide label={t.rate(money(m.unit, 0))} show={num(RATES[rate])} value={rate} min={0} max={RATES.length - 1} set={setRate} /></div>
      </div>
      <div aria-live="polite">
        <p dir="ltr" className="text-4xl font-semibold tracking-[-0.03em] text-white tabular-nums rtl:text-end sm:text-6xl">{num(COINS[coins])}</p>
        <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
          <Fact gold={bad} v={open ? "?" : money(worth)}>{t.worth}</Fact>
          <Fact v={num(hours, hours < 10 ? 1 : 0)}>{t.hours}</Fact>
          <Fact gold={bad} v={open ? "?" : money(hour)}>{t.hour}</Fact>
        </div>
        <div className="mt-6 rounded-2xl p-5" style={{ background: bad ? "rgb(253 178 40 / .14)" : "rgb(207 168 255 / .14)" }}>
          <p className="text-2xl leading-snug font-semibold" style={{ color: bad ? GOLD : LILAC }}>{head}</p>
          <p className="mt-1.5 min-h-20 leading-relaxed">{text}</p>
        </div>
      </div>
    </div>
  );
}
