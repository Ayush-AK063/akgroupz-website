import type { ClinkoText } from "./es-pt";
import type { Lang } from "./types";

/* French and German. Same rules as in en.ts: Clinko is ours and we say so, no promised income, never that Clinko pays money for coins. */

const day = { published: "2026-12-27", updated: "2026-12-27" };
const base = (lang: Lang) => ({ lang, ...day });

export const CLINKO_FR: ClinkoText = {
  ...base("fr"),
  title: "Clinko, c'est quoi ? L'appli gratuite de jeux à récompenses",
  heading: "Clinko : ce que c'est et comment ça marche",
  description: "Clinko est une appli Android gratuite de jeux à récompenses, créée par AKgroupz. Jeux, pièces, diamants, pays et comment vérifier qu'elle est fiable.",
  short: "Clinko est une appli de récompenses gratuite pour Android, créée par AKgroupz. Vous jouez de courtes parties, collectez des pièces et choisissez parmi les récompenses affichées dans l'appli. Il n'y a rien à payer. Elle est réservée aux plus de 18 ans.",
  blocks: [
    { h: "Les jeux" },
    { list: ["**Spin & Win** et **Scratch Cards :** roue et cartes à gratter ; elles donnent des diamants.", "**Daily Quiz :** culture générale contre la montre.", "**Tic Tac Toe :** le morpion contre l'ordinateur, sur trois niveaux.", "**Clinko Got Latent :** devinez un nombre caché de 0 à 10.", "**Balloon Pop, Dice Roll et Flip the Coin :** des parties de quelques secondes.", "**Future Games :** des histoires pour rire, sans pièces."] },
    { h: "Pièces et diamants" },
    { p: "Les **pièces** viennent des jeux, des bonus et des tâches, et servent aux récompenses. Les **diamants** lancent les parties de presque tous les jeux. Ni les unes ni les autres ne s'achètent." },
    { h: "Récompenses et pays" },
    { p: "Les récompenses ouvrent pays par pays, en commençant par l'Inde. L'onglet **Rewards** indique ce qui existe aujourd'hui dans votre pays et combien de pièces il faut : regardez-le avant de commencer. L'appli est en anglais." },
    { h: "Fiable ? Vérifiez vous-même" },
    { p: "Elle est sur [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) sous **com.clinko.app**, ne demande aucun dépôt, sa [politique de confidentialité](/products/clinko/privacy-policy) et ses [conditions](/products/clinko/terms-and-conditions) sont publiques (en anglais), et le compte [peut être supprimé](/products/clinko/account-deletion). Il est vrai aussi que c'est un petit plus pour les moments libres, pas un métier." },
  ],
  faq: [
    { q: "Clinko est-elle gratuite ?", a: "Oui. Pas de dépôt, rien à acheter. L'appli vit de la publicité." },
    { q: "Fonctionne-t-elle avec un VPN ?", a: "Non. Coupez-le avant d'ouvrir l'appli." },
    { q: "Où trouver de l'aide ?", a: "Dans Help & Support, dans l'appli, ou à clinko.support@gmail.com. Le support ne demande jamais de mot de passe ni de code." },
  ],
};

export const CLINKO_DE: ClinkoText = {
  ...base("de"),
  title: "Was ist Clinko? Kostenlose Spiele-App mit Prämien",
  heading: "Was Clinko ist und wie es funktioniert",
  description: "Clinko ist eine kostenlose Spiele-App mit Prämien für Android, gemacht von AKgroupz. Spiele, Münzen, Diamanten, Länder und wie du sie selbst prüfst.",
  short: "Clinko ist eine kostenlose Prämien-App für Android von AKgroupz. Du spielst kurze Runden, sammelst Münzen und wählst aus den Prämien, die die App anzeigt. Es kostet nichts. Die App ist nur für Erwachsene ab 18.",
  blocks: [
    { h: "Welche Spiele es gibt" },
    { list: ["**Spin & Win** und **Scratch Cards:** Glücksrad und Rubbelkarten; sie geben Diamanten.", "**Daily Quiz:** Allgemeinwissen gegen die Uhr.", "**Tic Tac Toe:** gegen den Computer, in drei Stufen.", "**Clinko Got Latent:** Errate eine versteckte Zahl von 0 bis 10.", "**Balloon Pop, Dice Roll und Flip the Coin:** Runden von wenigen Sekunden.", "**Future Games:** Geschichten zum Lachen, ohne Münzen."] },
    { h: "Münzen und Diamanten" },
    { p: "**Münzen** bekommst du durch Spiele, Boni und Aufgaben; sie sind für die Prämien da. **Diamanten** starten die Runden der meisten Spiele. Beides kann man nicht kaufen." },
    { h: "Prämien und Länder" },
    { p: "Die Prämien starten Land für Land, zuerst in Indien. Der Bereich **Rewards** zeigt, was es heute in deinem Land gibt und wie viele Münzen es braucht: Schau dort nach, bevor du sammelst. Die App ist auf Englisch." },
    { h: "Seriös? Prüf es selbst" },
    { p: "Sie steht bei [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) als **com.clinko.app**, verlangt keine Einzahlung, hat eine öffentliche [Datenschutzerklärung](/products/clinko/privacy-policy) und [Bedingungen](/products/clinko/terms-and-conditions) (englisch), und das Konto [lässt sich löschen](/products/clinko/account-deletion). Wahr ist auch: Es ist ein kleines Extra für freie Minuten, kein Job." },
  ],
  faq: [
    { q: "Ist Clinko kostenlos?", a: "Ja. Es gibt keine Einzahlung und nichts zu kaufen. Die App lebt von Werbung." },
    { q: "Läuft Clinko mit VPN?", a: "Nein. Schalte es aus, bevor du die App öffnest." },
    { q: "Wo bekomme ich Hilfe?", a: "In der App unter Help & Support oder bei clinko.support@gmail.com. Der Support fragt nie nach Passwörtern oder Codes." },
  ],
};
