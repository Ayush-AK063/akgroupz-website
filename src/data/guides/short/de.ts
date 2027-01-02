export const SHORT_DE = `
@ start mit-clinko-anfangen
T Mit Clinko anfangen: die ersten zehn Minuten
H Mit Clinko anfangen: deine ersten zehn Minuten
S Installiere Clinko aus Google Play, melde dich mit Google an und beginne mit dem kostenlosen Rad. Zehn ruhige Minuten reichen, um alles zu verstehen.
? Was brauchst du zum Anmelden? | *Ein Google-Konto | Eine Telefonnummer | Eine Bankkarte :: Es gibt nur einen Knopf: Continue with Google. Kein neues Passwort. > 1
? Womit fängst du am besten an? | Tic Tac Toe | *Mit dem Rad | Mit den Würfeln :: Das Rad ist kostenlos und bringt Diamanten, und die öffnen die anderen Spiele. > 2
? Was kostet eine Runde an Geld? | Einen kleinen Einsatz | *Gar nichts :: In Clinko kann man nichts kaufen, nicht einmal aus Versehen. > 3
# Installieren und anmelden
+ Öffne Google Play und suche nach "Clinko". Der Hersteller heißt AKgroupz.
+ Tippe auf **Continue with Google** und wähle dein Konto.
+ Hat dir jemand einen Code geschickt? Gib ihn ein, bevor du deine erste Münze abholst. Danach geht es nicht mehr.
# Was du in den ersten zehn Minuten tun kannst
X Das Rad einmal drehen und die Diamanten abholen
X Ein Rubbellos freirubbeln
X Den Tagesbonus abholen
X Eine leichte Runde Tic Tac Toe spielen
X Die Aufgaben öffnen und sehen, was heute dran ist
X Auf die Bestenliste schauen, wie weit die anderen sind
# Münzen und Diamanten sind zweierlei
| | Diamanten | Münzen
| Woher | Rad, Rubbellose | Spiele, Aufgaben, Boni, Freunde
| Wofür | Um eine Runde zu starten | Prämien und dein Platz in der Bestenliste
| Kann man sie kaufen? | Nein | Nein
Mehr dazu: [so sammelst du Diamanten](@diamonds).
# Warum vor dem Gewinn ein Video kommt
Ein Gewinn zählt erst, wenn du ihn abgeholt hast, und davor läuft meistens ein kurzes Video. Dieses Video bezahlt die Gewinne, und deshalb zahlst du nie. Schließt du es mittendrin, kommt nichts dazu.
! Schalte vorher dein VPN aus. Mit VPN öffnet sich die App nicht. Die [wenigen Regeln](@rules) sind schnell gelesen.
Q Ist Clinko kostenlos? :: Ja, ganz. Es gibt nichts zu kaufen und kein Abo. Die App lebt von Werbung.
Q Wie alt muss ich sein? :: 18 Jahre oder älter.
Q Gibt es Clinko fürs iPhone? :: Nein, im Moment nur für Android.

@ spin-win clinko-gluecksrad
T Clinko-Glücksrad: wie es funktioniert und was es bringt
H Das Glücksrad in Clinko: so drehst du, und das bringt es
S Das Rad ist kostenlos und bringt 1 bis {spinMax} Diamanten. Kleine Gewinne kommen oft, große selten. Mit Diamanten startest du die Spiele um Münzen.
? Was gewinnst du am Rad? | *Diamanten | Münzen | Gutscheine :: Diamanten sind deine Eintrittskarte für die anderen Spiele. > 1
? Du tippst etwas fester. Was ändert sich? | Das Rad dreht weiter | *Nichts :: Das Ergebnis wird auf unserem Server gezogen, sobald du tippst. > 2
? Zehn kleine Gewinne hintereinander. Und Drehung elf? | Jetzt kommt ein großer | *Dieselben Chancen :: Das Rad hat kein Gedächtnis. > 2
# So drehst du
+ Öffne das Rad auf dem Home- oder Games-Bildschirm.
+ Tippe einmal auf den Knopf und lass es drehen.
+ Schau das kurze Video und hol die Diamanten ab. Erst dann gehören sie dir.
# Wer entscheidet, wo es stehen bleibt
Nicht dein Finger und nicht das Rad. Wenn du tippst, zieht unser Server das Ergebnis mit festen Chancen, und das Rad dreht sich zu diesem Feld. So bleibt es fair: Niemand kann das Ergebnis auf dem Handy ändern.
% wheel | Sieh selbst, wie sich der Zufall verhält
# Was du mit den Diamanten machst
Die meisten Spiele kosten {play} Diamanten pro Runde. Ein paar Drehungen bezahlen also eine Runde [Quiz](@quiz) oder [Tic Tac Toe](@tictactoe). Dort hast du das Ergebnis selbst in der Hand, und dort gibt es die Münzen.
# Mach das, lass das
g Gute Idee oder nicht? | Gute Idee | Lieber nicht
y Erst drehen, dann spielen :: Das Rad ist kostenlos und füllt deine Diamanten auf.
n Das Video schließen, sobald der Gewinn zu sehen ist :: Dann ist der Gewinn nicht abgeholt.
n Jemanden für einen "Rad-Trick" bezahlen :: Das Ergebnis ist nicht auf dem Handy, also kann es dort auch nichts ändern.
y Eine Pause machen, wenn kein Video lädt :: Manchmal gibt es gerade keins. Versuch es etwas später.
Q Kann ich am Rad Münzen gewinnen? :: Nein, das Rad bringt Diamanten. Münzen kommen aus Spielen, Aufgaben und Boni.
Q Gibt es bessere Zeiten zum Drehen? :: Nein. Die Chancen sind den ganzen Tag gleich.
Q Warum ist mein Gewinn nicht angekommen? :: Meistens wurde das Video zu früh geschlossen oder das Internet war kurz weg. Passiert es öfter, schreib uns im Support-Chat.

@ scratch clinko-rubbellos
T Clinko-Rubbellose: kostenlose Diamanten und so geht's
H Rubbellose in Clinko: rubbeln, schauen, abholen
S Ein Los kostet nichts und verbirgt 1 bis {scratchMax} Diamanten. Rubble, bis es sich von selbst öffnet, schau das kurze Video, und sie gehören dir.
? Musst du alles freirubbeln? | Ja, bis in die Ecke | *Nein, es öffnet sich selbst :: Wenn genug frei ist, geht das Los von allein auf. > 1
? Ist es wichtig, wo du anfängst? | *Nein | Ja, in der Mitte :: Was darunter liegt, steht schon fest. > 2
? Was kostet ein Los? | *Nichts | {play} Diamanten :: Rad und Rubbellos sind die beiden kostenlosen Spiele. > 3
# So rubbelst du
+ Öffne das Los und reib mit dem Finger über die silberne Schicht.
+ Wenn nur noch wenig übrig ist, öffnet es sich von selbst.
+ Hol die Diamanten nach dem kurzen Video ab.
# Was darunter liegt, steht schon fest
Der Gewinn wird auf unserem Server gezogen, bevor du ihn siehst. Schnell, langsam, links oder rechts: Das macht keinen Unterschied. Hab Spaß am Rubbeln und such keinen Trick darin.
# Rad oder Rubbellos?
| | Rad | Rubbellos
| Preis | Kostenlos | Kostenlos
| Gewinn | 1 bis {spinMax} Diamanten | 1 bis {scratchMax} Diamanten
| Gefühl | Mal wenig, mal viel | Klein, aber stetig
Nimm beides. Zusammen füllen sie deine Diamanten am schnellsten.
# Was viele glauben
= Die Lose links sind besser. :: Kein Los weiß, wo es liegt. Jedes wird für sich gezogen.
= Nach vielen kleinen kommt ein großes. :: Jedes Los fängt bei null an. Es kennt das letzte nicht.
= Langsam rubbeln hilft. :: Der Gewinn steht fest, bevor du das Los berührst.
= Zum Rubbeln brauche ich Diamanten. :: Nein. Es ist umgekehrt: Rubbeln bringt welche.
Q Wie viele Diamanten sind auf einem Los? :: Im Moment 1 bis {scratchMax}. Wir können die Zahlen ändern; es gilt, was die App zeigt.
Q Das Los geht nicht auf. Was nun? :: Rubble einen größeren Teil frei. Bleibt es zu, schließ das Spiel und öffne es neu.
Q Wofür sind die Diamanten gut? :: Sie starten Runden, zum Beispiel Quiz oder Tic Tac Toe. Alles dazu: [Diamanten](@diamonds).

@ quiz clinko-quiz
T Clinko-Quiz: Regeln, Zeit und Tipps für mehr Richtige
H Das Quiz in Clinko: fünf Fragen, je zwanzig Sekunden
S Eine Runde hat fünf Fragen mit je 20 Sekunden. Für jede richtige Antwort gibt es Münzen, und die Fragen sind jedes Mal neu.
? Wie viel Zeit hast du pro Frage? | 10 Sekunden | *20 Sekunden | Eine Minute :: Genug, um in Ruhe zu lesen, zu wenig, um nachzuschlagen. > 1
? Was passiert nach einer falschen Antwort? | Die Runde ist vorbei | *Die nächste Frage kommt :: Die Münzen für die richtigen behältst du. > 1
? Welches Spiel belohnt, was du weißt? | Das Rad | Die Würfel | *Das Quiz :: Hier wird nichts gezogen. Nur deine Antwort zählt. > 2
# So läuft eine Runde
+ Starte die Runde. Sie kostet {play} Diamanten.
+ Lies die Frage und wähle eine Antwort, bevor die Zeit um ist.
+ Am Ende siehst du, wie viele richtig waren, und holst alle Münzen auf einmal ab.
# Probier die zwanzig Sekunden hier aus
% round | Fünf kleine Fragen gegen die Uhr
# Fünf Gewohnheiten, die helfen
- **Lies die ganze Frage.** Ein kleines "not" dreht alles um.
- **Streich zuerst das Unmögliche.** Zwischen zwei wählt es sich leichter als zwischen vier.
- **Bleib bei der ersten Idee,** wenn du unsicher bist. Eine leere Antwort ist nie richtig.
- **Spiel, wenn du wach bist,** nicht kurz vor dem Einschlafen.
- **Merk dir, was du nicht wusstest.** Die Frage kommt nicht wieder, das Thema schon.
# Was nicht hilft
!! Die Antwort zu suchen dauert länger, als du Zeit hast. Und mehrere Konten, Skripte oder eine veränderte App führen zur Sperre, nicht zu mehr Münzen.
Q Wiederholen sich die Fragen? :: Nein, jede Runde bringt neue.
Q Was ist, wenn mitten in der Runde das Internet ausfällt? :: Eine Frage ohne Antwort zählt als leer. Spiel dort, wo die Verbindung stabil ist.
Q In welcher Sprache sind die Fragen? :: Auf Englisch. Einfaches Schulenglisch reicht.

@ tictactoe clinko-tic-tac-toe
T Tic Tac Toe in Clinko: so gewinnst du auf jeder Stufe
H Tic Tac Toe in Clinko: so gewinnst du, und so verlierst du nie
S Drei in einer Reihe bringen Münzen: bis zu {hard} auf Schwer. Sogar ein Unentschieden wird belohnt. Mit zwei Gewohnheiten verlierst du kaum noch.
? Welches Feld ist am Anfang am besten? | *Die Mitte oder eine Ecke | Ein Randfeld :: Von dort sind die meisten Reihen offen. > 2
? Was bringt ein Unentschieden? | Nichts | *Ein paar Münzen :: Weniger als ein Sieg, aber mehr als nichts. > 1
? Die andere Seite hat zwei in einer Reihe. Und nun? | Meine Reihe weiterbauen | *Blockieren :: Kannst du nicht sofort gewinnen, geht Blockieren vor. > 3
# Was eine Runde bringt
| Stufe | Sieg | Unentschieden
| Leicht | {easy} Münzen | {drawEasy} Münzen
| Mittel | {medium} Münzen | {drawMedium} Münzen
| Schwer | {hard} Münzen | {drawHard} Münzen
Eine Runde kostet {play} Diamanten. Die Münzen gehören dir, sobald du sie abgeholt hast.
# Der erste Zug
Nimm eine Ecke oder die Mitte. Die Mitte liegt in vier Reihen, eine Ecke in drei, ein Randfeld nur in zwei. Hat die andere Seite schon die Mitte, nimm eine Ecke und bleib ruhig.
# Drei Fragen vor jedem Zug
+ Kann ich jetzt gewinnen? Dann tu es.
+ Kann die andere Seite im nächsten Zug gewinnen? Dann blockiere.
+ Gibt es ein Feld, das zwei Reihen auf einmal öffnet? Das heißt Gabel und lässt sich nicht aufhalten.
# Hier üben
% tictactoe | Ein Feld ohne Münzen und ohne Uhr
Q Welche Stufe soll ich wählen? :: Fang mit Leicht an. Verlierst du dort nicht mehr, geh höher. Schwer bringt am meisten, und ein Unentschieden dort mehr als ein Sieg auf Leicht.
Q Kann man auf Schwer gewinnen? :: Gegen jemanden, der keine Fehler macht, endet es unentschieden. Deshalb ist ein Unentschieden auf Schwer etwas wert.
Q Spiele ich gegen Menschen? :: Nein, gegen die App.

@ latent clinko-got-latent-geheime-zahl
T Clinko Got Latent: so geht das Spiel mit der geheimen Zahl
H Clinko Got Latent: finde die geheime Zahl
S Die App denkt sich eine Zahl von 0 bis 10, und du rätst. Genau getroffen bringt die meisten Münzen, aber auch knapp daneben wird belohnt.
? Zwischen welchen Zahlen liegt die geheime? | 1 und 100 | *0 und 10 :: Elf mögliche Zahlen, alle mit derselben Chance. > 1
? Du sagst 6, es war 7. Was bekommst du? | Nichts | *Münzen für knapp daneben :: Um eins daneben ist das zweitbeste Ergebnis. > 2
? Welcher Tipp liegt nie weit weg? | 0 | *5 | 10 :: Von der 5 sind es höchstens fünf Schritte, in beide Richtungen. > 3
# So spielst du
+ Starte eine Runde für {play} Diamanten.
+ Wähle eine Zahl von 0 bis 10.
+ Die geheime Zahl erscheint. Warst du nah genug dran, hol deine Münzen ab.
# Auch knapp daneben zählt
| Dein Tipp | Münzen im Moment
| Genau richtig | {exact}
| Um 1 daneben | {near}
| Um 2 bis 5 daneben | {close}
| Weiter weg | Keine
# Gibt es eine kluge Zahl?
Genau zu treffen ist reines Glück: Jede Zahl hat dieselbe Chance. Aber nah dran zu sein ist eine Frage des Platzes. Vom Rand aus ist die Hälfte der Zahlen weit weg. Von der Mitte aus keine. Probier es und achte auf die farbigen Felder.
% latent | Wähle eine Zahl und sieh, was sie abdeckt
# Was du nicht glauben solltest
= Eine Zahl, die zweimal kam, kommt nicht mehr. :: Jede Runde wird neu gezogen. Die letzte ist vergessen.
= Es gibt Listen mit den nächsten Zahlen. :: Die Zahl wird auf unserem Server gezogen, wenn die Runde beginnt. Niemand kann sie vorher kennen.
= Mehr Diamanten erhöhen die Chance. :: Jede Runde kostet gleich viel und hat dieselben Chancen.
Q Was heißt hier "Latent"? :: Etwas Verborgenes. Die Zahl ist da, du siehst sie nur noch nicht.
Q Ist es ein Wissensspiel? :: Nein, ein Glücksspiel ohne Geld, mit etwas Überlegung, wohin man tippt. Willst du mit Wissen gewinnen, spiel [Quiz](@quiz).
Q Warum habe ich weniger Münzen bekommen als ein Freund? :: Er lag wohl näher dran. Je näher, desto mehr.

@ luck clinko-wuerfel-muenze-ballons
T Würfel, Münzwurf und Ballons in Clinko: alle Regeln
H Würfel, Münze und Ballons: drei schnelle Glücksspiele ohne Einsatz
S Gerade oder ungerade, Münze oder Diamant, welcher Ballon? Drei Spiele von je zehn Sekunden: die Regeln, die Gewinne und welches zu dir passt.
? Welche Wette beim Würfeln trifft öfter? | Eine genaue Zahl | *Gerade oder ungerade :: Drei von sechs Seiten gegen eine von sechs. > 1
? Die Münze fiel viermal auf dieselbe Seite. Und jetzt? | Die andere ist dran | *Immer noch halb und halb :: Eine Münze merkt sich nichts. > 2
? Wie viele Ballons darfst du pro Runde platzen lassen? | *Einen | Alle :: Ein Tipp, ein Ballon, ein Ergebnis. > 3
# Würfel: sicher oder mutig
Setz auf gerade oder ungerade, und du liegst bei der Hälfte aller Würfe richtig: 1 bis {oddMax} Münzen. Setz auf eine genaue Zahl, und du triffst einmal in sechs Würfen, bekommst dann aber 5 bis {dieMax} Münzen.
# Flip the Coin: eine von zwei Seiten
Wähle die Münzseite oder die Diamantseite und wirf. Halb und halb, jedes Mal. Richtig geraten bringt 1 bis {coinMax} Münzen.
# Balloon Pop: such dir einen aus
Mehrere Ballons schweben vor dir, und in manchen stecken Münzen, 1 bis {balloonMax}. Lass einen platzen und sieh nach. Farbe und Platz verraten nichts über den Inhalt.
# Welches passt zu dir?
| Wenn du magst ... | Spiel
| Schnell und einfach | Flip the Coin
| Dein Risiko selbst wählen | Würfel
| Eine kleine Überraschung | Balloon Pop
| Selbst entscheiden | [Quiz](@quiz) oder [Tic Tac Toe](@tictactoe)
Jede Runde kostet {play} Diamanten. Das Ergebnis wird auf unserem Server gezogen, auf dem Handy hilft also kein Trick.
# Klug spielen
g Richtig oder falsch? | Richtig | Falsch
n Nach fünf Nieten ist ein Gewinn fällig :: Jede Runde ist neu. Niemand schuldet dir etwas.
y Eine genaue Zahl kommt seltener, bringt aber mehr :: Eine Seite von sechs statt drei.
y Du kannst jederzeit aufhören :: Übrige Diamanten bleiben für morgen auf deinem Konto.
Q Welches Spiel bringt die meisten Münzen? :: Eine Runde Tic Tac Toe auf Schwer oder ein gutes Quiz. Die Glücksspiele sind für zwischendurch.
Q Sind die Ergebnisse fair? :: Sie werden auf unserem Server zufällig gezogen, für alle auf dieselbe Weise.
Q Kann ich Münzen verlieren? :: Nein. Eine Runde kostet Diamanten, niemals Münzen.

@ future clinko-future-games
T Future Games in Clinko: Geschichten, in denen du wählst
H Future Games: kurze Geschichten, und du entscheidest, wie es weitergeht
S Future Games sind Geschichten zum Antippen. Du liest, du entscheidest, es geht weiter. Münzen gibt es nicht, nur eine gute Pause für {story} Diamanten.
? Was sammelst du in Future Games? | Münzen | Diamanten | *Nichts, es ist eine Geschichte :: Das ist die eine Ecke von Clinko, die nur zum Spaß da ist. > 1
? Was kostet eine Geschichte? | *{story} Diamanten | {play} Diamanten :: Weniger als die anderen Spiele. > 1
? Kannst du falsch wählen? | Ja | *Nein, jeder Weg geht weiter :: Jede Entscheidung führt einfach woandershin. > 2
# Was das ist
Überall sonst in Clinko ist eine Runde nach Sekunden vorbei. Hier lässt du dir Zeit: eine kleine Szene, eine Frage und zwei oder mehr Wege. Eine Geschichte kostet {story} Diamanten und bringt keine Münzen. Das sagen wir offen, damit niemand darauf wartet.
# So spielst du
+ Wähle Future Games auf dem Games-Bildschirm.
+ Lies die Szene und tippe auf deine Entscheidung.
+ Sieh, was daraus wird, und entscheide wieder.
Willst du wissen, was sonst passiert wäre? Spiel noch einmal und nimm den anderen Weg.
# Wann es das richtige Spiel ist
- Du hast zwei Minuten und keine Lust auf Wettbewerb.
- Ein paar Diamanten sind übrig und alle Aufgaben erledigt.
- Du magst das "Was wäre, wenn" lieber als das "Wie viele".
! Sammelst du für die Bestenliste? Dann spiel zuerst [Tic Tac Toe](@tictactoe) oder [Quiz](@quiz) und komm danach her.
# Schon gewusst?
= Warum Geschichten in einer Prämien-App? :: Weil nicht jede Pause Punkte braucht. Manche öffnen Clinko nur dafür.
= Ist es ein Glücksspiel? :: Nein. Hier wird nichts gezogen. Die Geschichte folgt deinen Entscheidungen.
Q Bekomme ich am Ende Münzen? :: Nein. Future Games ist das einzige Spiel ohne Gewinn.
Q Kann ich eine Geschichte noch einmal lesen? :: Ja, so oft du willst.
Q Sind die Geschichten für alle geeignet? :: Clinko ist für Menschen ab 18, die Geschichten also auch.

@ leaderboard clinko-bestenliste-top-3
T Clinko-Bestenliste: so kommst du in die Top 3, die Preise
H So kommst du an die Spitze der Clinko-Bestenliste
S Sammle von Montag bis Sonntag die meisten Münzen. Weltweit gibt es für Platz eins {first} Münzen, für zwei {second}, für drei {third} und {thirdGems} Diamanten.
? Was entscheidet über deinen Platz? | Diamanten | *Münzen aus dieser Woche | Tage in der App :: Alle Münzen der Woche zählen, von Montag an. > 2
? In welcher Liste gibt es Preise? | *Global | In der deines Landes :: Die Länderliste ist zum Vergleichen da. Preise und Krone gehören den Top 3 der Welt. > 1
? Was passiert jeden Montag? | Nichts | *Alle fangen bei null an :: So hat jede Woche jeder eine neue Chance. > 3
# Die Preise für Platz eins, zwei und drei
| Platz weltweit | Preis
| 1. | {first} Münzen und die Krone
| 2. | {second} Münzen
| 3. | {third} Münzen und {thirdGems} Diamanten
Wenn die Woche vorbei ist, öffne **Claim Rewards**, schau ein Video und hol deinen Preis ab. Er kommt nicht von allein.
# Was zählt und was nicht
| Zählt | Zählt nicht
| Münzen aus Spielen | Der Willkommensbonus
| Tages- und Stundenbonus | Geschenke aus Aktionen
| Aufgaben, Umfragen, Angebote | Korrekturen durch unser Team
| Münzen für geworbene Freunde | Diamanten
# Wann die Woche beginnt und endet
Die Woche beginnt am Montag um 00:00 Uhr UTC, das ist in Deutschland 1 Uhr nachts im Winter und 2 Uhr im Sommer. Die Liste wird etwa jede halbe Stunde erneuert, neue Münzen sind also etwas später zu sehen.
% clock week | Bis zum nächsten Start
# Ein Plan für die Woche
+ **Montag:** Leg gleich los. Ein früher Vorsprung lässt die anderen arbeiten.
+ **Jeden Tag:** Tagesbonus, Tagesaufgaben und die Stundentruhe, wenn du vorbeikommst.
+ **Mit den Diamanten:** erst Rad und Rubbellos, dann gib sie für [Quiz](@quiz) und [Tic Tac Toe](@tictactoe) aus, wo du selbst entscheidest.
+ **Wenn du Zeit hast:** Eine Umfrage oder ein Angebot bringt oft mehr als eine Stunde Spielen.
+ **Sonntag:** Hol alles ab, was noch wartet. Was du nicht abholst, zählt nicht.
# Was dich von der Liste wirft
!! Mehrere Konten, Skripte, eine veränderte App oder ein VPN. Gesperrte Konten verschwinden aus der Liste, und der Nächste rückt auf.
Q Warum ist mein Punktestand anders als meine Münzen? :: Die Liste zählt, was du diese Woche gesammelt hast. Im Guthaben stecken auch ältere Münzen, und eingelöste fehlen dort schon.
Q Ich bin Erster in meinem Land. Bekomme ich etwas? :: Keinen Preis, nur das gute Gefühl. Preise und Krone gehen an die Top 3 der Welt.
Q Zwei haben gleich viele Punkte. Wer steht vorn? :: Verlass dich besser nicht darauf: Eine Runde mehr bringt dich klar nach vorn.

@ bonus clinko-tagesbonus-und-serie
T Clinko-Tagesbonus, Stundentruhe und Serie erklärt
H Tagesbonus, Stundentruhe und Serie: Münzen fürs Wiederkommen
S Hol einmal am Tag den Bonus und öffne jede Stunde eine kleine Truhe. Kommst du ohne Lücke, warten größere an Tag 7, 20, 50 und 100.
? Wie oft geht die kleine Truhe auf? | Einmal am Tag | *Jede Stunde :: Sie ist klein, aber es summiert sich. > 2
? Du lässt einen Tag aus. Was wird aus deiner Serie? | Sie macht Pause | *Sie beginnt wieder bei Tag 1 :: Nur Tage hintereinander zählen. > 3
? An welchem Tag wartet die erste Truhe der Serie? | Tag 3 | *Tag 7 | Tag 30 :: Danach an Tag 20, 50 und 100. > 3
# Der Tagesbonus
App öffnen, auf den Tagesbonus tippen, fertig. Im Moment sind es {daily} Münzen. Danach steht dort "come back tomorrow", und am nächsten Tag geht es wieder.
# Die Stundentruhe
Eine zweite kleine Truhe füllt sich jede Stunde neu. {hourly} Münzen sind nicht viel. Aber fünfmal an einem normalen Tag sind so viel wie der Tagesbonus, und jedes Mal dauert ein paar Sekunden.
# Die Serie: 7, 20, 50, 100
Jeder Tag, an dem du den Tagesbonus abholst, verlängert deine Serie um eins. An Tag 7, 20, 50 und 100 öffnet sich nach einem Video eine Truhe. Ein verpasster Tag wirft dich auf Tag 1 zurück.
= Tag 7 :: Die erste Truhe. Eine Woche ohne Lücke, und die meisten hören schon vorher auf.
= Tag 20 :: Jetzt ist es Gewohnheit. Das geht, während der Kaffee durchläuft.
= Tag 50 :: Die dritte Truhe. So weit kommen wenige.
= Tag 100 :: Die letzte. Danach beginnt der Weg von vorn.
# So vergisst du es nicht
X Mit etwas verbinden, das du sowieso tust, wie dem ersten Kaffee
X Benachrichtigungen für Clinko auf dem Handy erlauben
X Morgens abholen, nicht am Ende des Tages
X Auf Reisen: abholen, bevor der Flugmodus angeht
Q Zählen die Boni für die Bestenliste? :: Ja. Tagesbonus, Stundentruhe und die Truhen der Serie zählen alle für die Woche.
Q Kann ich einen verpassten Tag nachholen? :: Nein. Die Serie beginnt neu, und die Truhen sind wieder erreichbar.
Q Wann beginnt ein neuer Tag? :: Um Mitternacht in Indien. In Deutschland ist es dann 19:30 Uhr im Winter und 20:30 Uhr im Sommer.

@ tasks clinko-aufgaben
T Clinko-Aufgaben: täglich, wöchentlich und Hot erklärt
H Aufgaben in Clinko: Münzen für das, was du sowieso tust
S Es gibt Tages-, Wochen- und Hot-Aufgaben. Viele erledigen sich beim Spielen. Erst lesen, dann spielen, und eine Runde zählt doppelt.
? Wann schaust du am besten in die Aufgaben? | *Vor dem Spielen | Nach dem Spielen :: Dann zählen dieselben Runden auch für eine Aufgabe. > 1
? Wie oft kannst du eine Hot-Aufgabe machen? | Jeden Tag | Jede Woche | *Einmal :: Hot-Aufgaben gibt es nur einmal. > 2
? Die Aufgabe ist fertig. Sind die Münzen da? | Ja, von selbst | *Erst nach dem Abholen :: Tippe darauf, bevor der Tag oder die Woche vorbei ist. > 3
# Erst lesen, dann spielen
"Spiele drei Runden Quiz" ist keine Extraarbeit, wenn du sowieso Quiz spielen wolltest. Öffne also zuerst die Aufgaben und such dir die passenden Spiele aus. Das ist der ganze Trick.
# Drei Arten
| | Neu | Was es ist
| Täglich | Jede Nacht um 12 in Indien | Kleine Dinge für einen Tag
| Wöchentlich | Montag, 12 Uhr nachts in Indien | Mehr Runden, mehr Münzen
| Hot | Jede nur einmal | Zum Beispiel einem Kanal folgen oder Neues ausprobieren
% clock day | Neue Tagesaufgaben in
# So holst du sie ab
+ Öffne die Aufgabe. Der Knopf **? Rules** erklärt genau, was zählt.
+ Erledige sie. Der Balken zeigt, wie weit du bist.
+ Hol die Münzen ab. Manche Aufgaben verlangen vorher ein oder mehrere Videos, und die Zahl steht vorher da.
# Drei Fehler
= Morgen abholen :: Eine Tagesaufgabe verschwindet mit dem Tag, ihre Münzen auch. Hol sie am selben Tag ab.
= Die Regeln nicht lesen :: "Gewinne drei Runden" ist etwas anderes als "spiele drei Runden".
= Wochenaufgaben bis Sonntag liegen lassen :: Dann ist es ein Berg. Jeden Tag ein bisschen ist gar nichts.
Q Meine Aufgabe bewegt sich nicht. Warum? :: Es zählt nur, was du nach ihrem Beginn tust. Öffne die Liste nach einer Runde noch einmal, es dauert einen Moment.
Q Zählen Aufgaben für die Bestenliste? :: Ja, ihre Münzen zählen voll.
Q Gibt es Aufgaben, die etwas kosten? :: Nein. Nichts in Clinko verlangt eine Zahlung.

@ diamonds clinko-diamanten
T Clinko-Diamanten: mehr bekommen und gut ausgeben
H Diamanten in Clinko: woher sie kommen und wofür sie gut sind
S Diamanten sind deine Eintrittskarten für die Spiele. Du bekommst sie kostenlos vom Rad und von Rubbellosen, und die meisten Runden kosten {play}.
? Wie bekommst du Diamanten? | Kaufen | *Mit Rad und Rubbellos :: Kaufen kann man sie nicht, nicht einmal mit Münzen. > 1
? Du hast noch {play} Diamanten. Was bringt am meisten? | Noch ein Glücksspiel | *Ein Spiel, in dem du entscheidest :: Bei Quiz und Tic Tac Toe hast du das Ergebnis selbst in der Hand. > 3
? Verschwinden übrige Diamanten über Nacht? | Ja | *Nein :: Sie bleiben auf deinem Konto. > 2
# Woher Diamanten kommen
| Von | Wie viele
| Rad | 1 bis {spinMax}, kostenlos
| Rubbellos | 1 bis {scratchMax}, kostenlos
| Platz drei der Bestenliste | {thirdGems}, zusammen mit Münzen
# Was eine Runde kostet
| Spiel | Diamanten
| Quiz, Tic Tac Toe, Latent | {play}
| Würfel, Flip the Coin, Balloon Pop | {play}
| Future Games | {story}
| Rad, Rubbellos | Kostenlos
Die Zahlen können sich ändern. Es gilt, was in der App auf dem Knopf steht. Übrige Diamanten gehen nicht verloren.
# Gib sie dort aus, wo du entscheidest
Im Glücksspiel entscheidet der Zufall. Bei [Quiz](@quiz) und [Tic Tac Toe](@tictactoe) entscheidest du. Willst du Münzen, bring deine Diamanten zuerst dorthin und heb dir eine Glücksrunde als Nachtisch auf.
# Keine Diamanten mehr?
+ Dreh das Rad, dann rubble ein Los.
+ Mach inzwischen, was keine braucht: [Tagesbonus und Stundentruhe](@bonus), [Aufgaben](@tasks), eine Umfrage.
+ Komm später wieder. Niemand muss durchspielen.
!! Seiten mit "unbegrenzten Clinko-Diamanten" sind immer falsch. Diamanten liegen auf unserem Server, nicht auf dem Handy, also kann kein Generator welche dazutun. Sie wollen nur dein Konto.
Q Kann ich Diamanten in Prämien tauschen? :: Nein. Prämien wählt man mit Münzen. Diamanten starten nur Runden.
Q Kann ich einem Freund Diamanten schicken? :: Nein, jeder sammelt seine eigenen.
Q Warum gibt es keinen Knopf zum Kaufen? :: Mit Absicht. Niemand sollte für ein Spiel zahlen, das eine Prämie verspricht.

@ invite clinko-freunde-einladen
T Freunde zu Clinko einladen: so bringt dein Code {friend} Münzen
H Freunde zu Clinko einladen: wie der Code wirklich funktioniert
S Für jeden Freund, der mit deinem Code kommt, spielt und die erste Münze holt, bekommst du {friend} Münzen. Truhen gibt es bei 5, 10, 15, 25 und 50 Freunden.
? Wann kommen deine {friend} Münzen an? | Wenn der Freund installiert | *Wenn der Freund die erste Münze hat :: Die App zu installieren reicht nicht. > 1
? Bis wann kann ein Freund den Code eingeben? | Jederzeit | *Vor der ersten Münze :: Schick den Code also zusammen mit dem Link. > 2
? Kannst du dich mit einem zweiten Konto selbst einladen? | Ja | *Nein, beide können gesperrt werden :: Eine Person, ein Konto. > 4
# So funktioniert es
+ Öffne **Refer & Earn** und teile deinen Code.
+ Dein Freund installiert Clinko und gibt den Code ein.
+ Dein Freund spielt ein Spiel und holt die erste Münze ab.
+ Du bekommst {friend} Münzen.
# Warum so viele Codes nichts bringen
Der Code lässt sich nur **vor der ersten Münze** eingeben. Die meisten spielen sofort los und suchen den Code später, und dann ist es zu spät. Schreib ihn also in dieselbe Nachricht wie den Link, mit dem Satz: "Gib zuerst den Code ein."
# Die Truhen für mehr Freunde
| Freunde | Zusätzliche Münzen im Moment
| 5 | 50
| 10 | 100
| 15 | 150
| 25 | 250
| 50 | 500
Für die Truhen zählen nur Freunde, die wirklich spielen.
# Wen einladen, und wie
g Würdest du das tun? | Ja | Lieber nicht
y Freunden schicken, die kleine Spiele mögen :: Sie werden wirklich spielen, und nur das zählt.
n Den Code unter Videos von Fremden schreiben :: Das ist Spam. Es nervt und bringt fast nie jemanden.
n Selbst weitere Konten anlegen :: Wir merken das, und alle können gesperrt werden.
y Ehrlich sagen, dass es ein kleines Extra ist :: Niemand ist später enttäuscht, und dein Freund bleibt.
Q Bekommt mein Freund für den Code etwas extra? :: Im Moment nicht. Die {friend} Münzen gehen an den, der einlädt.
Q Der Freund ist dabei, aber ich sehe keine Münzen. :: Wahrscheinlich fehlt noch seine erste Münze, oder der Code kam zu spät. Frag nach, wie weit er ist.
Q Zählen diese Münzen für die Bestenliste? :: Ja, in der Woche, in der sie ankommen.

@ redeem clinko-muenzen-einloesen
T Münzen in Clinko einlösen: Schritte, Dauer und Tipps
H Von Münzen zur Prämie: so löst du in Clinko ein
S Öffne den Tab Rewards, wähle eine Karte und gib deine Daten ein. Meist dauert es {daysFrom} bis {daysTo} Werktage. Welche Prämien es gibt, hängt vom Land ab.
? Wo siehst du, was für dich offen ist? | Auf dieser Website | *Im Tab Rewards in der App :: Dort steht, was es in deinem Land gibt, und sonst nichts. > 1
? Wie lange dauert ein Antrag meistens? | Eine Minute | *{daysFrom} bis {daysTo} Werktage :: Menschen sehen sich jeden Antrag an. In manchen Fällen dauert es bis zu {daysMax}. > 3
? Wer darf dich nach einem Passwort oder Code fragen? | Unser Support | *Niemand :: Wir tun das nie. Wer fragt, gehört nicht zu uns. > 4
# Was in deinem Land offen ist
Wir öffnen die Prämien Land für Land, Indien war das erste. Der Tab Rewards zeigt immer den aktuellen Stand. Ist er bei dir noch leer, kannst du trotzdem schon spielen und sammeln: Deine Münzen bleiben.
# So löst du ein
+ Öffne den Tab **Rewards**. Die kleinste Karte hat im Moment {card} Münzen.
+ Wähle eine Karte und den Weg, der dir passt.
+ Gib deine Daten sorgfältig ein. Wir fragen jedes Mal danach und behalten sie nicht in deinem Konto.
+ Schau alles noch einmal an und schick den Antrag ab. In diesem Moment gehen die Münzen vom Guthaben ab.
# Wie lange es dauert
Jeder Antrag steht mit seinem Stand unter **History**. Meist dauert es {daysFrom} bis {daysTo} Werktage, manchmal bis zu {daysMax}, weil wir prüfen, ob alles fair war. Kann ein Antrag nicht erfüllt werden, liest du dort den Grund.
# Bevor du abschickst
X Name und Daten sind genau so geschrieben, wie sie sein müssen
X Kein VPN ist an
X Ich benutze nur ein Konto
X Niemand hat mich nach einem Passwort oder Code gefragt
Q Warum wird mein Antrag noch geprüft? :: In den ersten zwei Wochen ist das normal. Danach schreib uns im Support-Chat und nenn den Tag des Antrags.
Q Ich habe mich vertippt. Was nun? :: Schreib sofort dem Support. Solange geprüft wird, können wir oft noch helfen.
Q Wann ist mein Land dran? :: Wir nennen ein Land erst, wenn es offen ist. Schau ab und zu in den Tab Rewards.

@ rules clinko-regeln
T Clinko-Regeln: was erlaubt ist und was zur Sperre führt
H Was du in Clinko darfst, und was ein Konto sperrt
S Eine Person, ein Konto, kein VPN, keine Tricks. Wer normal spielt, merkt von diesen Regeln nichts. Hier sind sie alle, in zwei Minuten.
? Wie viele Konten darf eine Person haben? | *Eins | Zwei | So viele sie will :: Eine Person, ein Konto. > 1
? Die App geht nicht auf. Was prüfst du zuerst? | Den Akku | *Ob ein VPN an ist :: Mit VPN bleibt Clinko zu. > 2
? Jemand bietet einen "Clinko Mod" mit Gratismünzen an. Was ist das? | Ein Schnäppchen | *Eine Falle :: Die Münzen liegen auf unserem Server. Eine veränderte App kann nur dein Konto stehlen. > 3
# Erlaubt oder nicht?
g Entscheide selbst | Erlaubt | Nicht erlaubt
y So lange spielen, wie du willst :: Von uns aus gibt es keine Grenze. Pausen sind trotzdem eine gute Idee.
n Ein zweites Konto für mehr Boni anlegen :: Eine Person, ein Konto. Sonst können alle gesperrt werden.
y Bruder und Schwester, jeder mit eigenem Handy und Konto :: Zwei Personen, zwei Konten. Alles gut.
n Mit einem VPN spielen :: Die App öffnet sich damit nicht.
n Ein Programm für dich tippen lassen :: Unser Server erkennt solche Muster.
y Den Support fragen, wenn etwas unklar ist :: Immer. Dafür ist der Chat da.
# Warum kein VPN und kein Emulator
Werbekunden zahlen für echte Menschen in einem echten Land. Mit VPN, gerootetem Handy oder Emulator am Computer kann das niemand wissen, und dann zahlt niemand. Deshalb bleibt die App in diesen Fällen zu. VPN aus, Clinko neu öffnen, fertig.
# Was zur Sperre führt
- Mehrere Konten einer Person
- Veränderte Versionen der App, "Mods", Programme, die von selbst tippen
- Erfundene Antworten in Umfragen
- Sich selbst mit dem eigenen Code einladen
!! Ein gesperrtes Konto kann weder spielen noch einlösen und fällt aus der Bestenliste. Das ist es nicht wert.
# Gehen ist auch einfach
Du kannst dein Konto selbst in der App löschen. Wir schicken dir einen Code per E-Mail, damit es niemand anders für dich tut. Wird gerade ein Antrag auf eine Prämie geprüft, warte erst ab, bis er fertig ist.
Q Ich wurde gesperrt und habe nichts getan. Was nun? :: Schreib dem Support und erzähl, was passiert ist. Ein Mensch sieht es sich an.
Q Darf ich Clinko unter 18 benutzen? :: Nein, Clinko ist für Menschen ab 18.
Q Darf ich auf zwei Handys spielen? :: Mit demselben Konto ja. Auf einem neuen Handy musst du vielleicht bestätigen, dass du es bist.

@ a-start arrow-puzzle-erste-schritte
T Arrow Puzzle für Einsteiger: Regeln und erste Level
H Arrow Puzzle für Einsteiger: die Regeln in zwei Minuten
S Tippe auf einen Pfeil, und er fliegt vom Feld, wenn vor seiner Spitze nichts im Weg ist. Sind alle weg, ist das Level geschafft. Ohne Uhr, ohne Sackgasse.
? Wann kann ein Pfeil gehen? | Immer | *Wenn der Weg vor der Spitze frei ist :: Es zählt nur, was davor liegt, nicht dahinter. > 1
? Wie viel Zeit hast du? | Eine Minute | *So viel du willst :: In Arrow Puzzle gibt es keine Uhr. > 3
? Kannst du ein Feld verderben? | *Nein | Ja, mit falscher Reihenfolge :: Ein Pfeil, der geht, macht nur Platz. > 3
# Die eine Regel
Jeder Pfeil schaut in eine Richtung. Folge ihr mit den Augen von der Spitze bis zum Rand. Nichts im Weg? Tippen. Ein anderer Pfeil? Dann muss der zuerst weg.
# Probier es aus
% board 1,2 | Zwei echte Felder aus dem Spiel
# Was schiefgehen kann
Ein falscher Tipp kostet eins deiner drei Herzen, und der Pfeil kommt zurück. Das ist alles. Es gibt keine Uhr und keine Sackgasse: Jeder Pfeil, der geht, macht nur mehr Platz. Ein Feld ist also immer lösbar, egal was du vorher getippt hast.
# Drei Tipps für den ersten Abend
+ Schau zuerst auf die Ränder. Pfeile, die dort nach außen zeigen, sind fast immer frei.
+ Schau nach jedem Pfeil auf die Lücke, die er lässt. Sein Nachbar ist jetzt oft frei.
+ Du steckst fest? Nimm einen Hinweis. Du hast drei pro Level, und sie sind zum Benutzen da.
! Das Spiel wird gerade getestet und ist im Store noch nicht für alle offen. [Über das Spiel](/products/arrow-puzzle) (auf Englisch)
Q Kostet Arrow Puzzle etwas? :: Nein, es ist kostenlos.
Q Kann ich ohne Internet spielen? :: Ja. Die Level gehen offline. Nur der Shop braucht eine Verbindung.
Q Was kommt nach den ersten Leveln? :: Größere Felder: von 7 Pfeilen bis 79. Dann helfen die [Tipps für schwere Level](@a-hard).

@ a-stars arrow-puzzle-sterne-und-raenge
T Arrow Puzzle: 3 Sterne, XP und der höchste Rang
H Herzen, Sterne und Ränge in Arrow Puzzle
S Sterne sind die Herzen, die dir bleiben: ohne Fehler drei. Jedes neue Level bringt XP, und XP bringen dich von Rookie bis Mythic.
? Ein falscher Tipp. Wie viele Sterne? | Drei | *Zwei | Einer :: Drei Herzen minus eins. > 1
? Was bringt ein Level beim zweiten Mal? | Nichts | *Wieder goldene Pfeile :: Einen pro Stern, jedes Mal. XP gibt es nur einmal. > 2
? Welcher Rang ist der höchste? | Hero | Champion | *Mythic :: Er beginnt bei 12.200 XP. > 3
# So bekommst du drei Sterne
Jedes Level beginnt mit drei Herzen. Jeder falsche Tipp kostet eins, und was übrig bleibt, sind deine Sterne. Drei Sterne heißen also nicht schnell, sondern sorgfältig. Zweimal schauen, einmal tippen. Ein Hinweis kostet kein Herz.
# Was ein Level bringt
| Für | XP
| Das geschaffte Level | {xpLevel}
| Jeden Pfeil auf dem Feld | {xpArrow}
| Jeden Stern | {xpStar}
Ein Feld mit 40 Pfeilen und drei Sternen bringt 130 XP und 3 goldene Pfeile. XP gibt es einmal pro Level, goldene Pfeile jedes Mal.
# Die zehn Ränge
| Rang | Ab XP
| Rookie, Scout, Ranger | 0, 220, 700
| Ace, Master, Hero | 1.500, 2.600, 3.900
| Legend, Champion | 5.200, 7.400
| Titan, Mythic | 9.800, 12.200
# Schneller aufsteigen
= Weitergehen :: XP kommen aus neuen Leveln, und spätere Felder haben mehr Pfeile. Jedes neue Level ist also mehr wert als das letzte.
= Fehlende Sterne nachholen :: Jeder Stern, den du noch nicht hattest, bringt {xpStar} XP, auch in alten Leveln.
= Keine Eile :: Es gibt keine Uhr. Ein verlorenes Herz kostet einen Stern, langsames Schauen kostet nichts.
Q Verliere ich Sterne, wenn ich beim zweiten Mal schlechter spiele? :: Nein, dein bestes Ergebnis bleibt.
Q Was passiert ohne Herzen? :: Das Level ist verloren, und du spielst es noch einmal. Sonst wird dir nichts genommen.
Q Kann jeder Mythic werden? :: Ja. Drei Sterne in allen 100 Leveln bringen 14.072 XP, mehr als nötig.
Q Kosten Hinweise einen Stern? :: Nein. Nur falsche Tipps.

@ a-shop arrow-puzzle-goldene-pfeile
T Goldene Pfeile in Arrow Puzzle: bekommen und ausgeben
H Goldene Pfeile: wie du sie sammelst und was du damit machst
S Jeder Stern eines geschafften Levels ist ein goldener Pfeil, jedes Mal. Im Shop werden daraus Farben, Spuren, Effekte und das 3D-Feld.
? Wie viele goldene Pfeile bringt ein Level mit drei Sternen? | Einen | *Drei | Zehn :: Einen für jeden Stern. > 1
? Kann man goldene Pfeile kaufen? | Ja | *Nein, nur sammeln :: Es gibt sie nur fürs Spielen. > 1
? Wo legst du an, was du im Shop geholt hast? | *Unter Customize | Das geht von selbst :: Der Shop verkauft, Customize legt es an. > 2
# Woher sie kommen
| Für | Goldene Pfeile
| Jeden Stern eines geschafften Levels | 1
| Das letzte Level einer Welt, einmal | {landGift} extra
Du kannst jedes Level wiederholen, und es zählt jedes Mal. Kaufen kann man sie nicht, und außerhalb des Spiels sind sie nichts wert. Sie sind da, damit dein Spiel nach dir aussieht.
# Was es im Shop gibt
162 Dinge in 24 Arten: Farben und Formen für die Pfeile, Spuren, Töne, Hintergründe und mehr. Hol etwas im Shop und öffne dann **Customize**, um es anzulegen. Wechseln kannst du, so oft du willst.
# Das 3D-Feld
Für {board3d} goldene Pfeile, einmalig, gibt es das Feld in 3D. Die Pfeile liegen dann vor dir wie auf einem Tisch. Das Rätsel bleibt gleich, und du kannst jederzeit zurück zu 2D.
# Was zuerst?
- **Das 3D-Feld,** wenn du die größte Veränderung auf einmal sehen willst.
- **Eine Spur,** weil du sie bei jedem Pfeil siehst.
- **Farben,** wenn du die Pfeile schlecht auseinanderhalten kannst.
! Nichts im Shop macht ein Level leichter. Es geht nur um Aussehen und Klang, und das ist Absicht.
Q Brauche ich für den Shop Internet? :: Ja, zum Holen. Was du schon hast, geht auch offline.
Q Wie sammle ich schnell? :: Wiederhole Level, die du ohne Nachdenken mit drei Sternen schaffst.
Q Sind meine Sachen weg, wenn ich das Handy wechsle? :: Nein, wenn du angemeldet bist. Sie gehören zu deinem Konto.

@ a-lands arrow-puzzle-zehn-welten
T Die 10 Welten von Arrow Puzzle: 100 Level bis zum Schloss
H Zehn Welten, hundert Level: die Reise durch Arrow Puzzle
S Von der Tiefsee bis zum goldenen Schloss: Jede Welt hat zehn Level, eigene Bilder und am Ende ein Abzeichen. Die Felder wachsen von 7 auf 79 Pfeile.
? Wie viele Level hat jede Welt? | Fünf | *Zehn | Zwanzig :: Zehn Welten mit zehn Leveln sind hundert. > 1
? Wie öffnet sich das nächste Level? | Mit goldenen Pfeilen | *Wenn das vorige geschafft ist :: Eins nach dem anderen. Vorkaufen geht nicht. > 2
? Was wartet am Ende einer Welt? | *Ein Abzeichen und goldene Pfeile | Nichts :: Und der Weg in die nächste Welt. > 2
# Die zehn Welten
| Level | Welt
| 1 bis 10 | Tiefsee
| 11 bis 20 | Sonneninsel
| 21 bis 30 | Hohe Hügel
| 31 bis 40 | Weiter Himmel
| 41 bis 50 | Weltraum
| 51 bis 60 | Land der Süßigkeiten
| 61 bis 70 | Eisland
| 71 bis 80 | Tal der Dinosaurier
| 81 bis 90 | Zauberwald
| 91 bis 100 | Goldenes Schloss
# So kommst du voran
Schaff ein Level, und das nächste öffnet sich. Nach dem zehnten Level einer Welt bekommst du ihr Abzeichen und einmalig {landGift} goldene Pfeile. Dann beginnt die nächste Welt mit neuen Bildern: Jedes Feld ist eine Zeichnung aus Pfeilen, vom Tropfen bis zum Drachen.
# Wo es schwer wird
= Level 1 bis 10 :: 7 bis 23 Pfeile. Zum Lernen gemacht.
= Level 32, der Drachen am Himmel :: Hier sind am Anfang zum ersten Mal nur zwei Pfeile frei.
= Level 49, die Galaxie :: Von 41 Pfeilen kann nur einer zuerst gehen.
= Ab Level 71 :: 59 Pfeile und mehr. Jetzt hilft Ordnung mehr als Tempo.
# Wenn ein Level nicht klappt
+ Nimm einen Hinweis. Er zeigt einen Pfeil, der frei ist.
+ Leg das Handy eine Weile weg. Klingt albern und hilft.
+ Schau dir die Lösung an: Der [Level-Ratgeber](/products/arrow-puzzle/levels) (auf Englisch) zeigt für alle 100 Felder die Reihenfolge als Zeichnung.
Q Kann ich ein Level überspringen? :: Nein, aber jedes ist lösbar, und die Lösungen stehen auf unserer Website.
Q Kann ich in eine frühere Welt zurück? :: Ja, jederzeit, und jedes geschaffte Level bringt wieder goldene Pfeile.
Q Kommen noch mehr Welten? :: Wir beginnen mit 100 Leveln. Mehr gibt es, wenn viele das Schloss erreicht haben. Das [letzte Level](@a-levels) kannst du schon ausprobieren.

@ a-hard arrow-puzzle-schwere-level
T Schwere Level in Arrow Puzzle: ein volles Feld lösen
H Schwere Level in Arrow Puzzle: so findest du in ein volles Feld
S Auf einem schweren Feld sind am Anfang nur ein oder zwei Pfeile frei. Such sie am Rand und folge dann der Lücke, die jeder Pfeil hinterlässt.
? Fünfzig Pfeile, einer ist frei. Wo schaust du? | In der Mitte | *Am Rand :: Dort ist der Weg nach draußen am kürzesten. > 1
? Ein Pfeil ist blockiert. Wem folgst du? | Seinem Ende | *Dem Pfeil, der ihn blockiert :: Der muss zuerst weg. Stell dort dieselbe Frage. > 2
? Was ist auf einem großen Feld mehr wert? | Tempo | *Eine feste Reihenfolge :: Es gibt keine Uhr, aber nur drei Herzen. > 3
# Erst der Rand, dann das Innere
Geh mit den Augen einmal um das Feld. Ein Pfeil am Rand, der nach außen zeigt, hat den kürzesten Weg und ist meistens frei. Auf den vollsten Feldern ist am Anfang genau einer frei, also lass dir für den ersten Blick Zeit.
# Vom blockierten Pfeil rückwärts
+ Such dir einen Pfeil aus, den du loswerden willst.
+ Schau, was vor seiner Spitze liegt. Dieser Pfeil muss zuerst weg.
+ Schau, was vor diesem liegt, und so weiter.
+ Der letzte in der Kette ist frei. Tippe darauf, und die Kette löst sich von hinten auf.
# Probier es mit Level 49
Von 41 Pfeilen kann am Anfang nur einer gehen. Danach öffnet sich das Feld Stück für Stück, wie ein Knoten, der sich lockert.
% board 49 | Die Galaxie, eines der vollsten Felder
# Fünf Fehler, die Herzen kosten
= Tippen, weil er "frei aussieht" :: Folge der Linie bis ganz zum Rand. Lange Pfeile kreuzen sie oft weit weg.
= Auf dem Feld hin und her springen :: Bleib dort, wo du gerade einen entfernt hast. Da wird etwas Neues frei.
= Bei langen Pfeilen nur die Spitze ansehen :: Ihr Körper geht um Ecken und blockiert mehrere andere.
= Hinweise sparen :: Du hast drei pro Level, und am Ende sind sie weg. Benutze sie.
= Verärgert weiterspielen :: Drei Herzen sind in zehn Sekunden weg. Das Feld wartet auf dich.
Q Gibt es ein Level ohne Lösung? :: Nein. Jedes Feld ist geprüft, und ein Pfeil, der geht, macht es nur leichter.
Q Helfen die Tipps auch in anderen Pfeilspielen? :: Ja, in allen mit derselben Regel. Mehr in [sieben Tipps für Pfeil-Puzzles](@arrows).
Q Welches Level ist das schwerste? :: Das größte hat 79 Pfeile. Viele finden die mit einem einzigen freien Pfeil schwerer, etwa 49 oder 68.

@ quiz-legit quiz-app-geld-verdienen 2026-12-30
T Mit Quiz-Apps Geld verdienen: echt oder Betrug?
H Mit Quiz-Apps Geld verdienen: Welche sind echt, welche nicht?
S Es gibt beides. Eine echte ist kostenlos, lebt von Werbung und nennt ihr Minimum von Anfang an. Eine falsche will Eintritt oder verschiebt das Ziel, wenn du nah dran bist.
D Sind Quiz-Apps zum Geldverdienen seriös? Wer die Prämien bezahlt, was ein Eintritt bedeutet, sechs Zeichen und ein Test, der es an einem Tag zeigt.
? Wer bezahlt die Prämien in einer echten kostenlosen Quiz-App? | Die Spieler, die verlieren | *Firmen, die dort werben :: Darum läuft vor dem Gewinn oft ein Video. > 1
? Ein Quiz will einen kleinen Eintritt. Was ist es dann? | Ein Quiz wie jedes andere | *Ein Spiel um Einsatz :: Da kannst du verlieren, auch wenn du viel weißt. > 2
? Wann löst du am besten zum ersten Mal ein? | Wenn viel zusammengekommen ist | *Sobald die kleinste Prämie möglich ist :: Klein und früh zeigt, ob es klappt. > 4
# Woher die Prämien kommen
Eine kostenlose Quiz-App zeigt dir Videos und Banner. Firmen bezahlen dafür, und ein Teil davon geht in die Prämien. Darum sind sie klein. Verspricht eine App einen Lohn für fünf Fragen, muss dieses Geld irgendwoher kommen, und meistens kommt es von Leuten wie dir.
# Kostenloses Quiz oder Quiz mit Eintritt
| | Kostenloses Quiz | Quiz mit Eintritt
| Was du zahlst | Nichts, nie | Etwas vor jeder Runde
| Woher die Gewinne kommen | Aus der Werbung | Aus dem Einsatz derer, die verlieren
| Was du verlieren kannst | Etwas Zeit | Dein Geld
| Das Gesetz | Meist kein Problem | Vielerorts beschränkt oder verboten
!! Eine Gebühr bleibt eine Gebühr, auch wenn sie "erstattbar", "Einzahlung" oder "Bonus, den du zurückbekommst" heißt. Lass es.
# Sechs Zeichen, auf die du achtest
g Wofür spricht das? | Echt | Falsch
y Das Minimum für eine Prämie steht da, bevor du anfängst :: Wer nichts zu verbergen hat, sagt es früh.
n Das Guthaben wächst zwei Tage schnell und dann kaum noch :: Du sollst bleiben, weil du "fast da" bist.
y Eine falsche Antwort nimmt dir nichts weg :: Im kostenlosen Quiz kannst du nur sammeln, nie etwas schulden.
n Du musst fünf Leute einladen, bevor du einlösen darfst :: Dann sind deine Freunde der Preis.
y Die Firma hat einen Namen, eine Adresse, die antwortet, und eine Datenschutzerklärung :: Du weißt, wen du fragen kannst, wenn etwas schiefgeht.
n Die App kommt als Datei aus einer Chatgruppe :: Die hat niemand geprüft.
# Der Test, der es an einem Tag zeigt
+ Spiel drei Runden und schreib auf, was du dafür bekommen hast.
+ Such die kleinste Prämie und rechne aus, wie viele Tage du dafür brauchst.
+ Lös ein, sobald es geht, egal wie klein.
+ Eine Gebühr taucht auf, oder das Minimum ist gestiegen? Lösch die App und schreib es in eine Bewertung.
# Und das Quiz in unserer App?
[Clinko](@clinko) hat auch ein Quiz, also teste uns genauso. Eine Runde hat fünf Fragen mit je zwanzig Sekunden und kostet {play} Diamanten, die dir das kostenlose Glücksrad gibt. Eine falsche Antwort nimmt dir nichts weg. Alles dazu: [das Quiz in Clinko](@quiz). Für alle anderen Apps gibt es [zehn schnelle Checks](@legit).
Q Welche Quiz-App ist echt? :: Wir nennen keine Namen, weil eine App ihre Regeln über Nacht ändern kann. Geh nach den sechs Zeichen und den neuesten Bewertungen, nicht nach der Liste in einem Video.
Q Warum bekomme ich nach ein paar Tagen weniger? :: Viele Apps sind am Anfang großzügig, damit du bleibst. In einer echten steht in den Regeln noch dasselbe wie am ersten Tag.
Q Darf eine Quiz-App meine SMS lesen? :: Dafür gibt es keinen Grund. Dort kommen die Codes deiner Bank an. Sag nein, und wenn sie ohne das nicht läuft, lösch sie.
Q Kann man von Quiz-Apps leben? :: Nein. Sie sind ein Zeitvertreib mit einem kleinen Extra. Wer mehr verspricht, will etwas von dir.

@ withdraw geld-verdienen-app-sofort-auszahlung 2026-12-30
T Geld-verdienen-App mit Sofort-Auszahlung: Was stimmt daran?
H "Sofort-Auszahlung" in Apps: was wirklich dahintersteckt
S "Sofort" steht meist in der Werbung und nicht in den Regeln. Seriöse Apps schauen sich Anträge erst an, und das dauert Tage. Was zählt, sind Minimum und Dauer schwarz auf weiß.
D Apps mit sofortiger oder täglicher Auszahlung: warum seriöse ein paar Tage brauchen, welche vier Versprechen eine Falle sind und was du vorher nachschaust.
? Warum braucht eine echte App Zeit für einen Antrag? | Sie hofft, dass du ihn vergisst | *Sie prüft auf Betrug :: Ohne Prüfung würden Roboter alles abräumen. > 1
? "Sofort, zahl nur die Bearbeitungsgebühr." Was ist das? | Schneller Service | *Die Falle selbst :: Nach der Gebühr kommt die nächste. > 2
? Was schaust du vor dem Installieren nach? | Die Zahl der Downloads | *Das Minimum und die Dauer :: Beides muss irgendwo stehen. > 3
# Warum es ein paar Tage dauert
+ Du schickst einen Antrag, und der Betrag geht vom Guthaben ab.
+ Die App schaut ihn an: ein Mensch, ein Konto, kein Roboter, kein manipuliertes Handy.
+ Die Prämie wird bestellt und verschickt.
+ Du bekommst eine Nachricht.
Jeder Schritt kann einen Tag oder länger dauern, und an manchen Tagen arbeitet niemand. Auch die Werbefirmen bezahlen die App erst Wochen später. Ein bis zwei Wochen sind also normal und kein schlechtes Zeichen.
# Wann "sofort" eine Falle ist
= "Sofort, du zahlst nur die Bearbeitung" :: Die Gebühr ist das ganze Geschäft. Danach kommt nur die nächste.
= "Sofort ab Level 50" :: Das Level wächst mit dir. Kurz vor 50 werden die Schritte winzig.
= "Tägliche Auszahlung, jeden Tag ein fester Betrag" :: Werbung bringt keinen festen Betrag, also kann ihn auch niemand versprechen.
= "Sofort für VIP-Mitglieder" :: Du würdest zahlen, um zu bekommen, was dir schon gehört.
# Vier Dinge, die du vorher nachschaust
| Was | Gutes Zeichen | Vorsicht
| Minimum | Es steht da, und du kannst es erreichen | Du siehst es erst, wenn du nah dran bist
| Dauer | "Bis zu so vielen Tagen" | "Sofort", oder gar nichts
| Gebühr | Keine | Jede, auch eine kleine
| Altes Guthaben | Es bleibt, oder ein Datum ist genannt | Es verschwindet ohne ein Wort
# Damit nichts hängen bleibt
X Name und Daten sind genau richtig geschrieben
X Nur ein Konto, auf einem Handy
X Das VPN ist aus
X Der erste Antrag ist ein kleiner
X Ein Bild vom Antrag mit Datum ist gespeichert
# Wie lange es in unserer App dauert
In [Clinko](@clinko) dauert ein Antrag meist {daysFrom} bis {daysTo} Werktage, in einzelnen Fällen bis zu {daysMax}. Das ist nicht sofort, und darum sagen wir es, bevor du anfängst. Die kleinste Karte hat im Moment {card} Münzen, eine Gebühr gibt es nicht, und was offen ist, hängt von deinem Land ab. Die Schritte stehen hier: [so löst du ein](@redeem).
Q Gibt es Apps mit echter Sofort-Auszahlung? :: Manche schicken kleine Geschenkkarten in Minuten, wenn sie ein Konto schon kennen. Der erste Antrag wird fast überall geprüft. Glaub den Regeln, nicht der Werbung.
Q Mein Antrag hängt seit einer Woche. Ist das Betrug? :: Nicht unbedingt. Zähl die Werktage und vergleich sie mit der Dauer in den Regeln. Ist sie vorbei, schreib dem Support und nenn den Tag des Antrags.
Q Muss ich Steuern zahlen, um mein Guthaben zu bekommen? :: Nie an die App und nie im Voraus. Dieser Satz ist einer der ältesten Tricks überhaupt.
Q Was, wenn die App einen Code aus meinen SMS will? :: Hör auf. Niemand braucht einen Code, um dir etwas zu schicken. Mehr dazu: [seriös oder Betrug](@legit).

@ a-levels arrow-puzzle-wie-viele-level 2026-12-30
T Wie viele Level hat Arrow Puzzle? Spiel das letzte gleich hier
H Wie viele Level hat Arrow Puzzle, und welches ist das letzte?
S Unser Arrow Puzzle hat 100 Level in zehn Welten. Das letzte ist Level 100, das Schloss, mit 71 Pfeilen. Du kannst es gleich hier auf dieser Seite spielen.
? Wie viele Level gibt es? | 50 | *100 | Sie hören nie auf :: Zehn Welten mit je zehn Leveln. > 1
? Wie viele Pfeile sind am Anfang des letzten Levels frei? | Keiner | *Drei | Zwanzig :: Finde sie, und der Rest öffnet sich Schritt für Schritt. > 2
? Welches Feld hat die meisten Pfeile? | Das letzte | *Level 95, der Schild :: Das Schloss ist nicht das vollste Feld. > 3
# Hundert, und welches Spiel wir meinen
Mehrere Spiele heißen Arrow Puzzle oder so ähnlich, und manche haben viel mehr Felder. Auf dieser Seite geht es um unseres: Arrow Puzzle von AKgroupz für Android. Es hat 100 Felder, jedes ist ein Bild aus Pfeilen, und endet mit Level 100.
# Spiel das letzte Level hier
Das ist das echte Feld von Level 100, dem Schloss: 71 Pfeile, und drei davon können am Anfang gehen. Hier verlierst du keine Herzen, also probier, so lange du willst.
% board 100 | Level 100, das Schloss
# Die Rekorde unter den hundert
| Rekord | Level | Wie viele
| Wenigste Pfeile | 1, der Tropfen | 7
| Meiste Pfeile | 95, der Schild | 79
| Längster Weg bis zum leeren Feld | 97, der Turm | 33 Runden
| Nur ein freier Pfeil am Anfang | 49, 56, 57, 62, 65, 68, 75 | 7 Level
| Alle Felder zusammen | 1 bis 100 | {allArrows} Pfeile
# So kommst du zum letzten Level
+ Schaff ein Level nach dem anderen. Das nächste öffnet sich, wenn das vorige fertig ist.
+ Hängst du fest? Nimm einen Hinweis. In jedem Level gibt es drei.
+ Immer noch? Der [Level-Ratgeber](/products/arrow-puzzle/levels) (auf Englisch) hat die Lösung für alle 100 Felder als Zeichnung.
# Und nach Level 100?
Du bekommst das Abzeichen der letzten Welt und {landGift} goldene Pfeile. Danach geh zurück zu den Leveln, wo noch ein Stern fehlt: [Sterne und Ränge](@a-stars). Jedes Level, das du noch einmal schaffst, bringt auch goldene Pfeile. Neue Felder kommen, wenn viele das Schloss erreicht haben.
Q Gibt es ein Level 101? :: Noch nicht. Im Moment ist bei Level 100 Schluss.
Q Kann ich im Spiel zum letzten Level springen? :: Nein, dort öffnen sich die Level eins nach dem anderen. Auf dieser Seite kannst du es sofort spielen.
Q Ist Level 100 das schwerste? :: Für viele nicht. Felder mit nur einem freien Pfeil, etwa Level 49, fühlen sich schwerer an. Hilfe dafür: [schwere Level](@a-hard).
Q Wie lange braucht man für alle 100? :: Eine gemessene Zahl haben wir noch nicht, weil das Spiel gerade getestet wird. Die ersten Felder dauern etwa eine Minute, die großen deutlich länger.

@ promise 50-euro-am-tag-verdienen-app 2026-12-31 long
T 50 Euro am Tag verdienen per App? Rechne es selbst nach
H „50 Euro am Tag“ mit einer App: Kann das stimmen?
S Kostenlose Apps leben von Werbung, und ein Video bringt ihnen höchstens ein paar Cent. Jedes Versprechen pro Tag ist also eine Zahl von Videos.
D App verspricht 50 Euro am Tag: was ein Werbevideo wirklich bringt, wie viele Stunden das wären, woher größere Beträge kommen, und ein Rechner für jedes Versprechen.
? Eine App verspricht 50 Euro am Tag fürs Videoschauen. Was prüfst du zuerst? | Die Sterne im Store | *Wie viele Videos das wären :: Bei deutschen Preisen mehr als 3.800 am Tag. > 1
? Was bringt ein ganz angesehenes Video der App? | Ungefähr einen Euro | *Höchstens ein paar Cent, oft viel weniger :: Das hängt vor allem vom Land ab. > 3
? Woher kann ein größerer Betrag wirklich kommen? | *Aus Arbeit, die jemand braucht | Aus mehreren Apps gleichzeitig :: Keine App macht deinen Tag länger. > 4
? Die erste kleine Auszahlung war sofort da. Was beweist das? | Dass die App echt ist | *Sehr wenig :: Es ist die billigste Werbung, die es gibt, und danach kommt die Einzahlung. > 6
# Stell das Versprechen auf die Probe
Wähl den Betrag aus der Werbung und das, was Werbekunden in deinem Land zahlen. Der Rechner ist großzügig: Er tut so, als gäbe dir die App alles und behielte nichts für sich.
% promise | Kann ein Tag so lang sein? | Die Preise sind grobe Mittelwerte für ganze Videos in Spielen. Jedes Video zählt als 30 Sekunden, ohne Pause.
# So geht die Rechnung
+ Werbekunden zahlen einen Preis für tausend Videos, die bis zum Ende laufen.
+ Teil ihn durch tausend, dann hast du den Preis für ein Video.
+ Einen Teil davon braucht die App für Server, Leute und Steuern.
+ Was übrig bleibt, kann zu Münzen oder Punkten für die Spieler werden.
In Deutschland, bei etwa 13 € für tausend Videos, bringt ein Video 1,3 Cent. Für 50 € sind das 3.846 Videos zu je 30 Sekunden, also 32 Stunden. Der Tag hat 24. Und das auch nur, wenn die App nichts für sich behielte.
# Was tausend Videos bringen, Land für Land
| Land | Für 1.000 Videos | Für ein Video
| USA | 30 $ | 3 US-Cent
| Großbritannien | 22 $ | 2,2 US-Cent
| Deutschland | 14 $ | 1,4 US-Cent
| Frankreich | 10 $ | 1 US-Cent
| Mexiko | 3,40 $ | 0,34 US-Cent
| Brasilien | 3,10 $ | 0,31 US-Cent
Das sind [gemessene Mittelwerte](https://www.appadrevenue.com/guides/mobile-ad-ecpm-by-country) aus Android-Spielen von April bis Juni 2024, gerundet und in Dollar. Es zählt das Land, in dem das Handy ist. Niemand bekommt also in Deutschland amerikanische Preise. Und es ist das, was die App bekommt, nicht das, was bei dir ankommt.
# Woher ein größerer Betrag kommen kann
| Was du tust | Wer zahlt | Was du erwarten kannst
| Videos schauen, kleine Spiele spielen | Werbekunden | Die kleinsten Beträge, zu jeder Uhrzeit
| Umfragen beantworten | Firmen, die Meinungen brauchen | Mehr pro Minute, aber nur, wenn eine zu dir passt: [warum sie abbrechen](@surveys)
| Eine App oder einen Dienst ausprobieren | Der Hersteller dieser App | Einmal pro Angebot, oft mit Bedingungen
| Etwas verkaufen, einen Auftrag erledigen | Ein Kunde | Echtes Geld für echte Arbeit, und keine App nimmt sie dir ab
Je weiter unten in der Liste, desto mehr bringt es und desto mehr verlangt es. Eine Werbung, die den Betrag aus der letzten Zeile für die Mühe aus der ersten verspricht, sagt nicht die Wahrheit.
# Möglich oder unmöglich?
g Sechs Sätze aus der Werbung | Möglich | Unmöglich
y „Eine kleine Prämie nach ein paar Wochen Spielen“ :: Kleines läppert sich zusammen. So arbeiten echte Prämien-Apps.
n „Jeden Tag 50 €, garantiert“ :: Das kann niemand garantieren, weil niemand weiß, wie viel Werbung es morgen gibt.
n „Schau 10 Videos und bekomm 10 €“ :: Das wären 1.000 € für tausend Videos. Das zahlt kein Werbekunde.
y „In den USA mehr als in Deutschland, für dieselben Videos“ :: Werbekunden zahlen nach Land. Es stimmt also, auch wenn es sich unfair anfühlt.
n „Zahl heute 10 € ein, heb morgen 20 € ab“ :: Dann kommt das Geld von denen, die nach dir einzahlen, bis keiner mehr kommt.
y „Eine Umfrage kann mehr bringen als eine Stunde Videos“ :: Oft ist das so. Für zehn Minuten ehrliche Antworten zahlt eine Firma mehr.
# Wie solche Werbung dich kriegt
= Das Bild von einem riesigen Guthaben :: In einer Minute gemacht. Eine Zahl kostet nichts, solange sie keiner abheben kann.
= Ein berühmtes Gesicht empfiehlt die App :: Stimmen und Gesichter kann heute ein Computer nachmachen. Sieh auf der echten Seite dieser Person nach.
= „Nur noch 50 Plätze“ :: Eine App hat keine Plätze. Die Eile soll dich vom Rechnen abhalten.
= „Meine ersten 5 € waren sofort da“ :: Kann sogar stimmen. Es soll Vertrauen schaffen, bevor die Einzahlung verlangt wird.
# Was du stattdessen erwarten kannst
Eine ehrliche App nennt keinen Betrag pro Tag, weil sie ihn nicht kennen kann. Er hängt an deinem Land, an der Werbung dieses Tages und an deiner Zeit. Was sie nennen kann: das Minimum für eine Prämie, wie lange eine Anfrage dauert und was es in deinem Land gibt.
Nimm es als kleines Extra für Minuten, die sonst leer wären, und leg vorher fest, wie viele das sein sollen. In [Clinko](@clinko), unserer eigenen App, findest du auch kein Versprechen pro Tag. Was dort steht, ist, [wie das Einlösen geht](@redeem).
# Bevor du einer Zahl glaubst
X In der Werbung steht ein Betrag pro Tag? Dann rechne ich zuerst nach
X Ich weiß, wer dafür zahlt
X Niemand will vorher Geld von mir
X Das Minimum für eine Prämie steht da
X Ich habe die neuesten Bewertungen gelesen und nicht nur die besten
X Die App würde mir auch gefallen, wenn sie mir heute nichts brächte
Die lange Fassung für jede App: [echt oder Fake?](@legit)
Q Welche App bringt wirklich 50 Euro am Tag? :: Keine, die dir nur Videos oder kleine Spiele zeigt. So ein Betrag braucht Arbeit, für die jemand zahlt: verkaufen, gestalten, liefern, unterrichten.
Q Wie viel bekommt eine App für ein Werbevideo? :: Von etwa einem Viertel Cent in vielen Ländern bis zu rund 3 US-Cent in den USA, wenn das Video ganz läuft. Beim Spieler kommt ein Teil davon an.
Q Geht es mit mehreren Handys? :: Nein. Ein Handy kann in 24 Stunden nicht mehr als 2.880 Videos zu 30 Sekunden zeigen, und fast jede App sperrt Leute mit mehreren Konten.
Q Ist eine App mit Tagesbonus dann ein Fake? :: Nein. Ein Tagesbonus von ein paar Punkten ist normal. Ein fester Geldbetrag für alle, jeden einzelnen Tag, ist es nicht.
Q Sind Apps mit „20 Euro am Tag“ anders? :: Es ist dieselbe Rechnung mit weniger Videos. Bei deutschen Preisen wären es immer noch fast 13 Stunden Zuschauen.
Q Ich habe schon etwas eingezahlt. Was jetzt? :: Zahl nichts mehr, egal was sie schreiben. Ruf zuerst deine Bank an und melde es dann. Die Schritte stehen in [echt oder Fake](@legit).

@ no-invites geld-verdienen-app-ohne-freunde-einladen 2026-12-31 long
T Geld-verdienen-Apps ohne Freunde einladen: Was allein geht
H Prämien-Apps ohne Freunde einladen: Was allein geht
S In einer echten Prämien-App musst du niemanden einladen. Freunde können ein Extra bringen. Werden sie zur Bedingung für deine eigene Prämie, dann lass die App.
D Welche Apps zahlen aus, ohne dass du Freunde einlädst? Bonus oder Bedingung, fünf Wege für dich allein und warum „bring erst fünf Freunde“ nie für alle klappt.
? Eine App gibt dir Punkte für jeden Freund. Was ist das? | *Ein Bonus, völlig in Ordnung | Betrug :: Du verlierst nichts, wenn du es lässt. > 2
? „Lade fünf Freunde ein, um dein Guthaben freizuschalten.“ Was ist das? | Ein kleiner Gefallen | *Eine Bedingung, von der niemand etwas gesagt hat :: Echte Apps nennen ihre Bedingungen am ersten Tag. > 2
? Jeder muss fünf neue Leute mitbringen. Wie lange geht das gut? | Für immer | *Nur ein paar Runden :: In Runde 15 bräuchte es mehr Leute, als auf der Erde leben. > 3
? Wann merkst du, ob eine App Einladungen verlangt? | Nach ein paar Wochen | *Bevor du anfängst :: Die Seite zum Einlösen zeigt es, und die Bewertungen auch. > 5
# Warum jede App deine Freunde will
Eine App muss gefunden werden. Werbung dafür kostet Geld, und niemand weiß, ob die Leute bleiben. Ein Freund, der deinetwegen kommt, bleibt oft länger und kostet die App nur einen kleinen Bonus. Das ist ein ganz normaler Handel. Läden, Banken und Mobilfunkfirmen machen es genauso.
Eine Seite „Freunde einladen“ sagt also nichts Schlechtes über eine App. Entscheidend ist, was mit denen passiert, die sie nie öffnen.
# Extra oder Bedingung: Das ist der ganze Unterschied
| | Ein Extra | Eine Bedingung
| Was dort steht | „Ein Bonus für jeden Freund“ | „Lade 5 Freunde ein, um dein Guthaben freizuschalten“
| Wann du es erfährst | Am ersten Tag | Wenn du einlösen willst
| Ohne Freunde verlierst du | Nichts | Alles, was du gesammelt hast
| Was du tun solltest | Nutzen oder lassen | Die App verlassen
!! Die häufigste Form: Das Guthaben ist da, der Knopf ist grün, und erst dann sagt ein Fenster, dass noch ein Freund fehlt. Ist er gekommen, fehlt der nächste.
# Und wenn alle einladen müssten?
Lass jeden ein paar neue Leute mitbringen und zähl die Runden. Dann siehst du, warum so eine Regel nie für alle klappen kann.
% chain | Wie weit reicht das? | Gerechnet mit rund 8,2 Milliarden Menschen. In echt ist viel früher Schluss, weil Freunde dieselben Freunde kennen.
Bei fünf pro Kopf stehen rund 80 Prozent aller Leute in der letzten Runde und warten auf andere, die nie kommen. Das ist kein Pech, das steckt in der Regel.
# Fünf Wege, die allein gehen
| Weg | Was du tust | Gut zu wissen
| Spiele mit Videos | Kleine Runden spielen und Punkte sammeln | Immer da, kleine Beträge: [was ein Video bringt](@promise)
| Tagesbonus und Aufgaben | App öffnen und tun, was heute dran ist | Am wenigsten Mühe, und es zählen Tage, nicht Freunde
| Umfragen | Deine Meinung sagen | Mehr pro Minute, aber nicht jede passt: [warum](@surveys)
| Quiz | Etwas wissen und schnell sein | Nur die ohne Eintritt: [woran du sie erkennst](@quiz-legit)
| Cashback | Kaufen, was du sowieso kaufen würdest | Nur für Dinge, die du wirklich brauchst
Zwei davon nebeneinander reichen. Mit fünf Apps erreichst du in keiner das Minimum.
# So findest du es vorher heraus
+ Such in den Bewertungen im Store nach „einladen“ und „Freunde“.
+ Lies die neuesten zuerst. So eine Regel kommt oft später dazu.
+ Geh nach dem Installieren auf die Seite zum Einlösen, bevor du spielst. Dort sollte eine Punktzahl stehen und sonst nichts.
+ Such in den Regeln nach „aktive Freunde“, „Team“ und „freischalten“.
+ Lös die kleinste Prämie ein, sobald es geht. Danach weißt du es sicher.
# Extra oder Falle?
g Sechs Sätze, die dir begegnen können | Extra | Falle
y „Ein Bonus für jeden Freund, der spielt“ :: Mit Freunden bekommst du mehr, aber du brauchst sie nicht.
n „Dein Guthaben ist bereit. Lade 3 Freunde ein, um es freizugeben“ :: Es ist schon dein Guthaben. Das muss niemand freigeben.
y „Teil deinen Code, wenn du magst“ :: Wenn nicht, passiert gar nichts.
n „Mit VIP brauchst du keine Freunde“ :: Dann würdest du bezahlen, um zu bekommen, was du schon gesammelt hast.
n „Nur noch ein Freund fehlt“, seit Tagen :: Diese Zahl soll nah bleiben und nie null werden.
y „Eingeladene Freunde müssen echte Spieler sein“ :: Gut so. Das hält Leute draußen, die sich selbst einladen.
# Wenn du doch jemanden einladen willst
- Nur Leute, die kleine Spiele mögen. Die anderen installieren sie einmal dir zuliebe und öffnen sie nie wieder.
- Sag ehrlich, was es ist: ein kleines Extra, bezahlt durch Werbung.
- Nicht unter fremden Videos und nicht in Gruppen, in denen es um etwas anderes geht.
- Nie ein zweites Konto von dir selbst. Apps merken das und können alle sperren.
- Keine Kinder. Die meisten dieser Apps sind nur für Erwachsene.
# Und in unserer eigenen App?
In [Clinko](@clinko) muss niemand jemanden einladen. Das Glücksrad, die Spiele, das Quiz, die Aufgaben, der Tagesbonus und die Rangliste gehen allein, und zum [Einlösen](@redeem) brauchst du Münzen, keine Freunde. Lädst du doch jemanden ein, der wirklich spielt, bekommst du {friend} Münzen: [so funktioniert der Code](@invite).
Q Welche App zahlt aus, ohne dass man jemanden einlädt? :: Jede echte Prämien-App. Sieh auf die Seite zum Einlösen: Steht dort nur eine Punktzahl, schaffst du es allein.
Q Warum will meine App plötzlich Einladungen? :: Entweder war die Regel von Anfang an versteckt, oder sie ist neu. Beides ist ein Grund, einzulösen, was geht, und den Rest zu lassen.
Q Ist „Freunde werben“ ein Schneeballsystem? :: Ein Bonus für eine Empfehlung nicht. Es wird eins, wenn Leute für den Einstieg zahlen und ihr Geld an die über ihnen geht. Das ist in Deutschland und vielen anderen Ländern verboten.
Q Kann ich mich mit einem zweiten Handy selbst einladen? :: Nein. Handys, Netze und Konten lassen sich vergleichen, und fast alle Regeln verbieten es.
Q Muss ich der App meine Kontakte geben? :: Nein. Ein Code oder ein Link, den du selbst verschickst, reicht. Sag nein, wenn sie dein Adressbuch will.

@ surveys umfrage-apps-warum-rausgeworfen 2026-12-31 long
T Umfrage-Apps: Warum du rausfliegst und was wirklich hilft
H Mitten in der Umfrage rausgeworfen: warum das passiert und was hilft
S Eine Umfrage sucht bestimmte Leute und braucht nur eine begrenzte Zahl. Passt du nicht oder kommst zu spät, endet sie. Das nervt, ist aber selten ein Trick.
D Warum Umfrage-Apps dich nach ein paar Fragen rauswerfen, was „Quote voll“ und „screened out“ heißt, wie du öfter durchkommst und woran du echte erkennst.
? Eine Umfrage schickt dich nach drei Fragen weg. Was ist der übliche Grund? | Deine Antworten waren falsch | *Es wurde jemand anderes gesucht :: Falsche Meinungen gibt es nicht, nur Aufträge für bestimmte Gruppen. > 2
? Was heißt „Quote voll“? | *Genug Leute wie du haben schon geantwortet | Der Speicher deines Handys ist voll :: Du hättest gepasst, warst aber zu spät. > 3
? Hilft es, dich als jemand anderes auszugeben? | Ja, dann passen mehr Umfragen | *Nein, das fällt auf :: Dieselbe Frage kommt noch einmal, und die Antworten passen nicht zusammen. > 5
? Welche Frage hat in einer Umfrage nichts verloren? | Dein Alter | Dein ungefähres Einkommen | *Die Nummer deiner Bankkarte :: Für eine Meinung braucht die niemand. > 6
# Wer für deine Meinung zahlt
+ Eine Firma will etwas wissen, zum Beispiel, welche von zwei Flaschen die Leute aus dem Regal nehmen würden.
+ Sie bestellt Antworten: 500 Leute zwischen 25 und 45, die Auto fahren.
+ Ein Marktforscher sucht diese Leute und gibt die Umfrage an Apps weiter.
+ Du antwortest. Der Marktforscher prüft, ob die Antworten vollständig sind und zusammenpassen.
+ Die App bekommt Geld für jeden guten Satz Antworten, und ein Teil davon kommt bei dir an.
Niemand bezahlt also deine Zeit. Bezahlt werden vollständige Antworten von der richtigen Person. Dieser eine Satz erklärt fast alles, was an Umfragen nervt.
# Sei einer von hundert
% sieve | 100 Leute, eine Umfrage, 8 Plätze | 
# Was die Meldungen bedeuten
| Meldung | Was sie heißt | Was du tun kannst
| „Du passt nicht ins Profil“, „screened out“ | Es wird jemand anderes gesucht | Nichts. Nimm die nächste
| „Quote voll“, „quota full“ | Genug Leute wie du haben geantwortet | Fang beim nächsten Mal früher an
| „Qualitätsprüfung nicht bestanden“ | Zu schnell, oder Antworten, die nicht zusammenpassen | In Ruhe lesen und ehrlich antworten
| „Nicht mehr verfügbar“ | Die Umfrage ist geschlossen | Nimm die nächste
| Eine weiße Seite | Verbindung, VPN oder Werbeblocker | Beides ausschalten und noch einmal versuchen
Manche Apps geben ein paar Punkte, wenn du rausfliegst, die meisten nichts. Es steht in ihren Regeln. Google sagt es bei der eigenen Umfrage-App offen: Für Fragen, die nur klären, ob du passt, [gibt es unter Umständen kein Geld](https://support.google.com/opinionrewards/answer/7378183?hl=de).
# Woran schlampige Antworten auffallen
= Du bist zu schnell :: Die Zeit für jede Seite wird gemessen. Wer nichts liest, ist nach einem Viertel davon fertig.
= Du kreuzt immer dieselbe Spalte an :: Zwanzigmal hintereinander „stimme zu“ sieht nach einem Daumen aus und nicht nach einer Meinung.
= „Bitte wähle hier Blau“ :: Diese Frage prüft nur, ob du liest. Blau ist die einzige richtige Antwort.
= Dein Alter ändert sich :: Dasselbe wird zweimal gefragt, weit auseinander und mit anderen Worten.
# Was wirklich hilft
X Mein Profil ist vollständig, stimmt und ist überall gleich
X Ich fange bald an, nachdem die Umfrage aufgetaucht ist
X Ich habe zehn ruhige Minuten und eine stabile Verbindung
X VPN und Werbeblocker sind aus
X Ich lese jede Frage, auch die langweiligen
X Zu lang für zu wenig? Dann lasse ich sie am Anfang und nicht in der Mitte
!! Gib dich nicht als jemand anderes aus, um reinzukommen. Später passen die Antworten nicht zusammen, und dann ist die Umfrage weg und manchmal auch das Konto.
# Normale Frage oder Warnzeichen?
g Würdest du das beantworten? | Normal | Stopp
y Wie alt bist du, und in welcher Region wohnst du? :: So finden sie heraus, ob du passt.
y Wie viel verdient dein Haushalt ungefähr? :: Üblich, in Stufen. „Möchte ich nicht sagen“ ist eine vollständige Antwort.
n Welche Nummer hat deine Bankkarte? :: Nie. Für eine Meinung braucht die niemand.
n Zahl eine kleine Gebühr für bessere Umfragen :: Du bekommst Geld für Antworten, du zahlst nicht für Fragen.
n Gib den Code ein, der gerade per SMS gekommen ist :: Dieser Code öffnet eines deiner Konten. Er geht sonst niemanden etwas an.
y Hast du ein Auto, einen Hund oder eine Spülmaschine? :: Klingt komisch, dient aber nur dazu, Gruppen zu bilden.
# Was du dafür hergibst
Eine Umfrage kostet kein Geld, aber etwas kostet sie: Du erzählst Fremden von dir. Marktforscher sehen sich meistens Gruppen an und keine einzelnen Leute, aber keine App kann sehen, was mit jeder Antwort passiert. Leg also selbst fest, wo deine Grenze ist.
- **Kannst du sagen:** Alter, Region, Gewohnheiten, was du magst und was nicht.
- **Deine Entscheidung:** Einkommen, Gesundheit, Politik, Religion.
- **Nie:** Passwörter, PINs, Codes, Kartennummern, Fotos von deinem Ausweis.
# Umfragen in unserer eigenen App
In [Clinko](@clinko) kommen die Umfragen von Partnerfirmen. Schickt dich eine davon weg, sehen wir den Grund nicht, und wir wissen vorher auch nicht, wie viele an einem Tag zu dir passen. Die Münzen kommen dazu, wenn der Partner uns eine fertige Umfrage meldet. Erfundene Antworten verstoßen gegen die [Regeln](@rules). Und wenn du Umfragen nicht magst, lass sie weg: Die Spiele gehen auch ohne.
Q Warum fliege ich aus jeder Umfrage raus? :: Meistens, weil deine Gruppe heute nicht gesucht wird. Füll dein Profil ganz aus, komm zu einer anderen Uhrzeit und sieh dir auch eine App von einer anderen Firma an.
Q Bekomme ich etwas für eine Umfrage, die mich rausgeworfen hat? :: In manchen Apps ein paar Punkte, in den meisten nichts. Es steht in den Regeln. Passiert es nach 15 Minuten, schreib dem Support der Umfragefirma mit einem Screenshot.
Q Sind Umfrage-Apps echt oder Fake? :: Es gibt beides. Eine echte ist kostenlos, nennt ihr Minimum und will nie eine Karte. Die [zehn Checks](@legit) gelten auch hier.
Q Wann kommen die Punkte? :: Oft nach Minuten, manchmal nach Tagen. Der Marktforscher darf die Antworten erst ansehen und schlampige auch später noch ablehnen.
Q Warum bekomme ich so wenige Umfragen? :: Das hängt an deinem Land, deinem Alter und daran, was gerade bestellt wird. Wo wenige Firmen fragen, gibt es einfach weniger.
Q Kann ich dieselbe Umfrage zweimal beantworten? :: Nein, auch nicht über eine andere App. Das fällt auf, und meistens zählt dann keine von beiden.

@ kinds geld-verdienen-mit-videos-schauen-echt-oder-fake 2027-01-02 long
T Geld verdienen mit Videos schauen oder Tippen: echt oder Fake?
H Videos schauen, auf Münzen tippen oder erst bezahlen: Welche Apps sind echt?
S Frag, wer bezahlt. Für Videos, Umfragen und Quizspiele zahlt jemand, also sind kleine Prämien möglich. Fürs Tippen zahlt niemand. Und eine App, die zuerst dein Geld will, ist keine Prämien-App.
D Videos schauen, Münzen antippen, Captchas abtippen oder einen Plan kaufen: sieben Arten von Verdienst-Apps im Vergleich, wer bezahlt und woran du Fakes erkennst.
? Eine Tipp-App zeigt dir 2.000.000 Münzen. Was sind sie wert? | Etwa zwei Euro | *Ohne Kurs weiß das niemand :: Eine Zahl ohne Umrechnung ist nur ein Bild. > 3
? Wer zahlt, wenn du in einer App ein Video ansiehst? | *Der Werbekunde | Die anderen Spieler :: Einen kleinen Betrag für jedes Video, das bis zum Ende läuft. > 1
? Du musst einen Plan kaufen, bevor du verdienen kannst. Was ist das? | Eine Geldanlage | *Ein Grund zu gehen :: Dann kommt das Geld von Leuten wie dir und nicht von Werbekunden. > 5
? Was zeigt am schnellsten, ob eine App echt ist? | Die Zahl ihrer Sterne | *Die kleinste Prämie einlösen :: Was einmal angekommen ist, zählt mehr als jede Bewertung. > 7
# Wer bezahlt? Eine Frage ordnet alles
Keine App kann mehr verschenken, als sie einnimmt. Die erste Frage heißt deshalb nicht „Wie viel?“, sondern „Von wem?“. Findest du jemanden, dem dein Tun etwas bringt, sind kleine Prämien möglich. Findest du niemanden, ist das Guthaben eine Zeichnung.
# Sieben Arten auf einen Blick
| Art | Wer bezahlt | Ist das echt? | Vorsicht, wenn
| Videos schauen | Werbekunden | Ja, kleine Beträge | eine Summe pro Tag versprochen wird
| Spielen (kurze Spiele) | Werbekunden | Ja, kleine Beträge | eine Einzahlung verlangt wird
| Quiz | Werbekunden | Ja, wenn es kostenlos ist | es ein Startgeld gibt
| Umfragen | Firmen, die Meinungen suchen | Ja, wenn du passt | jemand deine Kartennummer will
| Tippen (Münzen antippen) | Fürs Tippen niemand, nur für die Werbung dazwischen | Meist nur Punkte | die Zahlen riesig sind und nirgends ein Kurs steht
| Abtippen (Captchas, Texte) | Kaum jemand | Meist eine Falle | Anmeldung oder „Fehler“ Geld kosten
| Erst bezahlen (Pläne, VIP-Stufen) | Du, und alle, die nach dir kommen | Nein | immer
Mehr zu zweien davon: [warum Umfragen dich hinauswerfen](@surveys) und [Quiz-Apps, echt oder Fake](@quiz-legit).
# Eine Million auf dem Bildschirm: Was ist sie wert?
Tipp-Apps zählen gern in Millionen, weil das nach viel aussieht. Schieb an beiden Reglern und sieh, wie wenig die Zahl allein sagt.
% taps | Münzen sind kein Geld | Fünfmal tippen pro Sekunde, eine Münze für jedes Mal. Das hält kaum jemand lange durch.
Such vor dem Start einen Satz in der App: „So viele Münzen sind diese Prämie.“ Fehlt er, oder ändert er sich, während du sammelst, tippst du umsonst.
# Was bei Video-Apps normal ist
- Du siehst ein Video bis zum Ende und bekommst ein paar Münzen oder Punkte.
- An manchen Tagen gibt es weniger Videos, denn das entscheiden die Werbekunden und nicht die App.
- Dieselbe App bringt in einem Land mehr als in einem anderen.
- Es gibt ein Minimum zum Einlösen, und es steht vom ersten Tag an da.
Was ein Video höchstens bringen kann und warum 50 € am Tag unmöglich sind, ist hier ausgerechnet: [jedes Versprechen prüfen](@promise).
# Warum „erst zahlen, dann verdienen“ nicht gehen kann
Ein Plan kostet 10 und verspricht jeden Tag 2. Nach fünf Tagen hast du dein Geld zurück, danach ist alles geschenkt. Wer schenkt es? Es gibt keinen Werbekunden und keinen Käufer, nur die Nächsten, die einen Plan kaufen. Kommen weniger nach, ist die App weg, meist von einem Tag auf den anderen.
!! Die ersten Auszahlungen kommen oft wirklich an. Sie sollen dich dazu bringen, den größeren Plan zu kaufen und Freunde zu holen. Dass eine App einmal gezahlt hat, beweist hier nichts.
# Echt oder Fake?
g Sechs Sätze aus der Werbung | Kann stimmen | Finger weg
y „Videos ansehen und Punkte für Gutscheine sammeln“ :: Das bezahlen Werbekunden. Die Beträge sind klein, aber der Handel ist ehrlich.
n „Jedes Tippen ist echtes Geld“ :: Fürs Tippen zahlt niemand. Es sind höchstens Punkte, und nur der Kurs sagt, was sie wert sind.
n „Stufe 2 kostet 20 und bringt jeden Tag 5“ :: Das ist ein Plan, egal wie er heißt. Die Einnahme ist dein eigenes Geld.
y „Umfragen bringen mehr als Videos“ :: Pro Minute ist das oft so. Aber nicht jede Umfrage passt zu dir.
n „100 Captchas abtippen, Anmeldung 5“ :: Wer wirklich Arbeit hat, verlangt kein Startgeld.
n „Dein Guthaben ist frei, sobald du die Steuer gezahlt hast“ :: Wer dir etwas schuldet, will nicht zuerst Geld. Er würde es einfach abziehen.
# Zwei Minuten vor dem Installieren
+ Schreib in einem Satz auf, wer bezahlt. Geht das nicht, lass es.
+ Such den Kurs und das Minimum: wie viele Punkte für welche Prämie?
+ Such in den neuesten Bewertungen nach „Auszahlung“, „Gebühr“ und „Stufe“.
+ Sieh dir den Entwickler an: Gibt es eine Website, eine Adresse, andere Apps?
+ Sammle nur bis zur kleinsten Prämie und lös sie ein. Danach weißt du es.
Alle zehn Prüfungen mit einem Test zum Durchklicken: [seriös oder Betrug?](@legit)
# Und unsere eigene App?
[Clinko](@clinko) gehört zu den Spiele-Apps: neun schnelle Spiele, ein tägliches Quiz, Aufgaben und Umfragen von Partnern. Bezahlt wird das von Werbekunden und Umfragefirmen, zu kaufen gibt es nichts, und der Kurs steht in der App, bevor du spielst. So läuft es ab: [einlösen](@redeem).
Q Kann man mit Videos schauen wirklich Geld verdienen? :: Im Kleinen, ja. Eine echte App zeigt normale Werbung, gibt kleine Beträge und nennt ihr Minimum. Eine falsche verspricht eine feste Summe pro Tag oder will vor dem Einlösen eine Gebühr.
Q Sind Tipp-Apps echt oder Fake? :: Das Tippen ist echt, der Wert meistens nicht. Fürs Tippen zahlt niemand, also sind die Münzen nur etwas wert, wenn die App einen Kurs nennt und dabei bleibt. Lös früh ein oder fang gar nicht an.
Q Sind Apps seriös, bei denen man erst einen Plan kauft? :: Nein. Musst du vor dem Verdienen zahlen, ist deine Zahlung die Einnahme. Für die Ersten kann das gut gehen, für alle anderen endet es schlecht.
Q Gibt es echte Jobs fürs Abtippen von Captchas? :: Ein paar, und sie bringen sehr wenig. Sobald Anmeldung, Schulung oder „Fehler“ Geld kosten, ist es eine Falle.
Q Welche Art bringt am meisten pro Minute? :: Meistens Umfragen, wenn eine zu dir passt. Videos und kurze Spiele bringen weniger, sind aber immer da.
Q Sind solche Apps sicher für mein Handy? :: Kostenlose aus einem offiziellen Store sind meistens harmlos. Installiere nie eine Datei aus einem Chat und gib keiner App deine SMS, deinen Bildschirm oder deine Codes.
`;

export const GENERAL_DE = `
@ play mit-spielen-geld-verdienen 2027-01-02
T Mit Spielen Geld verdienen: So funktionieren die Apps (2027)
H Mit Spielen Geld verdienen: was wirklich dahintersteckt
S Kostenlose Prämienspiele zeigen Werbung und geben einen Teil davon als Münzen oder Punkte an die Spieler weiter. Ein kleines Extra, kein Gehalt.
D Geld verdienen mit Spielen, ohne Einzahlung: wie kostenlose Spiele-Apps Prämien geben können, was realistisch ist und woran du eine seriöse App erkennst.
? Wer bezahlt die Gewinne eines kostenlosen Spiels? | Die anderen Spieler | *Die Werbekunden :: Sie zahlen jedes Mal einen kleinen Betrag, wenn jemand eine Werbung sieht. > 1
? Ein Spiel will eine Einzahlung, bevor du gewinnen kannst. Was tust du? | Wenig einzahlen | *Schließen :: Das ist keine Prämien-App mehr, sondern Spielen mit eigenem Geld. > 2
? Kann dir jemand sagen, wie viel du am Tag bekommst? | Ja | *Nein :: Das hängt vom Land, von der Werbung und von der Zeit ab. > 4
# Wie ein kostenloses Spiel Gewinne geben kann
Ein Werbekunde zahlt der App jedes Mal einen kleinen Betrag, wenn jemand eine Werbung sieht. Die App behält einen Teil und macht aus einem anderen Münzen für dich. Deshalb sind die Gewinne klein, und deshalb läuft davor fast immer ein Video.
# Kostenlos spielen oder um Geld spielen
| | Kostenlose Prämien-App | Spiel um echtes Geld
| Was es kostet | Nichts | Eintritt, Einzahlung oder Einsatz
| Was du verlieren kannst | Zeit | Dein Geld
| Wer die Gewinne bezahlt | Die Werbekunden | Die anderen Spieler
Will ein Spiel Geld, bevor du gewinnen kannst, schließ es.
# Welche Arten von Spielen es gibt
- **Glück:** Räder, Rubbellose, Würfel. Runden von wenigen Sekunden. [So sieht es innen aus](@spin).
- **Können:** Fragen, Tic Tac Toe, Rätsel. Hier zählt, was du weißt.
- **Bestenlisten ohne Eintritt:** Die Fleißigsten der Woche bekommen etwas extra.
[Clinko](@clinko) ist unsere App, lies es also mit diesem Wissen: Sie ist kostenlos, hat neun schnelle Spiele und jede Woche eine Bestenliste. Prämien öffnen Land für Land, Indien zuerst.
# Wahr oder falsch?
g Entscheide, bevor du die Antwort liest | Wahr | Falsch
y Die Prämien hängen von deinem Land ab :: Werbekunden zahlen überall anders, und nicht jede Karte gibt es überall.
n Mit genug Zeit ersetzt es einen Job :: Nein. Es ist ein Extra für zwischendurch. Wer mehr verspricht, will etwas von dir.
n Eine seriöse App braucht die PIN deiner Karte :: Nie. Um dir etwas zu geben, braucht niemand eine PIN.
y Mit VPN öffnen sich viele dieser Apps nicht :: Werbekunden zahlen für echte Menschen in einem echten Land.
# So nutzt du deine Zeit besser
+ Komm jeden Tag: Serien und Tagesbonus machen die wenigste Mühe.
+ Schau zuerst in die Aufgaben, denn Spielen zählt oft auch dafür.
+ Spiel dort, wo du entscheidest und nicht das Glück: Fragen, Tic Tac Toe.
+ Lös früh etwas Kleines ein. Dann weißt du, ob die App Wort hält.
# Welches Spiel ist seriös? Fünf Proben
+ **Der Store.** Es kommt aus Google Play oder dem App Store und nicht aus einer Datei oder einer Gruppe.
+ **Das Geld.** Es verlangt nichts: keine Einzahlung, keine Anmeldegebühr, keine „Steuer“ vor der Auszahlung.
+ **Der Kurs.** Schon vor dem Spielen steht da, wie viele Münzen welche Prämie sind.
+ **Das Minimum.** Es steigt nicht, wenn du näher kommst. Die neuesten Bewertungen erzählen davon.
+ **Die echte Probe.** Lös die kleinste Prämie ein. Kommt sie an, hält das Spiel Wort.
Scheitert es an einer einzigen, such ein anderes. Welche Arten von Apps fast immer halten, was sie sagen, und welche fast nie: [Videos, Tippen, erst bezahlen](@kinds).
# Bevor du installierst
X Ich kenne das Minimum zum Einlösen
X Ich weiß, wie lange es dauert und was es in meinem Land gibt
X Ich habe die neuesten Bewertungen gelesen, nicht die besten
X Ich weiß, wer hinter der App steht
Die ganze Liste steht hier: [seriös oder Betrug?](@legit)
Q Kann man mit Spielen wirklich Geld verdienen? :: Ja, aber im Kleinen. Kostenlose Spiele geben einen Teil ihrer Werbeeinnahmen weiter, als Münzen oder Punkte. Wer ein Gehalt verspricht, sagt nicht die Wahrheit.
Q Mit welchen Spielen kann ich etwas verdienen? :: Mit Glücksrädern, Rubbellosen, Quizspielen, kurzen Rätseln und Spielen mit Aufgaben. Wichtiger als die Art ist die App: kostenlos, aus einem offiziellen Store und mit klaren Regeln.
Q Gibt es Spiele zum Geldverdienen ohne Einzahlung? :: Ja, kostenlose Prämien-Apps wollen keine Einzahlung. Manche tauschen Punkte ab einem Minimum gegen Gutscheine oder andere Prämien. Schau vorher nach, gegen welche. Verlangt ein Spiel vor der Auszahlung eine Einzahlung, lass es.
Q Welches Spiel gibt Prämien ohne Einsatz? :: Jede seriöse Prämien-App: Sie sind kostenlos und leben von Werbung. Will eine eine Einzahlung, gehört sie nicht dazu.
Q Wie viel kann man mit Spielen verdienen? :: Wenig, und es hängt von Land, Werbung und Zeit ab. Misstraue jedem, der einen Betrag pro Tag nennt.
Q Gibt es Spiele, die sofort auszahlen? :: Münzen kommen sofort. Das Einlösen dauert fast überall länger, weil vorher geprüft wird, ob alles fair war. Was an der [Sofort-Auszahlung](@withdraw) stimmt.

@ no-investment apps-geld-verdienen-ohne-einsatz
T Apps zum Geldverdienen ohne Einsatz: was 2027 klappt
H Apps zum Geldverdienen ohne Einsatz: was wirklich funktioniert
S Ohne Einsatz heißt: Du gibst Zeit, niemals Geld. Umfragen, App-Tests und Spiele mit Werbung machen das möglich, jedes mit eigenen Grenzen.
? Was steckst du in eine App ohne Einsatz? | *Zeit | Eine kleine Einzahlung | Deine Kartendaten :: Will sie Geld, ist es nicht mehr ohne Einsatz. > 1
? Was bringt pro Minute oft am meisten? | Das Rad | *Eine Umfrage oder ein Angebot :: Es verlangt auch mehr: Aufmerksamkeit, Daten, Geduld. > 2
? "Zahl die Gebühr, um dein Guthaben freizuschalten." Was ist das? | Normal | *Betrug :: Keine seriöse App verlangt Geld für das, was dir gehört. > 3
# Was "ohne Einsatz" heißt
Dass nie Geld aus deiner Tasche geht: keine Anmeldegebühr, keine Einzahlung, keine "Auszahlungsgebühr". Was du gibst, ist Zeit und Aufmerksamkeit. Dafür zahlt jemand, fast immer ein Werbekunde, ein Umfrageinstitut oder der Hersteller einer anderen App.
# Die vier Wege im Vergleich
| Weg | Wer zahlt | Gut zu wissen
| Spiele mit Werbung | Werbekunden | Wenig pro Runde, aber unterhaltsam
| Umfragen | Institute und Marken | Manchmal fliegst du mittendrin raus
| Apps testen | Ihre Hersteller | Lies genau, wie weit du kommen musst
| Freunde einladen | Die App selbst | Es zählt nur, wer wirklich spielt
# Versprechen und was dahintersteckt
= "50 am Tag, ohne etwas zu tun" :: Niemand kann wissen, was du bekommst. Ein Betrag pro Tag ist das deutlichste Zeichen für Betrug.
= "Nur eine kleine Gebühr, dann ist dein Guthaben frei" :: Danach kommt die nächste Gebühr. Das Guthaben auf dem Bildschirm gibt es nicht.
= "Angebot nur noch 10 Minuten" :: Die Eile soll dich vom Nachfragen abhalten. Eine gute App ist morgen noch da.
= "Lade die Datei aus der Gruppe" :: Außerhalb des Stores hat niemand etwas geprüft. Sie kann deine Nachrichten lesen.
# Gut anfangen in fünf Schritten
+ Wähle eine einzige App, nicht fünf auf einmal.
+ Prüfe, wer dahintersteht. [Der Test mit zehn Fragen](@legit) dauert fünf Minuten.
+ Leg das Konto mit einem Passwort an, das du nirgends sonst benutzt, oder mit Google.
+ Sammle bis zum kleinsten Minimum und lös es ein.
+ Angekommen? Dann mach weiter. Nichts? Du hast ein paar Tage verloren und kein Geld.
# Unsere eigene App in dieser Liste
[Clinko](@clinko) gehört uns, wir sind also nicht neutral. Sie ist kostenlos, man kann nichts kaufen, und es gibt Spiele, Aufgaben, Umfragen und Einladungen. Prämien öffnen Land für Land; im Tab Rewards siehst du, ob deins dabei ist. [So fängst du an](@start).
# Wann Schluss ist
!! Will eine App Geld, einen Code aus einer SMS oder Zugriff auf deinen Bildschirm, dann schließ und lösch sie. Es gibt keine Ausnahme.
Q Geht das wirklich ohne Geld? :: Ja, in kleinem Umfang. Es zahlt ein Werbekunde oder ein Umfrageinstitut, nicht du.
Q Welche App ist die beste? :: Die, die in deinem Land Wort hält. Probier eine, lös das Minimum ein und entscheide dann.
Q Muss ich das versteuern? :: Das hängt vom Land und vom Betrag ab. Frag das Finanzamt, nicht eine App.

@ legit geld-verdienen-app-serioes
T Geld-verdienen-App: seriös oder Betrug? 10 schnelle Checks
H Ist diese Geld-verdienen-App seriös? Zehn schnelle Checks
S Der schnellste Test: Will sie Geld von dir? Eine seriöse App tut das nie. Dann schau, wer dahintersteht und ob die Regeln irgendwo stehen.
D In fünf Minuten erkennen, ob eine Geld-verdienen-App seriös ist: zehn Checks, die häufigsten Maschen und was zu tun ist, wenn du schon bezahlt hast.
? Was ist das deutlichste Zeichen für eine falsche App? | Viel Werbung | *Sie will zuerst Geld :: Werbung ist normal. Eine Gebühr ist es nie. > 1
? Welche Bewertungen sagen am meisten? | Die mit fünf Sternen | *Die neuesten :: Alte und gekaufte zeigen nicht, was heute passiert. > 2
? Du hast schon eine "Gebühr" bezahlt. Und nun? | Die nächste bezahlen | *Nichts mehr zahlen, Bank anrufen :: Je früher, desto besser. > 4
# Der Test in einer Minute
Will sie Geld, einen Code aus einer SMS oder deinen Bildschirm sehen? Dann ist sie falsch, egal wie schön sie aussieht. Mehr musst du nicht prüfen.
!! Eine "Steuer", eine "Freischaltgebühr" oder eine "Einzahlung, die du zurückbekommst" sind dieselbe Falle mit anderem Namen.
# Die zehn Fragen
% checker | Denk an eine App und antworte
# So funktioniert die Falle
+ Eine Werbung oder Gruppe verspricht einen Betrag pro Tag.
+ Die ersten Schritte sind leicht, und dein "Guthaben" wächst schnell.
+ Beim Auszahlen fehlt etwas: eine Gebühr, eine Steuer, eine höhere Stufe.
+ Du zahlst, und die nächste Bedingung taucht auf.
+ Eines Tages ist die Gruppe weg, und das Guthaben auch.
# Wenn du schon bezahlt hast
+ Zahl nichts mehr, egal was man dir sagt.
+ Ruf noch heute deine Bank oder den Zahlungsdienst an.
+ Ändere die Passwörter, die du angegeben hast, und lösch die App.
+ Heb Bildschirmfotos von allem auf und geh zur Polizei.
# Zeichen, die täuschen
= Sie hat viele Downloads :: Die kann man kaufen. Schau lieber auf die Bewertungen des letzten Monats.
= Ein Video empfiehlt sie :: Viele bekommen Geld dafür. Zeigen sie eine abgeschlossene Einlösung?
= Ein Freund hat schon etwas bekommen :: Die ersten Male klappt es manchmal, damit du mehr gibst.
= Sie hat eine Website :: Die ist an einem Nachmittag gemacht. Wichtig sind ein Firmenname und eine Adresse, die antwortet.
# Und unsere App?
[Clinko](@clinko) gehört uns, also glaub uns nicht, sondern prüf es nach. Sie ist bei Google Play, die Firma heißt AKgroupz, man kann nichts bezahlen, und das Konto lässt sich in der App löschen. Mach mit ihr denselben Test.
Q Ist diese App echt? :: Prüf zuerst drei Dinge: Sie kostet nichts, sie kommt aus einem offiziellen Store, und wer sie gemacht hat, hat einen Namen und eine E-Mail-Adresse. Fehlt eins davon, lass sie.
Q Sind Quiz-Apps zum Geldverdienen echt oder Betrug? :: Es gibt beides. Eine echte ist kostenlos, zeigt Werbung und nennt ihr Minimum von Anfang an. Eine falsche verlangt eine Gebühr oder erhöht das Minimum, kurz bevor du es erreichst. Sechs Zeichen: [Quiz-Apps im Check](@quiz-legit).
Q Ist eine App bei Google Play immer sicher? :: Nein, aber viel sicherer als eine Datei aus einem Chat. Mach auch die anderen Checks.
Q Warum haben seriöse Apps so viel Werbung? :: Weil sie die Prämien bezahlt. Das nervt, ist aber kein Betrug.
Q Bekomme ich mein Geld zurück? :: Manchmal, wenn du schnell bist. Deine Bank ist die erste Adresse. Wer es gegen eine Gebühr zurückholen will, ist die nächste Falle.

@ codes kostenlose-geschenkkarten-codes
T Kostenlose Geschenkkarten-Codes: was echt ist, was nicht
H Kostenlose Geschenkkarten-Codes: was echt ist und was nicht
S Echte Codes kommen vom Händler, aus einer Aktion oder einer Prämien-App. "Generatoren" können nicht funktionieren, und hier siehst du, warum.
? Woher kommt ein gültiger Code? | Aus einem Generator | *Vom Händler, der ihn verkauft :: Er gilt nur, wenn der Händler ihn gespeichert hat. > 1
? Warum kann niemand einen Code erraten? | Es ist verboten | *Es gibt zu viele Möglichkeiten :: Mehr, als man je ausprobieren könnte. > 2
? Eine Seite will mit drei Apps "prüfen, ob du ein Mensch bist". Was passiert? | Der Code kommt | *Sie wird bezahlt, du bekommst nichts :: Das ist das ganze Geschäft solcher Seiten. > 3
# Woher echte Codes kommen
- **Vom Händler:** gekauft, als Karte oder online.
- **Aus einer Aktion:** von der Marke selbst, auf ihrer Seite oder in ihrer App.
- **Aus einer Prämien-App:** Du sammelst Punkte und tauschst sie, wenn es das in deinem Land gibt.
- **Von einem Freund:** Jemand hat ihn gekauft und schenkt ihn dir.
In allen vier Fällen hat jemand für den Code bezahlt. Das macht ihn gültig.
# Warum ein Generator nicht funktionieren kann
Ein Code ist eine zufällige Reihe aus Buchstaben und Ziffern. Dass es ihn gibt, reicht nicht: Der Händler muss ihn verkauft haben. Schieb den Regler und sieh, wie viele Möglichkeiten es gibt.
% codes | Wie lange es dauert, alle zu probieren
# Echter Weg oder Falle?
g Was meinst du? | Echt | Falle
n Eine Seite, die live Codes erzeugt :: Sie zeigt zufällige Buchstaben. Kein Händler kennt sie.
y Eine Aktion in der offiziellen App einer Marke :: Dort stehen die Bedingungen und wer sie anbietet.
n Ein Video mit "noch unbenutzten Codes" :: Wären sie gültig, hätte der erste Zuschauer sie eingelöst.
n Jemand zahlt mit einer Geschenkkarte und will den Code :: Wer den Code hat, hat das Geld. Schick ihn nie.
# Einen Code sicher einlösen
+ Gib ihn nur auf der Seite oder in der App des Händlers ein.
+ Achte auf das Land: Viele Codes gelten nur dort, wo sie verkauft wurden.
+ Zeig nie ein Foto des Codes, auch keinem "Support".
+ Heb die Quittung auf, bis das Guthaben auf deinem Konto ist.
# Und in Clinko?
In [unserer App](@clinko) sammelst du beim Spielen Münzen und wählst aus den Prämien, die es in deinem Land gibt. Nicht jede Karte gibt es überall. Es gilt, was im Tab Rewards steht. [So löst du ein](@redeem).
Q Gibt es kostenlose Codes für Google Play? :: Ja, in Aktionen und in manchen Prämien-Apps. Nie aus einem Generator.
Q Mein Code geht nicht. Warum? :: Meistens: anderes Land, ein verwechseltes Zeichen (O und 0) oder schon benutzt. Frag den Händler, mit Quittung.
Q Ist es gefährlich, einen Generator zu probieren? :: Ja. Solche Seiten leben von deinen Daten, von installierten Apps und irreführender Werbung.

@ spin gluecksrad-und-rubbellos-apps
T Glücksrad- und Rubbellos-Apps: so funktionieren sie
H Glücksrad, Rubbellos und Quiz: was hinter den Apps steckt
S Beim Rad und beim Rubbellos wird das Ergebnis beim Tippen gezogen, die Animation zeigt es nur. Im Quiz entscheidest du. Werbung bezahlt die Gewinne.
? Wann steht eine Drehung fest? | Wenn das Rad stehen bleibt | *Bevor es sich bewegt :: Eine Zufallszahl entscheidet. Das Rad dreht zu einem Feld, das schon gezogen ist. > 1
? Zehn Drehungen ohne großen Gewinn. Ist er jetzt wahrscheinlicher? | *Nein | Ja, er ist fällig :: Drehung elf hat dieselben Chancen wie die erste. > 2
? Worin kannst du besser werden? | Rad | Rubbellos | *Quiz :: Dort wird nichts gezogen. > 3
# Nicht das Rad entscheidet, sondern die Ziehung
Eine gut gemachte App zieht das Ergebnis auf ihrem Server, wenn du tippst, und dann hält das Rad an der richtigen Stelle. Das ist eine gute Nachricht: Niemand kann es auf dem Handy ändern. Wie fest du tippst, ist egal.
% wheel | Gleiche Felder, verschiedene Chancen
# Was viele über Räder glauben
= Gleich große Felder haben die gleiche Chance. :: Die Zeichnung sagt nichts. Ein großes Feld kann selten kommen.
= Nachts gewinnt man mehr. :: Die Ziehung kennt keine Uhrzeit.
= Nach einer Pechsträhne ist ein Gewinn fällig. :: Jede Drehung fängt bei null an.
= Es gibt den genau richtigen Moment. :: Das Ergebnis fällt beim Tippen, egal wann.
# Rad, Rubbellos und Quiz
| | Wer entscheidet | Hilft Übung?
| Rad | Der Zufall | Nein
| Rubbellos | Der Zufall | Nein
| Quiz | Du | Ja
Nimm die Glücksspiele also für das, was kostenlos ist, und deine Zeit für die anderen.
# Warum vor dem Gewinn ein Video kommt
Der Werbekunde zahlt für das Video, und daraus kommt der Gewinn. Schließt du es zu früh, gibt es weder Zahlung noch Gewinn. Eine ehrliche App sagt dir das vorher und will nie Geld statt des Videos.
# Ein ehrliches Rad erkennen
X Drehen kostet kein Geld, niemals
X Es steht klar da, was man gewinnen kann
X Der Gewinn ist direkt nach dem Video auf dem Konto
X Es gibt eine Firma mit Namen und einen Support, der antwortet
# In unserer App
In [Clinko](@clinko) sind Rad und Rubbellos kostenlos und bringen Diamanten. Damit startest du die Spiele, in denen es Münzen gibt. Genaueres: [das Rad](@spin-win) und [die Rubbellose](@scratch).
Q Sind Glücksrad-Apps manipuliert? :: In seriösen sind die Chancen fest und für alle gleich. Große Gewinne kommen selten, das sollte man wissen.
Q Funktionieren "Hacks" für Glücksräder? :: Nein. Das Ergebnis ist nicht auf dem Handy. Was man herunterlädt, ist oft Schadsoftware.
Q Ist das Glücksspiel? :: Solange nichts Geld kostet, setzt du nichts ein. Sobald du für eine Drehung zahlen sollst, hör auf.

@ arrows pfeil-puzzle-loesen
T Pfeil-Puzzle lösen: 7 Tipps für schwere Level
H Pfeil-Puzzle lösen: sieben Tipps, die immer helfen
S Such die Pfeile, deren Weg bis zum Rand frei ist, und tippe sie zuerst an. Jeder, der geht, macht anderen Platz. Immer von außen nach innen.
D Du hängst in einem Pfeil-Puzzle fest? Die Regel, sieben Tipps für schwere Level, ein Beispiel zum Spielen und 100 Level mit Lösung.
? Wo fängst du auf einem vollen Feld an? | In der Mitte | *Am Rand :: Dort ist der Weg nach draußen am kürzesten. > 2
? Kann das Feld schlechter werden, wenn ein Pfeil geht? | Ja | *Nein, es wird nur mehr Platz :: Deshalb gibt es keine Sackgasse. > 1
? Was kostet mehr Herzen? | *Tippen nach Gefühl | Lange überlegen :: Ohne Uhr ist Schauen umsonst. > 3
# Die Regel all dieser Spiele
Ein Pfeil kann nur gehen, wenn vor seiner Spitze bis zum Rand nichts liegt. Geht er, macht er Platz und nimmt nie welchen weg. Ein gut gemachtes Feld ist also immer lösbar. Probier es mit dem Fisch:
% board 2 | Neun Pfeile, mehrere Wege
# Die sieben Tipps
+ **Fang am Rand an.** Pfeile, die dort nach außen zeigen, sind fast immer frei.
+ **Folge der Linie bis zum Ende.** Nicht nur bis zum Nachbarn.
+ **Bleib in der Nähe.** Wo ein Pfeil ging, wird oft der nächste frei.
+ **Geh rückwärts.** Blockiert? Schau, wer blockiert, und wer den blockiert.
+ **Die langen zuerst.** Ihr Körper versperrt viele Wege auf einmal.
+ **Arbeite in Bereichen.** Eine ganze Ecke statt überall ein bisschen.
+ **Lieber ein Hinweis als ein Herz.** Hinweise gibt es im nächsten Level neu.
# Was Herzen kostet
= Schnell tippen :: Die meisten dieser Spiele haben keine Uhr. Tempo bringt nichts.
= Nur auf die Spitze schauen :: Der Weg kann am anderen Ende des Feldes versperrt sein.
= Den Körper vergessen :: Ein langer Pfeil geht um Ecken und blockiert, wo du es nicht erwartest.
= Denselben Fehler wiederholen :: Der Pfeil bleibt blockiert, bis der vor ihm weg ist.
# Wenn nur einer frei ist
Auf großen Feldern kann am Anfang ein einziger Pfeil frei sein. Dann hilft es, einmal den Rand abzugehen, ohne etwas anzutippen. Schritt für Schritt, mit einem Feld aus 41 Pfeilen zum Üben: [schwere Level](@a-hard).
# Unser eigenes Spiel
[Arrow Puzzle](@a-start) ist von uns: 100 gezeichnete Felder in [zehn Welten](@a-lands), ohne Uhr und mit drei Herzen. Es wird gerade getestet. Die Tipps dieser Seite gelten auch für andere Spiele mit derselben Regel.
Q Gibt es immer eine Lösung? :: In gut gemachten Spielen ja. In unserem ist jedes Feld geprüft.
Q Gibt es nur eine richtige Reihenfolge? :: Nein, meistens viele. Sobald mehrere Pfeile frei sind, ist es egal, welcher zuerst geht.
Q Helfen diese Spiele bei der Konzentration? :: Beim Spielen muss man auf jeden Fall genau hinsehen. Mehr versprechen wir nicht.
`;
