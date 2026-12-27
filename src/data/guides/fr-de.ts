import type { ClinkoText } from "./es-pt";
import type { Guide, Lang } from "./types";

/* French and German. Same rules as in en.ts: Clinko is ours and we say so, no promised income, never that Clinko pays money for coins. */

const day = { published: "2026-12-27", updated: "2026-12-27" };
const base = (lang: Lang) => ({ lang, ...day });
const REPORT = "/guides/real-or-fake-earning-app#where-to-report";

export const FR: Guide[] = [
  {
    ...base("fr"),
    slug: "jeux-pour-gagner-de-l-argent",
    group: "play",
    clinko: true,
    title: "Jeux pour gagner de l'argent gratuitement : la vérité (2027)",
    heading: "Jeux pour gagner de l'argent gratuitement : comment ça marche vraiment",
    description: "Peut-on gagner quelque chose en jouant gratuitement ? Qui paie les récompenses, à quoi s'attendre, quels jeux éviter et comment choisir une appli sûre.",
    short: "Les jeux gratuits à récompenses affichent des publicités et en reversent une partie aux joueurs sous forme de pièces ou de points. C'est un petit plus, pas un salaire. Et on ne paie jamais pour jouer.",
    blocks: [
      { h: "Comment un jeu gratuit peut offrir des récompenses" },
      { p: "Un annonceur verse une petite somme à l'appli chaque fois qu'une publicité est regardée. L'appli en garde une partie et en transforme une autre en pièces pour vous. Voilà pourquoi les récompenses sont modestes, et pourquoi une vidéo passe presque toujours avant." },
      { h: "Jouer gratuitement ou payer pour jouer : rien à voir" },
      { table: { head: ["", "Appli de récompenses gratuite", "Jeu d'argent"], rows: [["Ce que ça coûte", "Rien", "Une entrée, un dépôt ou une mise"], ["Ce que vous risquez", "Du temps", "Votre argent"], ["Qui paie les gains", "Les annonceurs", "Les autres joueurs"]] } },
      { p: "Si un jeu demande un dépôt avant de pouvoir gagner, fermez-le." },
      { h: "Les types de jeux" },
      { list: ["**Hasard :** roue, cartes à gratter, dés. Des parties de quelques secondes.", "**Adresse et savoir :** quiz, morpion, puzzles. Ici, c'est vous qui faites la différence.", "**Classements sans frais :** les plus actifs de la semaine reçoivent un bonus."] },
      { p: "[Clinko](/fr/clinko) est notre appli, gardez-le en tête : elle est gratuite, propose neuf jeux rapides et un classement hebdomadaire, et les pièces s'échangent contre les récompenses affichées dans l'appli. Les récompenses ouvrent pays par pays, en commençant par l'Inde." },
      { h: "Mieux utiliser son temps" },
      { steps: ["Venez chaque jour : la série et le bonus quotidien demandent le moins d'effort.", "Faites d'abord les tâches du jour, car jouer compte souvent aussi pour elles.", "Choisissez le quiz si vous connaissez le sujet : la chance n'y est pour rien.", "Coupez le VPN. Beaucoup de ces applis ne marchent pas avec."] },
      { h: "Avant d'installer" },
      { p: "Regardez le minimum pour échanger, le délai, ce qui existe dans votre pays et l'âge requis. Lisez ensuite les avis les plus récents, pas les meilleurs. La liste complète est ici : [appli fiable ou arnaque ?](/fr/guides/application-pour-gagner-de-l-argent-arnaque)" },
    ],
    faq: [
      { q: "Quel jeu donne des récompenses sans payer ?", a: "Toute appli de récompenses sérieuse : elle est gratuite et vit de la publicité. Si elle demande un dépôt, ce n'en est pas une." },
      { q: "Combien peut-on gagner en jouant ?", a: "Peu, et cela dépend du pays, des publicités disponibles et du temps passé. Méfiez-vous de ceux qui annoncent une somme par jour." },
      { q: "Existe-t-il des jeux qui paient tout de suite ?", a: "Les pièces arrivent tout de suite. L'échange prend plus de temps presque partout, car l'appli vérifie d'abord qu'il n'y a pas de triche." },
    ],
  },
  {
    ...base("fr"),
    slug: "application-pour-gagner-de-l-argent-arnaque",
    group: "legit",
    clinko: true,
    title: "Application pour gagner de l'argent : fiable ou arnaque ?",
    heading: "Application pour gagner de l'argent : fiable ou arnaque ? Dix vérifications",
    description: "Comment savoir en cinq minutes si une application pour gagner de l'argent est fiable : dix vérifications, les pièges courants et que faire si vous avez payé.",
    short: "Le test le plus rapide : vous demande-t-elle de l'argent ? Une appli sérieuse ne le fait jamais. Regardez ensuite d'où elle vient, qui est derrière et si ses règles sont écrites.",
    blocks: [
      { h: "Les dix vérifications" },
      { steps: ["**Aucun paiement.** Ni pour entrer, ni pour monter de niveau, ni pour débloquer votre solde.", "**Elle est sur Google Play ou l'App Store,** pas dans un fichier Telegram ou WhatsApp.", "**Le développeur a un nom,** un site et une adresse qui répond.", "**La politique de confidentialité nomme l'entreprise.**", "**Elle ne demande que les autorisations utiles.** Un jeu n'a pas à lire vos SMS.", "**Le minimum pour échanger ne bouge pas** quand vous vous en approchez.", "**Quelqu'un répond aux avis.** Lisez les plus récents, à deux et trois étoiles.", "**Aucune somme par jour n'est promise.**", "**On ne vous presse pas** avec un compte à rebours ou des places limitées.", "**Vous pouvez supprimer votre compte et vos données.**"] },
      { h: "Les pièges qui reviennent chaque année" },
      { list: ["**Les frais de retrait :** un gros solde s'affiche, mais il faut d'abord payer une « taxe ». Ce solde n'a jamais existé.", "**Le premier paiement facile :** une petite somme, puis un groupe « premium » avec dépôt.", "**Le nom emprunté :** le logo d'une appli connue, avec une lettre changée.", "**Le faux support :** quelqu'un dans les commentaires demande un code ou un partage d'écran."] },
      { h: "Vous avez déjà payé ?" },
      { steps: ["Ne payez plus rien. Un second paiement ne ramène pas le premier.", "Appelez votre banque et bloquez le moyen de paiement.", `Signalez-le à la police ou au service officiel de votre pays. [Liste de quelques pays (en anglais)](${REPORT}).`, "Gardez captures, numéros et reçus, puis signalez l'appli dans la boutique."] },
      { p: "Laissez [Google Play Protect](https://support.google.com/googleplay/answer/2812853) activé : il vérifie les applis avant l'installation." },
      { p: "Faites passer le même test à la nôtre : [qu'est-ce que Clinko, et comment le vérifier](/fr/clinko)." },
    ],
    faq: [
      { q: "Une appli de Google Play est-elle toujours fiable ?", a: "Elle est plus sûre qu'un fichier trouvé ailleurs, mais regardez quand même le développeur, les autorisations et les avis récents." },
      { q: "Peut-on se fier à une capture de paiement ?", a: "Non. Elle se fabrique en quelques secondes. Les avis récents et une réponse du support en disent plus." },
    ],
  },
  {
    ...base("fr"),
    slug: "jeu-de-fleches-solution",
    group: "arrows",
    title: "Jeu de flèches : réussir chaque niveau, avec 7 astuces",
    heading: "Jeu de flèches : sept astuces pour réussir chaque niveau",
    description: "Bloqué dans un jeu de flèches ? La règle du puzzle, sept astuces pour les niveaux difficiles, un exemple résolu et 100 niveaux avec leur solution.",
    short: "Cherchez les flèches dont le chemin est libre jusqu'au bord et touchez-les d'abord. Chaque flèche qui part ouvre la voie à d'autres. De l'extérieur vers le centre, le plateau devient plus facile à chaque coup.",
    blocks: [
      { h: "La règle" },
      { p: "Chaque flèche part dans la direction de sa pointe. S'il y a quelque chose sur cette ligne, elle reste. Seule la pointe compte : le corps suit son propre chemin, comme un serpent." },
      { h: "Sept astuces" },
      { steps: ["**Commencez par le bord :** les flèches tournées vers l'extérieur sont libres.", "**Suivez la pointe des yeux** jusqu'au bout avant de toucher.", "**Videz un côté entier :** il servira de sortie au centre.", "**Trouvez la flèche clé,** la longue qui en bloque cinq autres.", "**Raisonnez à l'envers :** qui est devant celle que je veux libérer ? Et devant celle-là ?", "**On ne peut pas gâcher le plateau :** une flèche qui part ne ferme jamais un chemin.", "**Gardez les indices** pour la fin, quand il reste peu de flèches."] },
      { h: "Un exemple résolu", id: "example" },
      { p: "C'est le niveau « Fish » d'[Arrow Puzzle](/products/arrow-puzzle), notre jeu. Les numéros montrent un ordre qui marche : de 1 à 6, tout est libre dès le début, et quand la 2 est partie, le côté droit s'ouvre pour la 7, la 8 et la 9." },
      { h: "Pourquoi certains niveaux sont durs" },
      { p: "Ce n'est pas le nombre de flèches, c'est le peu de flèches libres au départ. Si vous êtes bloqué, arrêtez de compter les flèches et cherchez les sorties. Notre [guide des niveaux](/products/arrow-puzzle/levels) (en anglais) montre les 100 plateaux avec leur ordre." },
    ],
    faq: [
      { q: "Un niveau peut-il devenir impossible ?", a: "Non, avec la règle classique. Chaque flèche qui part ne fait que libérer de la place." },
      { q: "Y a-t-il une seule solution ?", a: "Non. Plusieurs flèches sont souvent libres en même temps, et vous choisissez l'ordre." },
    ],
  },
];

export const CLINKO_FR: ClinkoText = {
  ...base("fr"),
  title: "Clinko, c'est quoi ? L'appli gratuite de jeux à récompenses",
  heading: "Clinko : ce que c'est et comment ça marche",
  description: "Clinko est une appli Android gratuite de jeux à récompenses, créée par AKgroupz. Jeux, pièces, diamants, pays et comment vérifier qu'elle est fiable.",
  short: "Clinko est une appli de récompenses gratuite pour Android, créée par AKgroupz. Vous jouez de courtes parties, collectez des pièces et choisissez parmi les récompenses affichées dans l'appli. Il n'y a rien à payer. Elle est réservée aux plus de 18 ans.",
  blocks: [
    { h: "Les jeux" },
    { list: ["**Spin & Win** et **Scratch Cards :** roue et cartes à gratter ; elles donnent des diamants.", "**Daily Quiz :** culture générale contre la montre.", "**Tic Tac Toe :** le morpion contre l'ordinateur, sur trois niveaux.", "**Clinko Got Latent :** devinez un nombre caché de 0 à 10.", "**Balloon Pop, Dice Roll et Flip the Coin :** des parties de quelques secondes.", "**Future Games :** des histoires pour rire, sans pièces."] },
    { h: "Pièces et diamants" },
    { p: "Les **pièces** viennent des jeux, des bonus et des tâches, et servent aux récompenses. Les **diamants** lancent les parties de presque tous les jeux. Ni les unes ni les autres ne s'achètent." },
    { h: "Récompenses et pays" },
    { p: "Les récompenses ouvrent pays par pays, en commençant par l'Inde. L'onglet **Rewards** indique ce qui existe aujourd'hui dans votre pays et combien de pièces il faut : regardez-le avant de commencer. L'appli est en anglais." },
    { h: "Fiable ? Vérifiez vous-même" },
    { p: "Elle est sur [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) sous **com.clinko.app**, ne demande aucun dépôt, sa [politique de confidentialité](/products/clinko/privacy-policy) et ses [conditions](/products/clinko/terms-and-conditions) sont publiques (en anglais), et le compte [peut être supprimé](/products/clinko/account-deletion). Il est vrai aussi que c'est un petit plus pour les moments libres, pas un métier." },
  ],
  faq: [
    { q: "Clinko est-elle gratuite ?", a: "Oui. Pas de dépôt, rien à acheter. L'appli vit de la publicité." },
    { q: "Fonctionne-t-elle avec un VPN ?", a: "Non. Coupez-le avant d'ouvrir l'appli." },
    { q: "Où trouver de l'aide ?", a: "Dans Help & Support, dans l'appli, ou à clinko.support@gmail.com. Le support ne demande jamais de mot de passe ni de code." },
  ],
};

export const DE: Guide[] = [
  {
    ...base("de"),
    slug: "mit-spielen-geld-verdienen",
    group: "play",
    clinko: true,
    title: "Mit Spielen Geld verdienen: So funktionieren die Apps (2027)",
    heading: "Mit Spielen Geld verdienen: was wirklich dahintersteckt",
    description: "Wie kostenlose Spiele-Apps Prämien geben können, was realistisch ist, worin sie sich von Glücksspiel unterscheiden und woran du eine seriöse App erkennst.",
    short: "Kostenlose Prämien-Apps zeigen Werbung und geben einen Teil davon als Münzen oder Punkte an die Spieler zurück. Das ist ein kleines Extra, kein Gehalt. Und zum Mitspielen zahlst du nie etwas.",
    blocks: [
      { h: "Woher die Prämien kommen" },
      { p: "Ein Werbekunde zahlt der App einen kleinen Betrag, wenn eine Anzeige angesehen wird. Die App behält einen Teil und macht aus einem anderen Münzen für dich. Deshalb sind die Prämien klein, und deshalb läuft davor fast immer ein Video." },
      { h: "Kostenlos spielen oder Geld einsetzen: ein großer Unterschied" },
      { table: { head: ["", "Kostenlose Prämien-App", "Spiel um Geld"], rows: [["Was es kostet", "Nichts", "Startgeld, Einzahlung oder Einsatz"], ["Was du verlieren kannst", "Zeit", "Dein Geld"], ["Wer die Gewinne bezahlt", "Werbekunden", "Die anderen Spieler"]] } },
      { p: "Verlangt ein Spiel eine Einzahlung, bevor du etwas verdienen kannst, schließ es wieder." },
      { h: "Welche Spiele es gibt" },
      { list: ["**Glück:** Glücksrad, Rubbellose, Würfel. Runden von wenigen Sekunden.", "**Können:** Quiz, Tic Tac Toe, Puzzles. Hier zählt, was du weißt.", "**Ranglisten ohne Startgeld:** Die Aktivsten der Woche bekommen etwas extra."] },
      { p: "[Clinko](/de/clinko) ist unsere eigene App, lies das bitte mit diesem Wissen: Sie ist kostenlos, hat neun kurze Spiele und eine Wochenrangliste, und Münzen lassen sich gegen die Prämien einlösen, die die App anzeigt. Die Prämien starten Land für Land, zuerst in Indien." },
      { h: "Mehr aus der gleichen Zeit machen" },
      { steps: ["Schau täglich vorbei: Serien und Tagesbonus kosten am wenigsten Mühe.", "Erledige zuerst die Tagesaufgaben, denn Spielen zählt dafür oft mit.", "Nimm das Quiz, wenn du dich auskennst: Dort entscheidest du, nicht das Glück.", "Schalte das VPN aus. Viele dieser Apps laufen damit nicht."] },
      { h: "Vor dem Installieren" },
      { p: "Prüfe, ab wann du einlösen kannst, wie lange es dauert, was es in deinem Land gibt und ab welchem Alter. Lies dann die neuesten Bewertungen, nicht die besten. Die ganze Liste: [seriös oder Betrug?](/de/guides/geld-verdienen-app-serioes)" },
    ],
    faq: [
      { q: "Welche Spiele geben Prämien ohne Einzahlung?", a: "Jede seriöse Prämien-App: Sie ist kostenlos und lebt von Werbung. Verlangt sie eine Einzahlung, gehört sie nicht dazu." },
      { q: "Wie viel kann man mit Spielen verdienen?", a: "Wenig, und es hängt vom Land, von der verfügbaren Werbung und der Zeit ab. Vorsicht bei allen, die einen Betrag pro Tag nennen." },
      { q: "Gibt es Spiele mit sofortiger Auszahlung?", a: "Münzen kommen sofort. Das Einlösen dauert fast überall länger, weil vorher auf Betrug geprüft wird." },
    ],
  },
  {
    ...base("de"),
    slug: "geld-verdienen-app-serioes",
    group: "legit",
    clinko: true,
    title: "Geld-verdienen-App: seriös oder Betrug? 10 schnelle Checks",
    heading: "Ist diese Geld-verdienen-App seriös? Zehn schnelle Checks",
    description: "In fünf Minuten erkennen, ob eine Geld-verdienen-App seriös ist: zehn Checks, die häufigsten Maschen und was zu tun ist, wenn du schon bezahlt hast.",
    short: "Der schnellste Test: Will sie Geld von dir? Eine seriöse App will das nie. Danach schau, woher sie kommt, wer dahintersteht und ob die Regeln aufgeschrieben sind.",
    blocks: [
      { h: "Die zehn Checks" },
      { steps: ["**Keine Zahlung.** Nicht für den Beitritt, nicht für ein Level, nicht für die Auszahlung.", "**Sie steht bei Google Play oder im App Store,** nicht als Datei in Telegram oder WhatsApp.", "**Der Entwickler hat einen Namen,** eine Website und eine Adresse, die antwortet.", "**Die Datenschutzerklärung nennt die Firma.**", "**Sie will nur nötige Berechtigungen.** Ein Spiel muss keine SMS lesen.", "**Die Mindestmenge zum Einlösen bleibt gleich,** auch wenn du nah dran bist.", "**Jemand antwortet auf Bewertungen.** Lies die neuen mit zwei und drei Sternen.", "**Kein Betrag pro Tag wird versprochen.**", "**Niemand drängt dich** mit Countdown oder wenigen Plätzen.", "**Du kannst Konto und Daten löschen.**"] },
      { h: "Maschen, die jedes Jahr wiederkommen" },
      { list: ["**Die Auszahlungsgebühr:** Ein großes Guthaben erscheint, aber erst sollst du \"Steuern\" zahlen. Das Guthaben gab es nie.", "**Die leichte erste Auszahlung:** ein kleiner Betrag, dann eine \"Premium-Gruppe\" mit Einzahlung.", "**Der geliehene Name:** das Logo einer bekannten App, ein Buchstabe anders.", "**Der falsche Support:** Jemand in den Kommentaren will einen Code oder deinen Bildschirm sehen."] },
      { h: "Schon bezahlt?" },
      { steps: ["Zahl nichts mehr. Die zweite Zahlung holt die erste nicht zurück.", "Ruf deine Bank an und lass das Zahlungsmittel sperren.", `Melde es der Polizei oder der offiziellen Stelle deines Landes. [Liste einiger Länder (englisch)](${REPORT}).`, "Heb Screenshots, Nummern und Belege auf und melde die App im Store."] },
      { p: "Lass [Google Play Protect](https://support.google.com/googleplay/answer/2812853) eingeschaltet: Es prüft Apps vor der Installation." },
      { p: "Mach den gleichen Test mit unserer App: [was Clinko ist und wie du es prüfst](/de/clinko)." },
    ],
    faq: [
      { q: "Ist jede App bei Google Play seriös?", a: "Sie ist sicherer als eine Datei von irgendwo. Schau trotzdem auf Entwickler, Berechtigungen und neue Bewertungen." },
      { q: "Kann ich einem Screenshot einer Auszahlung trauen?", a: "Nein. So etwas ist in Sekunden gefälscht. Neue Bewertungen und eine Antwort vom Support sagen mehr." },
    ],
  },
  {
    ...base("de"),
    slug: "pfeil-puzzle-loesen",
    group: "arrows",
    title: "Pfeil-Puzzle lösen: 7 Tipps für schwere Level",
    heading: "Pfeil-Puzzle lösen: sieben Tipps, die immer helfen",
    description: "Du hängst in einem Pfeil-Puzzle fest? Die Regel, sieben Tipps für schwere Level, ein gelöstes Beispiel und 100 Level mit Lösung.",
    short: "Such die Pfeile, deren Weg bis zum Rand frei ist, und tippe sie zuerst an. Jeder Pfeil, der geht, macht anderen Platz. Von außen nach innen wird das Feld mit jedem Tipp leichter.",
    blocks: [
      { h: "Die Regel" },
      { p: "Jeder Pfeil verlässt das Feld in Richtung seiner Spitze. Steht etwas in dieser Linie, bleibt er. Nur die Spitze zählt: Der Körper folgt seinem eigenen Weg wie eine Schlange." },
      { h: "Sieben Tipps" },
      { steps: ["**Fang am Rand an:** Pfeile, die nach außen zeigen, sind frei.", "**Folge der Spitze mit den Augen** bis zum Ende, bevor du tippst.", "**Räum eine Seite ganz leer:** Sie wird zum Ausgang für die Mitte.", "**Such den Schlüsselpfeil,** den langen, der fünf andere blockiert.", "**Denk rückwärts:** Wer steht vor dem, den ich befreien will? Und wer vor diesem?", "**Du kannst nichts verderben:** Ein Pfeil, der geht, verschließt nie einen Weg.", "**Heb Hinweise auf** für das Ende, wenn nur noch wenige Pfeile da sind."] },
      { h: "Ein gelöstes Beispiel", id: "example" },
      { p: "Das ist das Level „Fish“ aus [Arrow Puzzle](/products/arrow-puzzle), unserem Spiel. Die Zahlen zeigen eine Reihenfolge, die klappt: 1 bis 6 sind von Anfang an frei, und wenn die 2 weg ist, öffnet sich die rechte Seite für 7, 8 und 9." },
      { h: "Warum schwere Level schwer sind" },
      { p: "Es liegt nicht an der Zahl der Pfeile, sondern daran, wie wenige am Anfang frei sind. Wenn du festhängst, zähl keine Pfeile, sondern such Ausgänge. In unserer [Level-Übersicht](/products/arrow-puzzle/levels) (englisch) stehen alle 100 Felder mit Reihenfolge." },
    ],
    faq: [
      { q: "Kann ein Level unlösbar werden?", a: "Nicht nach der klassischen Regel. Jeder Pfeil, der geht, schafft nur Platz." },
      { q: "Gibt es nur eine Lösung?", a: "Nein. Oft sind mehrere Pfeile gleichzeitig frei, und du wählst die Reihenfolge." },
    ],
  },
];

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
