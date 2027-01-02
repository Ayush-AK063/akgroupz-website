export const SHORT_FR = `
@ start bien-commencer-sur-clinko
T Bien commencer sur Clinko : les dix premières minutes
H Bien commencer sur Clinko : vos dix premières minutes
S Installez Clinko depuis Google Play, connectez-vous avec Google et commencez par la roue gratuite. Dix minutes suffisent pour tout comprendre.
? Que faut-il pour se connecter ? | *Un compte Google | Un numéro de téléphone | Une carte bancaire :: Il n'y a qu'un bouton : Continue with Google. Pas de mot de passe à inventer. > 1
? Par quoi vaut-il mieux commencer ? | Le morpion | *La roue | Les dés :: La roue est gratuite et donne des diamants, qui ouvrent les autres jeux. > 2
? Combien coûte une partie ? | Une petite mise | *Rien du tout :: On ne peut rien acheter dans Clinko, même par erreur. > 3
# Installer et se connecter
+ Ouvrez Google Play et cherchez « Clinko ». L'éditeur s'appelle AKgroupz.
+ Touchez **Continue with Google** et choisissez votre compte.
+ Un ami vous a envoyé un code ? Saisissez-le avant de récupérer votre première pièce. Après, ce n'est plus possible.
# Que faire pendant les dix premières minutes
X Tourner la roue une fois et récupérer les diamants
X Gratter une carte
X Récupérer le bonus du jour
X Jouer une partie facile de morpion
X Ouvrir les missions et voir ce qui est demandé aujourd'hui
X Regarder le classement, pour savoir où en sont les autres
# Pièces et diamants : deux choses différentes
| | Diamants | Pièces
| D'où ils viennent | Roue, cartes à gratter | Jeux, missions, bonus, amis
| À quoi ils servent | Lancer une partie | Récompenses et place au classement
| Peut-on en acheter ? | Non | Non
Pour en savoir plus : [comment obtenir des diamants](@diamonds).
# Pourquoi une vidéo passe avant le gain
Un gain ne compte que lorsque vous l'avez récupéré, et une courte vidéo passe presque toujours avant. C'est elle qui paie les gains, et c'est pour cela que vous ne payez jamais. Si vous la fermez au milieu, rien n'est ajouté.
! Avant de commencer, coupez votre VPN. Avec un VPN, l'appli ne s'ouvre pas. Les [quelques règles](@rules) se lisent en deux minutes.
Q Clinko est-il gratuit ? :: Oui, entièrement. Il n'y a rien à acheter et aucun abonnement. L'appli vit de la publicité.
Q Quel âge faut-il avoir ? :: 18 ans ou plus.
Q Clinko existe-t-il sur iPhone ? :: Non, seulement sur Android pour l'instant.

@ spin-win roue-clinko
T La roue de Clinko : comment elle marche et bien s'en servir
H La roue de Clinko : comment la tourner et ce qu'elle donne
S La roue est gratuite et donne de 1 à {spinMax} diamants. Les petits gains sont fréquents, les grands rares. Les diamants ouvrent les jeux à pièces.
? Que gagne-t-on à la roue ? | *Des diamants | Des pièces | Des bons :: Les diamants sont votre ticket pour les autres jeux. > 1
? Vous touchez plus fort. Qu'est-ce qui change ? | La roue tourne plus loin | *Rien :: Le résultat est tiré sur notre serveur dès que vous touchez. > 2
? Dix petits gains de suite. Et le onzième tour ? | Un grand arrive | *Les mêmes chances :: La roue n'a pas de mémoire. > 2
# Comment tourner
+ Ouvrez la roue depuis l'écran Home ou Games.
+ Touchez le bouton une fois et laissez tourner.
+ Regardez la courte vidéo et récupérez les diamants. Ils ne sont à vous qu'à ce moment-là.
# Qui décide où elle s'arrête
Ni votre doigt, ni la roue. Quand vous touchez, notre serveur tire le résultat avec des chances fixes, et la roue tourne jusqu'à cette case. C'est ce qui la rend équitable : personne ne peut changer le résultat depuis son téléphone.
% wheel | Voyez vous-même comment le hasard se comporte
# Que faire des diamants
La plupart des jeux coûtent {play} diamants par partie. Quelques tours paient donc une partie de [Quiz](@quiz) ou de [morpion](@tictactoe), où le résultat dépend de vous et où se trouvent les pièces.
# À faire, à éviter
g Bonne idée ou pas ? | Bonne idée | À éviter
y Tourner d'abord, jouer ensuite :: La roue est gratuite et remplit vos diamants.
n Fermer la vidéo dès que le gain s'affiche :: Le gain n'est alors pas récupéré.
n Payer quelqu'un pour une « astuce de la roue » :: Le résultat n'est pas dans le téléphone, rien ne peut donc l'y changer.
y Faire une pause quand aucune vidéo ne se charge :: Parfois il n'y en a pas. Réessayez un peu plus tard.
Q Peut-on gagner des pièces à la roue ? :: Non, elle donne des diamants. Les pièces viennent des jeux, des missions et des bonus.
Q Y a-t-il de meilleures heures pour tourner ? :: Non. Les chances sont les mêmes toute la journée.
Q Pourquoi mon gain n'est-il pas arrivé ? :: Le plus souvent, la vidéo a été fermée trop tôt ou internet a coupé un instant. Si cela se répète, écrivez-nous dans le chat d'assistance.

@ scratch cartes-a-gratter-clinko
T Cartes à gratter de Clinko : des diamants gratuits
H Les cartes à gratter de Clinko : gratter, voir, récupérer
S Une carte ne coûte rien et cache de 1 à {scratchMax} diamants. Grattez jusqu'à ce qu'elle s'ouvre toute seule, regardez la courte vidéo, ils sont à vous.
? Faut-il tout gratter ? | Oui, jusqu'au coin | *Non, elle s'ouvre seule :: Quand assez de surface est dégagée, la carte s'ouvre d'elle-même. > 1
? L'endroit où l'on commence compte-t-il ? | *Non | Oui, au milieu :: Ce qui est dessous est déjà décidé. > 2
? Combien coûte une carte ? | *Rien | {play} diamants :: La roue et la carte à gratter sont les deux jeux gratuits. > 3
# Comment gratter
+ Ouvrez la carte et frottez la couche argentée avec le doigt.
+ Quand il en reste peu, la carte s'ouvre toute seule.
+ Récupérez les diamants après la courte vidéo.
# Ce qui est dessous est déjà décidé
Le gain est tiré sur notre serveur avant que vous ne le voyiez. Vite, lentement, à gauche ou à droite : cela ne change rien. Profitez du grattage et n'y cherchez pas d'astuce.
# Roue ou carte à gratter ?
| | Roue | Carte à gratter
| Prix | Gratuit | Gratuit
| Gain | De 1 à {spinMax} diamants | De 1 à {scratchMax} diamants
| Sensation | Des hauts et des bas | Petit mais régulier
Prenez les deux. Ensemble, elles remplissent le plus vite vos diamants.
# Ce que l'on croit souvent
= Les cartes de gauche sont meilleures. :: Aucune carte ne sait où elle se trouve. Chacune est tirée séparément.
= Après beaucoup de petits gains vient un grand. :: Chaque carte repart de zéro. Elle ne connaît pas la précédente.
= Gratter lentement aide. :: Le gain est décidé avant que vous ne touchiez la carte.
= Il faut des diamants pour gratter. :: Non. C'est l'inverse : gratter en donne.
Q Combien de diamants y a-t-il sur une carte ? :: Entre 1 et {scratchMax} en ce moment. Nous pouvons changer ces nombres ; c'est l'appli qui fait foi.
Q La carte ne s'ouvre pas. Que faire ? :: Grattez une plus grande partie. Si elle reste fermée, quittez le jeu et revenez.
Q À quoi servent les diamants ? :: À lancer des parties, par exemple de Quiz ou de morpion. Tout est ici : [les diamants](@diamonds).

@ quiz quiz-clinko
T Le Quiz de Clinko : règles, chrono et conseils pour réussir
H Le Quiz de Clinko : cinq questions, vingt secondes chacune
S Une partie compte cinq questions, avec 20 secondes pour chacune. Chaque bonne réponse donne des pièces, et les questions changent à chaque fois.
? Combien de temps a-t-on par question ? | 10 secondes | *20 secondes | Une minute :: Assez pour lire au calme, trop peu pour chercher. > 1
? Que se passe-t-il après une erreur ? | La partie s'arrête | *La question suivante arrive :: Vous gardez les pièces des bonnes réponses. > 1
? Quel jeu récompense ce que vous savez ? | La roue | Les dés | *Le Quiz :: Ici, rien n'est tiré au sort. Seule votre réponse compte. > 2
# Le déroulement d'une partie
+ Lancez la partie. Elle coûte {play} diamants.
+ Lisez la question et choisissez une réponse avant la fin du temps.
+ À la fin, vous voyez votre score et récupérez toutes les pièces d'un coup.
# Essayez les vingt secondes ici
% round | Cinq petites questions contre la montre
# Cinq habitudes qui aident
- **Lire toute la question.** Un petit « not » change tout.
- **Écarter d'abord l'impossible.** Choisir entre deux est plus facile qu'entre quatre.
- **Garder sa première idée** en cas de doute. Une réponse vide n'est jamais juste.
- **Jouer bien réveillé,** pas juste avant de dormir.
- **Retenir ce qu'on a raté.** La question ne reviendra pas, le sujet si.
# Ce qui n'aide pas
!! Chercher la réponse prend plus de temps que vous n'en avez. Et plusieurs comptes, des scripts ou une appli modifiée mènent à un blocage, pas à plus de pièces.
Q Les questions se répètent-elles ? :: Non, chaque partie en apporte de nouvelles.
Q Et si internet coupe pendant une partie ? :: Une question sans réponse compte comme vide. Jouez là où la connexion est stable.
Q Dans quelle langue sont les questions ? :: En anglais. L'anglais simple de l'école suffit.

@ tictactoe morpion-clinko
T Le morpion de Clinko : comment gagner à chaque niveau
H Le morpion de Clinko : comment gagner, et ne plus perdre
S Trois signes alignés rapportent des pièces : jusqu'à {hard} en difficile. Même un nul est récompensé. Avec deux habitudes simples, vous ne perdrez presque plus.
? Quelle est la meilleure case pour commencer ? | *Le centre ou un coin | Un côté :: C'est de là que partent le plus de lignes. > 2
? Que rapporte un match nul ? | Rien | *Quelques pièces :: Moins qu'une victoire, plus que rien. > 1
? L'adversaire en a deux alignés. Et maintenant ? | Je continue ma ligne | *Je bloque :: Si vous ne pouvez pas gagner tout de suite, bloquer passe avant tout. > 3
# Ce que rapporte une partie
| Niveau | Victoire | Nul
| Facile | {easy} pièces | {drawEasy} pièces
| Moyen | {medium} pièces | {drawMedium} pièces
| Difficile | {hard} pièces | {drawHard} pièces
Une partie coûte {play} diamants. Les pièces sont à vous une fois récupérées.
# Le premier coup
Prenez un coin ou le centre. Le centre fait partie de quatre lignes, un coin de trois, un côté de deux seulement. Si l'adversaire tient déjà le centre, prenez un coin et restez calme.
# Trois questions avant chaque coup
+ Puis-je gagner maintenant ? Alors jouez-le.
+ L'adversaire peut-il gagner au coup suivant ? Alors bloquez.
+ Une case ouvre-t-elle deux lignes à la fois ? C'est une fourchette, et elle ne se bloque pas.
# S'entraîner ici
% tictactoe | Une grille sans pièces et sans chrono
Q Quel niveau choisir ? :: Commencez par facile. Quand vous n'y perdez plus, montez. Le difficile rapporte le plus, et un nul y vaut plus qu'une victoire en facile.
Q Peut-on gagner en difficile ? :: Contre un joueur sans faute, la partie finit par un nul. C'est pour cela qu'un nul en difficile a de la valeur.
Q Est-ce que je joue contre des gens ? :: Non, contre l'appli.

@ latent clinko-got-latent-nombre-secret
T Clinko Got Latent : comment jouer au nombre secret
H Clinko Got Latent : trouvez le nombre secret
S L'appli pense à un nombre de 0 à 10 et vous devinez. Tomber juste rapporte le plus de pièces, mais s'en approcher est aussi récompensé.
? Entre quels nombres se cache le secret ? | 1 et 100 | *0 et 10 :: Onze nombres possibles, tous avec la même chance. > 1
? Vous dites 6, c'était 7. Que recevez-vous ? | Rien | *Des pièces pour la proximité :: À un près, c'est le deuxième meilleur résultat. > 2
? Quel choix n'est jamais loin ? | 0 | *5 | 10 :: Depuis 5, il y a cinq pas au plus, des deux côtés. > 3
# Comment jouer
+ Lancez une partie pour {play} diamants.
+ Choisissez un nombre de 0 à 10.
+ Le nombre secret s'affiche. Si vous étiez assez proche, récupérez vos pièces.
# La proximité compte
| Votre choix | Pièces en ce moment
| Exact | {exact}
| À 1 près | {near}
| À 2 jusqu'à 5 près | {close}
| Plus loin | Aucune
# Y a-t-il un nombre malin ?
Tomber juste est un pur hasard : tous les nombres ont la même chance. Mais la proximité dépend de la place. Depuis le bord, la moitié des nombres est loin. Depuis le milieu, aucun. Essayez et regardez les cases colorées.
% latent | Choisissez un nombre et voyez ce qu'il couvre
# Ce qu'il ne faut pas croire
= Un nombre sorti deux fois ne sortira plus. :: Chaque partie est un nouveau tirage. Le précédent est oublié.
= Il existe des listes des prochains nombres. :: Le nombre est tiré sur notre serveur au début de la partie. Personne ne peut le connaître.
= Plus de diamants augmentent les chances. :: Toutes les parties coûtent la même chose et ont les mêmes chances.
Q Que veut dire « Latent » ici ? :: Quelque chose de caché. Le nombre est là, vous ne le voyez pas encore.
Q Est-ce un jeu de connaissances ? :: Non, de hasard, avec un peu de réflexion pour choisir où viser. Pour gagner par le savoir, jouez au [Quiz](@quiz).
Q Pourquoi ai-je reçu moins de pièces qu'un ami ? :: Il était sans doute plus proche. Plus on est proche, plus on reçoit.

@ luck des-piece-et-ballons-clinko
T Dés, pièce et ballons dans Clinko : toutes les règles
H Dés, pièce et ballons : trois jeux de hasard rapides
S Pair ou impair, pièce ou diamant, quel ballon ? Trois jeux de dix secondes. Voici les règles, ce que rapporte un bon choix et lequel vous convient.
? Quel pari sur le dé gagne le plus souvent ? | Un nombre exact | *Pair ou impair :: Trois faces sur six contre une sur six. > 1
? La pièce est tombée quatre fois du même côté. Et maintenant ? | L'autre côté arrive | *Toujours une chance sur deux :: Une pièce ne se souvient de rien. > 2
? Combien de ballons peut-on éclater par partie ? | *Un seul | Tous :: Une touche, un ballon, un résultat. > 3
# Les dés : prudent ou audacieux
Misez sur pair ou impair et vous aurez raison une fois sur deux : de 1 à {oddMax} pièces. Misez sur un nombre exact et vous aurez raison une fois sur six, mais cela rapporte de 5 à {dieMax} pièces.
# Flip the Coin : un côté sur deux
Choisissez le côté pièce ou le côté diamant et lancez. Une chance sur deux, à chaque fois. Un bon choix rapporte de 1 à {coinMax} pièces.
# Balloon Pop : choisissez-en un
Plusieurs ballons flottent devant vous, et certains contiennent des pièces, de 1 à {balloonMax}. Éclatez-en un et voyez. Ni la couleur ni la place ne disent ce qu'il y a dedans.
# Lequel vous convient ?
| Si vous aimez ... | Jouez à
| Le rapide et le simple | Flip the Coin
| Choisir votre risque | Dés
| Une petite surprise | Balloon Pop
| Décider vous-même | [Quiz](@quiz) ou [morpion](@tictactoe)
Chaque partie coûte {play} diamants. Le résultat est tiré sur notre serveur, aucune astuce sur le téléphone n'y change rien.
# Jouer malin
g Vrai ou faux ? | Vrai | Faux
n Après cinq échecs, une victoire est due :: Chaque partie est nouvelle. On ne vous doit rien.
y Un nombre exact sort moins souvent, mais rapporte plus :: Une face sur six au lieu de trois.
y On peut s'arrêter quand on veut :: Les diamants restants attendent demain sur votre compte.
Q Quel jeu rapporte le plus de pièces ? :: Une partie difficile de morpion ou un bon Quiz. Les jeux de hasard sont faits pour les petites pauses.
Q Les résultats sont-ils équitables ? :: Ils sont tirés au hasard sur notre serveur, de la même façon pour tous.
Q Puis-je perdre des pièces ? :: Non. Une partie coûte des diamants, jamais des pièces.

@ future future-games-clinko
T Future Games dans Clinko : des histoires où vous décidez
H Future Games : de courtes histoires, et c'est vous qui décidez
S Future Games sont des histoires à lire du bout du doigt. Vous lisez, vous décidez, l'histoire continue. Pas de pièces, juste une bonne pause pour {story} diamants.
? Que gagne-t-on dans Future Games ? | Des pièces | Des diamants | *Rien, c'est une histoire :: C'est le seul coin de Clinko fait uniquement pour le plaisir. > 1
? Combien coûte une histoire ? | *{story} diamants | {play} diamants :: Moins que les autres jeux. > 1
? Peut-on se tromper ? | Oui | *Non, chaque chemin continue :: Chaque décision mène simplement ailleurs. > 2
# Ce que c'est
Ailleurs dans Clinko, une partie dure quelques secondes. Ici, on prend son temps : une scène, une question et deux suites possibles ou plus. Une histoire coûte {story} diamants et ne donne pas de pièces. Nous le disons clairement, pour que personne ne les attende.
# Comment jouer
+ Choisissez Future Games dans l'écran Games.
+ Lisez la scène et touchez votre décision.
+ Voyez ce qui arrive, puis décidez encore.
Envie de savoir ce qui se serait passé ? Rejouez et prenez l'autre chemin.
# Quand c'est le bon jeu
- Vous avez deux minutes et pas envie de compétition.
- Il vous reste quelques diamants et toutes les missions sont faites.
- Vous préférez le « et si » au « combien ».
! Vous visez le classement ? Jouez d'abord au [morpion](@tictactoe) ou au [Quiz](@quiz), et revenez ici après.
# Le saviez-vous ?
= Pourquoi des histoires dans une appli à récompenses ? :: Parce que toutes les pauses n'ont pas besoin d'un score. Certains ouvrent Clinko rien que pour cela.
= Est-ce un jeu de hasard ? :: Non. Rien n'est tiré au sort. L'histoire suit vos décisions.
Q Y a-t-il des pièces à la fin ? :: Non. Future Games est le seul jeu sans gain.
Q Puis-je relire une histoire ? :: Oui, autant de fois que vous voulez.
Q Les histoires conviennent-elles à tous ? :: Clinko s'adresse aux personnes de 18 ans et plus, les histoires aussi.

@ leaderboard classement-clinko-top-3
T Classement Clinko : comment atteindre le top 3 et ses prix
H Comment arriver en tête du classement Clinko
S Récoltez le plus de pièces du lundi au dimanche. Dans le monde, le premier reçoit {first} pièces, le deuxième {second}, le troisième {third} et {thirdGems} diamants.
? Qu'est-ce qui décide de votre place ? | Les diamants | *Les pièces de cette semaine | Les jours dans l'appli :: Toutes les pièces de la semaine comptent, dès le lundi. > 2
? Quelle liste donne des prix ? | *Global | Celle de votre pays :: Celle du pays sert à comparer. Prix et couronne vont au top 3 mondial. > 1
? Que se passe-t-il chaque lundi ? | Rien | *Tout le monde repart de zéro :: Chacun a donc une nouvelle chance chaque semaine. > 3
# Les prix du premier, du deuxième et du troisième
| Place mondiale | Prix
| 1er | {first} pièces et la couronne
| 2e | {second} pièces
| 3e | {third} pièces et {thirdGems} diamants
La semaine finie, ouvrez **Claim Rewards**, regardez une vidéo et récupérez votre prix. Il n'arrive pas tout seul.
# Ce qui compte et ce qui ne compte pas
| Compte | Ne compte pas
| Pièces des jeux | Le bonus de bienvenue
| Bonus du jour et de l'heure | Les cadeaux d'événements
| Missions, sondages, offres | Les corrections de notre équipe
| Pièces pour amis invités | Les diamants
# Quand la semaine commence et finit
La semaine commence le lundi à 00:00 UTC : 1 heure du matin à Paris en hiver, 2 heures en été. La liste est renouvelée environ toutes les demi-heures, les nouvelles pièces y apparaissent donc un peu plus tard.
% clock week | Jusqu'au prochain départ
# Un plan pour la semaine
+ **Lundi :** commencez tout de suite. Une avance prise tôt fait courir les autres.
+ **Chaque jour :** bonus du jour, missions du jour, et le coffre de l'heure quand vous passez par là.
+ **Avec les diamants :** d'abord la roue et la carte à gratter, puis dépensez-les au [Quiz](@quiz) et au [morpion](@tictactoe), où c'est vous qui décidez.
+ **Si vous avez le temps :** un sondage ou une offre rapporte souvent plus qu'une heure de jeux.
+ **Dimanche :** récupérez tout ce qui attend encore. Ce qui n'est pas récupéré ne compte pas.
# Ce qui vous fait sortir de la liste
!! Plusieurs comptes, des scripts, une appli modifiée ou un VPN. Les comptes bloqués sortent de la liste et le suivant monte.
Q Pourquoi mon score diffère-t-il de mes pièces ? :: La liste compte ce que vous avez récolté cette semaine. Votre solde contient aussi d'anciennes pièces, moins celles que vous avez échangées.
Q Je suis premier de mon pays. Est-ce que je reçois quelque chose ? :: Pas de prix, juste la fierté. Prix et couronne vont au top 3 mondial.
Q Deux personnes ont le même score. Qui est devant ? :: Mieux vaut ne pas compter là-dessus : une partie de plus vous place nettement devant.

@ bonus bonus-du-jour-et-serie-clinko
T Bonus du jour Clinko, coffre de l'heure et série expliqués
H Bonus du jour, coffre de l'heure et série : des pièces pour revenir
S Récupérez le bonus une fois par jour et ouvrez un petit coffre chaque heure. Sans jour manqué, de plus grands coffres attendent aux jours 7, 20, 50 et 100.
? Quand peut-on ouvrir le petit coffre ? | Une fois par jour | *Toutes les heures :: Il est petit, mais cela s'additionne. > 2
? Vous manquez un jour. Que devient la série ? | Elle fait une pause | *Elle repart au jour 1 :: Seuls les jours de suite comptent. > 3
? Quel jour attend le premier coffre de la série ? | Le jour 3 | *Le jour 7 | Le jour 30 :: Puis les jours 20, 50 et 100. > 3
# Le bonus du jour
Ouvrez l'appli, touchez le bonus du jour, c'est fait. En ce moment, ce sont {daily} pièces. Ensuite s'affiche « come back tomorrow », et le lendemain vous pouvez recommencer.
# Le coffre de l'heure
Un deuxième petit coffre se remplit à nouveau chaque heure. {hourly} pièces, c'est peu. Mais cinq fois dans une journée normale valent le bonus du jour, et chaque fois prend quelques secondes.
# La série : 7, 20, 50, 100
Chaque jour où vous récupérez le bonus allonge votre série d'un jour. Aux jours 7, 20, 50 et 100, un coffre s'ouvre après une vidéo. Un jour manqué vous ramène au jour 1.
= Jour 7 :: Le premier coffre. Une semaine sans manquer, et la plupart s'arrêtent déjà avant.
= Jour 20 :: C'est devenu une habitude. On récupère pendant que l'eau chauffe.
= Jour 50 :: Le troisième coffre. Peu arrivent jusqu'ici.
= Jour 100 :: Le dernier. Ensuite, le chemin recommence depuis le début.
# Comment ne pas oublier
X Le lier à un geste quotidien, comme le premier café
X Autoriser les notifications de Clinko sur le téléphone
X Récupérer le matin, pas en fin de journée
X En voyage : récupérer avant de passer en mode avion
Q Les bonus comptent-ils pour le classement ? :: Oui. Le bonus du jour, le coffre de l'heure et ceux de la série comptent pour la semaine.
Q Peut-on rattraper un jour manqué ? :: Non. La série recommence, et les coffres peuvent être atteints à nouveau.
Q Quand commence un nouveau jour ? :: À minuit en Inde, soit 19 h 30 à Paris en hiver et 20 h 30 en été.

@ tasks missions-clinko
T Missions Clinko : du jour, de la semaine et Hot, expliquées
H Les missions de Clinko : des pièces pour ce que vous faites déjà
S Il y a des missions du jour, de la semaine et Hot. Beaucoup se terminent en jouant. Lisez-les d'abord, jouez ensuite : une partie compte alors deux fois.
? Quand faut-il regarder les missions ? | *Avant de jouer | Après avoir joué :: Les mêmes parties comptent alors aussi pour une mission. > 1
? Combien de fois peut-on faire une mission Hot ? | Chaque jour | Chaque semaine | *Une fois :: Les missions Hot sont uniques. > 2
? La mission est finie. Les pièces sont-elles là ? | Oui, toutes seules | *Seulement une fois récupérées :: Touchez-la avant la fin du jour ou de la semaine. > 3
# Lire d'abord, jouer ensuite
« Jouez trois parties de Quiz » n'est pas un effort de plus si vous vouliez jouer au Quiz de toute façon. Ouvrez donc les missions en premier et choisissez vos jeux en fonction. Toute l'astuce est là.
# Trois sortes
| | Nouvelles | Ce que c'est
| Du jour | Chaque nuit à minuit en Inde | De petites choses pour un jour
| De la semaine | Le lundi, à minuit en Inde | Plus de parties, plus de pièces
| Hot | Une fois chacune | Par exemple suivre une chaîne ou essayer une nouveauté
% clock day | Nouvelles missions du jour dans
# Comment récupérer
+ Ouvrez la mission. Le bouton **? Rules** explique ce qui compte exactement.
+ Faites-la. La barre montre où vous en êtes.
+ Récupérez les pièces. Certaines missions demandent d'abord une ou plusieurs vidéos, et leur nombre est indiqué d'avance.
# Trois erreurs
= Récupérer demain :: Une mission du jour disparaît avec le jour, et ses pièces aussi. Récupérez le jour même.
= Ne pas lire les règles :: « Gagnez trois parties » n'est pas « jouez trois parties ».
= Garder celles de la semaine pour dimanche :: C'est alors une montagne. Un peu chaque jour, ce n'est rien.
Q Ma mission n'avance pas. Pourquoi ? :: Seul compte ce que vous faites après son début. Rouvrez la liste après une partie, il lui faut un instant.
Q Les missions comptent-elles pour le classement ? :: Oui, leurs pièces comptent entièrement.
Q Y a-t-il des missions payantes ? :: Non. Rien dans Clinko ne demande de paiement.

@ diamonds diamants-clinko
T Diamants Clinko : comment en obtenir et bien les dépenser
H Les diamants de Clinko : d'où ils viennent, où les dépenser
S Les diamants sont vos tickets de jeu. Ils viennent gratuitement de la roue et des cartes à gratter, et la plupart des parties en coûtent {play}.
? Comment obtient-on des diamants ? | En les achetant | *Avec la roue et les cartes à gratter :: Ils ne s'achètent pas, même avec des pièces. > 1
? Il vous reste {play} diamants. Où sont-ils le mieux placés ? | Dans un autre jeu de hasard | *Dans un jeu où vous décidez :: Au Quiz et au morpion, le résultat est entre vos mains. > 3
? Les diamants restants disparaissent-ils la nuit ? | Oui | *Non :: Ils restent sur votre compte. > 2
# D'où viennent les diamants
| Source | Combien
| Roue | De 1 à {spinMax}, gratuits
| Carte à gratter | De 1 à {scratchMax}, gratuits
| Troisième place du classement | {thirdGems}, avec des pièces
# Ce que coûte une partie
| Jeu | Diamants
| Quiz, morpion, Latent | {play}
| Dés, Flip the Coin, Balloon Pop | {play}
| Future Games | {story}
| Roue, carte à gratter | Gratuit
Les nombres peuvent changer. C'est le bouton dans l'appli qui fait foi. Les diamants non utilisés ne se perdent pas.
# Dépensez-les là où vous décidez
Dans un jeu de hasard, c'est le hasard qui décide. Au [Quiz](@quiz) et au [morpion](@tictactoe), c'est vous. Pour des pièces, portez-y d'abord vos diamants et gardez une partie de hasard comme dessert.
# Plus de diamants ?
+ Tournez la roue, puis grattez une carte.
+ En attendant, faites ce qui n'en demande pas : [bonus du jour et coffre de l'heure](@bonus), [missions](@tasks), un sondage.
+ Revenez plus tard. Personne n'est obligé de jouer sans arrêt.
!! Les pages de « diamants Clinko illimités » sont toujours fausses. Les diamants sont sur notre serveur, pas dans le téléphone, aucun générateur ne peut donc en ajouter. Elles ne veulent que votre compte.
Q Peut-on échanger des diamants contre des récompenses ? :: Non. Les récompenses se choisissent avec des pièces. Les diamants servent seulement à lancer des parties.
Q Peut-on envoyer des diamants à un ami ? :: Non, chacun récolte les siens.
Q Pourquoi n'y a-t-il pas de bouton pour en acheter ? :: C'est voulu. Personne ne devrait payer pour un jeu qui promet une récompense.

@ invite inviter-des-amis-clinko
T Inviter des amis sur Clinko : votre code vaut {friend} pièces
H Inviter des amis sur Clinko : comment le code marche vraiment
S Pour chaque ami inscrit avec votre code qui joue et récupère sa première pièce, vous recevez {friend} pièces. Des coffres attendent à 5, 10, 15, 25 et 50 amis.
? Quand arrivent vos {friend} pièces ? | Quand l'ami installe l'appli | *Quand l'ami a sa première pièce :: Installer l'appli ne suffit pas. > 1
? Jusqu'à quand peut-on saisir le code ? | À tout moment | *Avant la première pièce :: Envoyez donc le code avec le lien. > 2
? Peut-on s'inviter soi-même avec un deuxième compte ? | Oui | *Non, les deux peuvent être bloqués :: Une personne, un compte. > 4
# Comment ça marche
+ Ouvrez **Refer & Earn** et partagez votre code.
+ Votre ami installe Clinko et saisit le code.
+ Votre ami joue une partie et récupère sa première pièce.
+ Vous recevez {friend} pièces.
# Pourquoi tant de codes ne donnent rien
Le code ne se saisit qu'**avant la première pièce**. La plupart jouent tout de suite et cherchent le code après, quand il est trop tard. Écrivez-le donc dans le même message que le lien, avec ces mots : « Saisis d'abord le code. »
# Les coffres pour plus d'amis
| Amis | Pièces en plus en ce moment
| 5 | 50
| 10 | 100
| 15 | 150
| 25 | 250
| 50 | 500
Seuls les amis qui jouent vraiment comptent pour les coffres.
# Qui inviter, et comment
g Le feriez-vous ? | Oui | Plutôt non
y L'envoyer à des amis qui aiment les petits jeux :: Ils joueront vraiment, et c'est cela qui compte.
n Poster le code sous les vidéos d'inconnus :: C'est du spam. Cela agace et n'amène presque personne.
n Créer soi-même d'autres comptes :: Nous le remarquons, et tous peuvent être bloqués.
y Dire franchement que c'est un petit plus :: Personne n'est déçu ensuite, et votre ami reste.
Q Mon ami reçoit-il quelque chose en plus grâce au code ? :: Pas pour l'instant. Les {friend} pièces vont à la personne qui invite.
Q Mon ami est inscrit, mais je ne vois rien. :: Sa première pièce manque sans doute encore, ou le code a été saisi trop tard. Demandez-lui où il en est.
Q Ces pièces comptent-elles pour le classement ? :: Oui, dans la semaine où elles arrivent.

@ redeem echanger-ses-pieces-clinko
T Échanger ses pièces Clinko : étapes, délai et conseils
H Des pièces à la récompense : comment échanger dans Clinko
S Ouvrez l'onglet Rewards, choisissez une carte et saisissez vos données. Comptez en général {daysFrom} à {daysTo} jours ouvrés. Le choix dépend de votre pays.
? Où voit-on ce qui est ouvert pour vous ? | Sur ce site | *Dans l'onglet Rewards de l'appli :: Il montre ce qui existe dans votre pays, et rien d'autre. > 1
? Combien de temps prend une demande, en général ? | Une minute | *{daysFrom} à {daysTo} jours ouvrés :: Des personnes regardent chaque demande. Parfois il faut jusqu'à {daysMax} jours. > 3
? Qui peut vous demander un mot de passe ou un code ? | Notre assistance | *Personne :: Nous ne le faisons jamais. Qui le demande n'est pas de chez nous. > 4
# Ce qui est ouvert dans votre pays
Nous ouvrons les récompenses pays par pays, en commençant par l'Inde. L'onglet Rewards montre toujours l'état actuel. S'il est encore vide pour vous, vous pouvez déjà jouer et récolter : vos pièces restent.
# Comment échanger
+ Ouvrez l'onglet **Rewards**. La plus petite carte est à {card} pièces en ce moment.
+ Choisissez une carte et la voie qui vous convient.
+ Saisissez vos données avec soin. Nous les demandons à chaque fois et ne les gardons pas dans votre compte.
+ Relisez tout et envoyez la demande. Les pièces quittent alors votre solde.
# Combien de temps cela prend
Chaque demande figure dans **History** avec son état. Comptez en général {daysFrom} à {daysTo} jours ouvrés, parfois jusqu'à {daysMax}, car nous vérifions que tout est correct. Si une demande ne peut aboutir, vous y lisez pourquoi.
# Avant d'envoyer
X Le nom et les données sont écrits exactement comme il faut
X Aucun VPN n'est actif
X Je n'utilise qu'un seul compte
X Personne ne m'a demandé de mot de passe ni de code
Q Pourquoi ma demande est-elle encore en vérification ? :: Les deux premières semaines, c'est normal. Ensuite, écrivez-nous dans le chat d'assistance en indiquant le jour de la demande.
Q J'ai fait une faute de frappe. Que faire ? :: Écrivez aussitôt à l'assistance. Tant que la demande est vérifiée, nous pouvons souvent encore aider.
Q Quand viendra le tour de mon pays ? :: Nous n'annonçons un pays que lorsqu'il est ouvert. Regardez l'onglet Rewards de temps en temps.

@ rules regles-de-clinko
T Règles de Clinko : ce qui est permis et ce qui bloque
H Ce que vous pouvez faire dans Clinko, et ce qui bloque un compte
S Une personne, un compte, pas de VPN, pas de triche. Qui joue normalement ne remarque même pas ces règles. Les voici toutes, en deux minutes.
? Combien de comptes une personne peut-elle avoir ? | *Un | Deux | Autant qu'elle veut :: Une personne, un compte. > 1
? L'appli ne s'ouvre pas. Que vérifier d'abord ? | La batterie | *Si un VPN est actif :: Avec un VPN, Clinko reste fermé. > 2
? On vous propose un « Clinko mod » avec des pièces gratuites. Qu'est-ce ? | Une aubaine | *Un piège :: Les pièces sont sur notre serveur. Une appli modifiée ne peut que voler votre compte. > 3
# Permis ou non ?
g À vous de décider | Permis | Interdit
y Jouer aussi longtemps que l'on veut :: De notre côté, il n'y a pas de limite. Faire des pauses reste une bonne idée.
n Ouvrir un deuxième compte pour plus de bonus :: Une personne, un compte. Sinon, tous peuvent être bloqués.
y Un frère et une sœur, chacun son téléphone et son compte :: Deux personnes, deux comptes. Aucun problème.
n Jouer avec un VPN :: L'appli ne s'ouvre pas.
n Laisser un programme toucher à votre place :: Notre serveur repère ces schémas.
y Demander à l'assistance quand quelque chose n'est pas clair :: Toujours. Le chat est là pour ça.
# Pourquoi ni VPN ni émulateur
Les annonceurs paient pour de vraies personnes dans un vrai pays. Avec un VPN, un téléphone rooté ou un émulateur sur ordinateur, on ne peut pas le savoir, et alors personne ne paie. L'appli reste donc fermée dans ces cas. Coupez le VPN, rouvrez Clinko, c'est réglé.
# Ce qui bloque un compte
- Plusieurs comptes pour une personne
- Des versions modifiées de l'appli, des « mods », des programmes qui touchent l'écran
- Des réponses inventées dans les sondages
- S'inviter soi-même avec son propre code
!! Un compte bloqué ne peut plus ni jouer ni échanger, et il sort du classement. Cela n'en vaut pas la peine.
# Partir est simple aussi
Vous pouvez supprimer votre compte vous-même dans l'appli. Nous envoyons un code à votre adresse e-mail, pour que personne ne le fasse à votre place. Si une demande d'échange est en vérification, laissez-la d'abord se terminer.
Q Je suis bloqué et je n'ai rien fait. Que faire ? :: Écrivez à l'assistance et racontez ce qui s'est passé. Une personne regarde votre cas.
Q Peut-on utiliser Clinko avant 18 ans ? :: Non, Clinko s'adresse aux personnes de 18 ans et plus.
Q Peut-on jouer sur deux téléphones ? :: Avec le même compte, oui. Sur un nouveau téléphone, il faudra peut-être confirmer que c'est bien vous.

@ a-start arrow-puzzle-premiers-pas
T Arrow Puzzle pour débuter : règles et premiers niveaux
H Arrow Puzzle pour débuter : les règles en deux minutes
S Touchez une flèche et elle s'envole, si rien ne se trouve devant sa pointe. Videz le plateau et le niveau est réussi. Ni chrono, ni impasse.
? Quand une flèche peut-elle partir ? | Toujours | *Quand la voie devant sa pointe est libre :: Seul compte ce qui est devant, pas derrière. > 1
? De combien de temps disposez-vous ? | D'une minute | *D'autant que vous voulez :: Il n'y a pas de chrono dans Arrow Puzzle. > 3
? Peut-on gâcher un plateau ? | *Non | Oui, avec un mauvais ordre :: Une flèche qui part ne fait que libérer de la place. > 3
# La seule règle
Chaque flèche regarde dans une direction. Suivez-la des yeux, de sa pointe jusqu'au bord. Rien sur le chemin ? Touchez. Une autre flèche ? Alors c'est elle qui doit partir d'abord.
# Essayez
% board 1,2 | Deux vrais plateaux du jeu
# Ce qui peut mal tourner
Une erreur coûte un de vos trois cœurs, et la flèche revient. C'est tout. Il n'y a ni chrono ni impasse : chaque flèche partie laisse plus de place. Un plateau peut donc toujours être résolu, quoi que vous ayez touché avant.
# Trois conseils pour la première soirée
+ Regardez d'abord les bords. Les flèches qui y pointent vers l'extérieur sont presque toujours libres.
+ Après chaque flèche, regardez la place qu'elle a laissée. Sa voisine est souvent libre maintenant.
+ Bloqué ? Prenez un indice. Vous en avez trois par niveau, et ils sont faits pour servir.
! Le jeu est en test en ce moment et pas encore ouvert à tous dans la boutique. [À propos du jeu](/products/arrow-puzzle) (en anglais)
Q Arrow Puzzle coûte-t-il quelque chose ? :: Non, il est gratuit.
Q Peut-on jouer sans internet ? :: Oui. Les niveaux marchent hors ligne. Seule la boutique a besoin d'une connexion.
Q Qu'est-ce qui vient après les premiers niveaux ? :: De plus grands plateaux : de 7 flèches jusqu'à 79. Les [conseils pour niveaux difficiles](@a-hard) aident alors.

@ a-stars arrow-puzzle-etoiles-et-rangs
T Arrow Puzzle : obtenir 3 étoiles, l'XP et le rang maximal
H Cœurs, étoiles et rangs dans Arrow Puzzle
S Les étoiles sont les cœurs qui vous restent : sans erreur, trois. Chaque nouveau niveau donne de l'XP, et l'XP vous mène de Rookie à Mythic.
? Une seule erreur. Combien d'étoiles ? | Trois | *Deux | Une :: Trois cœurs moins un. > 1
? Que donne un niveau rejoué ? | Rien | *Encore des flèches dorées :: Une par étoile, à chaque fois. L'XP ne vient qu'une fois. > 2
? Quel est le rang le plus haut ? | Hero | Champion | *Mythic :: Il commence à 12 200 XP. > 3
# Comment obtenir trois étoiles
Chaque niveau commence avec trois cœurs. Chaque erreur en coûte un, et ceux qui restent sont vos étoiles. Trois étoiles ne veulent donc pas dire vite, mais avec soin. Regardez deux fois, touchez une fois. Un indice ne coûte pas de cœur.
# Ce que rapporte un niveau
| Pour | XP
| Réussir le niveau | {xpLevel}
| Chaque flèche du plateau | {xpArrow}
| Chaque étoile | {xpStar}
Un plateau de 40 flèches avec trois étoiles donne 130 XP et 3 flèches dorées. L'XP vient une fois par niveau, les flèches dorées à chaque fois.
# Les dix rangs
| Rang | À partir de (XP)
| Rookie, Scout, Ranger | 0, 220, 700
| Ace, Master, Hero | 1 500, 2 600, 3 900
| Legend, Champion | 5 200, 7 400
| Titan, Mythic | 9 800, 12 200
# Monter plus vite
= Avancer :: L'XP vient des nouveaux niveaux, et les plateaux suivants ont plus de flèches. Chaque nouveau niveau vaut donc plus que le précédent.
= Revenir chercher les étoiles manquantes :: Chaque étoile que vous n'aviez pas encore ajoute {xpStar} XP, même aux anciens niveaux.
= Ne pas se presser :: Il n'y a pas de chrono. Un cœur perdu coûte une étoile, regarder lentement ne coûte rien.
Q Est-ce que je perds des étoiles si je joue moins bien ensuite ? :: Non, votre meilleur résultat reste.
Q Que se passe-t-il sans cœurs ? :: Le niveau est perdu et vous le rejouez. Rien d'autre ne vous est retiré.
Q Tout le monde peut-il devenir Mythic ? :: Oui. Trois étoiles sur les 100 niveaux donnent 14 072 XP, plus qu'il n'en faut.
Q Les indices coûtent-ils une étoile ? :: Non. Seules les erreurs en coûtent.

@ a-shop arrow-puzzle-fleches-dorees
T Flèches dorées d'Arrow Puzzle : les obtenir, les utiliser
H Flèches dorées : comment les récolter et qu'en faire
S Chaque étoile d'un niveau réussi vaut une flèche dorée, à chaque partie. Dans la boutique, elles deviennent couleurs, traînées, effets et plateau 3D.
? Combien de flèches dorées pour un niveau à trois étoiles ? | Une | *Trois | Dix :: Une par étoile. > 1
? Peut-on en acheter ? | Oui | *Non, seulement en récolter :: Elles ne viennent que du jeu. > 1
? Où met-on ce qu'on a pris dans la boutique ? | *Sous Customize | Cela se fait tout seul :: La boutique vend, Customize met en place. > 2
# D'où elles viennent
| Pour | Flèches dorées
| Chaque étoile d'un niveau réussi | 1
| Le dernier niveau d'un monde, une fois | {landGift} de plus
Vous pouvez rejouer n'importe quel niveau, et cela compte à chaque fois. Elles ne s'achètent pas, et hors du jeu elles ne valent rien. Elles servent à donner au jeu votre style.
# Ce qu'il y a dans la boutique
162 choses de 24 sortes : couleurs et formes de flèches, traînées, sons, fonds et plus encore. Prenez dans la boutique, puis ouvrez **Customize** pour les mettre. Changez aussi souvent que vous voulez.
# Le plateau 3D
Pour {board3d} flèches dorées, une seule fois, vous avez le plateau en 3D. Les flèches sont alors devant vous comme sur une table. Le casse-tête reste le même, et vous pouvez revenir à la 2D quand vous voulez.
# Que choisir en premier ?
- **Le plateau 3D,** pour voir le plus grand changement d'un coup.
- **Une traînée,** parce qu'on la voit avec chaque flèche.
- **Des couleurs,** si vous avez du mal à distinguer les flèches.
! Rien dans la boutique ne rend un niveau plus facile. Il ne s'agit que d'apparence et de sons, et c'est voulu.
Q Faut-il internet pour la boutique ? :: Oui, pour prendre quelque chose. Ce que vous avez déjà marche aussi hors ligne.
Q Comment en récolter vite ? :: Rejouez les niveaux que vous réussissez à trois étoiles sans réfléchir.
Q Est-ce que je perds mes affaires en changeant de téléphone ? :: Non, si vous êtes connecté. Elles appartiennent à votre compte.

@ a-lands arrow-puzzle-dix-mondes
T Les 10 mondes d'Arrow Puzzle : 100 niveaux jusqu'au château
H Dix mondes, cent niveaux : le voyage à travers Arrow Puzzle
S Du fond de la mer au château doré : chaque monde a dix niveaux, ses dessins et un badge à la fin. Les plateaux vont de 7 à 79 flèches.
? Combien de niveaux compte chaque monde ? | Cinq | *Dix | Vingt :: Dix mondes de dix niveaux font cent. > 1
? Comment s'ouvre le niveau suivant ? | Avec des flèches dorées | *En réussissant le précédent :: L'un après l'autre. On ne peut pas acheter le passage. > 2
? Qu'est-ce qui attend à la fin d'un monde ? | *Un badge et des flèches dorées | Rien :: Et le chemin vers le monde suivant. > 2
# Les dix mondes
| Niveaux | Monde
| 1 à 10 | Fond de la mer
| 11 à 20 | Île ensoleillée
| 21 à 30 | Hautes collines
| 31 à 40 | Ciel ouvert
| 41 à 50 | Espace
| 51 à 60 | Pays des douceurs
| 61 à 70 | Terre gelée
| 71 à 80 | Vallée des dinosaures
| 81 à 90 | Forêt magique
| 91 à 100 | Château doré
# Comment on avance
Réussissez un niveau et le suivant s'ouvre. Après le dixième niveau d'un monde, vous recevez son badge et {landGift} flèches dorées, une fois. Puis un nouveau monde commence, avec d'autres dessins : chaque plateau est une image faite de flèches, de la goutte au dragon.
# Où cela devient difficile
= Niveaux 1 à 10 :: De 7 à 23 flèches. Faits pour apprendre.
= Niveau 32, le cerf-volant :: Pour la première fois, seules deux flèches sont libres au départ.
= Niveau 49, la galaxie :: Sur 41 flèches, une seule peut partir en premier.
= À partir du niveau 71 :: 59 flèches et plus. L'ordre aide alors plus que la vitesse.
# Si un niveau résiste
+ Prenez un indice. Il montre une flèche qui est libre.
+ Posez le téléphone un moment. Cela semble bête, et cela marche.
+ Regardez la solution : le [guide des niveaux](/products/arrow-puzzle/levels) (en anglais) montre l'ordre des 100 plateaux en dessin.
Q Peut-on sauter un niveau ? :: Non, mais chacun a une solution, et elles sont sur notre site.
Q Peut-on revenir dans un monde précédent ? :: Oui, à tout moment, et chaque niveau réussi rapporte à nouveau des flèches dorées.
Q Y aura-t-il d'autres mondes ? :: Nous commençons avec 100 niveaux. D'autres viendront quand beaucoup auront atteint le château. Vous pouvez déjà essayer le [dernier niveau](@a-levels).

@ a-hard arrow-puzzle-niveaux-difficiles
T Niveaux difficiles d'Arrow Puzzle : vider un plateau plein
H Niveaux difficiles d'Arrow Puzzle : par où entrer dans un plateau plein
S Sur un plateau difficile, une ou deux flèches seulement sont libres au départ. Cherchez-les au bord, puis suivez le vide que laisse chaque flèche.
? Cinquante flèches, une libre. Où regardez-vous ? | Au milieu | *Au bord :: C'est là que la sortie est la plus courte. > 1
? Une flèche est bloquée. Que suivez-vous ? | Sa queue | *La flèche qui la bloque :: C'est elle qui doit partir d'abord. Posez-y la même question. > 2
? Qu'est-ce qui vaut le plus sur un grand plateau ? | La vitesse | *Un ordre fixe :: Pas de chrono, mais seulement trois cœurs. > 3
# D'abord le bord, puis l'intérieur
Faites le tour du plateau des yeux. Une flèche au bord qui pointe vers l'extérieur a le chemin le plus court, et elle est le plus souvent libre. Sur les plateaux les plus pleins, une seule l'est au départ : prenez votre temps pour ce premier regard.
# Remonter depuis la flèche bloquée
+ Choisissez une flèche que vous voulez enlever.
+ Regardez ce qui se trouve devant sa pointe. Cette flèche doit partir d'abord.
+ Regardez ce qui se trouve devant celle-là, et ainsi de suite.
+ La dernière de la chaîne est libre. Touchez-la, et la chaîne se défait par l'arrière.
# Essayez avec le niveau 49
Sur 41 flèches, une seule peut partir au début. Ensuite, le plateau s'ouvre peu à peu, comme un nœud qui se desserre.
% board 49 | La galaxie, l'un des plateaux les plus pleins
# Cinq erreurs qui coûtent des cœurs
= Toucher parce qu'elle « a l'air libre » :: Suivez la ligne jusqu'au bord. De longues flèches la croisent souvent au loin.
= Sauter d'un endroit à l'autre :: Restez là où vous venez d'en enlever une. C'est là que quelque chose se libère.
= Ne regarder que la pointe des longues flèches :: Leur corps tourne et en bloque plusieurs autres.
= Économiser les indices :: Vous en avez trois par niveau, et ils disparaissent à la fin. Servez-vous-en.
= Continuer quand on s'énerve :: Trois cœurs partent en dix secondes. Le plateau vous attendra.
Q Y a-t-il un niveau sans solution ? :: Non. Chaque plateau a été vérifié, et une flèche qui part ne peut que faciliter les choses.
Q Ces conseils valent-ils pour d'autres jeux de flèches ? :: Oui, pour tous ceux qui ont la même règle. À lire aussi : [sept astuces pour jeux de flèches](@arrows).
Q Quel est le niveau le plus difficile ? :: Le plus grand a 79 flèches. Beaucoup trouvent plus durs ceux où une seule est libre, comme le 49 ou le 68.

@ quiz-legit quiz-pour-gagner-de-l-argent 2026-12-30
T Quiz pour gagner de l'argent : vraie appli ou arnaque ?
H Les quiz pour gagner de l'argent : lesquels sont vrais, lesquels non ?
S Il y a les deux. Un vrai quiz est gratuit, vit de la publicité et annonce son minimum dès le début. Un faux demande un droit d'entrée ou recule la ligne d'arrivée.
D Une appli de quiz pour gagner de l'argent est-elle fiable ? Qui paie les récompenses, ce que veut dire un droit d'entrée, six signes et un test d'une journée.
? Qui paie les récompenses dans un vrai quiz gratuit ? | Les joueurs qui perdent | *Les entreprises qui font de la publicité :: C'est pourquoi une vidéo passe souvent avant le gain. > 1
? Un quiz demande un petit droit d'entrée. Qu'est-ce alors ? | Un quiz comme les autres | *Un jeu avec mise :: On peut y perdre même en sachant beaucoup. > 2
? Quand échanger pour la première fois ? | Quand on a beaucoup récolté | *Dès que la plus petite récompense est possible :: Peu et tôt montre si cela marche. > 4
# D'où viennent les récompenses
Une appli de quiz gratuite vous montre des vidéos et des bannières. Des entreprises paient pour cela, et une partie va aux récompenses. Elles sont donc petites. Si une appli promet un salaire pour cinq questions, cet argent doit bien venir de quelque part, et le plus souvent de gens comme vous.
# Quiz gratuit ou quiz payant
| | Quiz gratuit | Quiz avec droit d'entrée
| Ce que vous payez | Rien, jamais | Quelque chose avant chaque partie
| D'où viennent les gains | De la publicité | Des mises de ceux qui perdent
| Ce que vous pouvez perdre | Un peu de temps | Votre argent
| La loi | En général sans problème | Limité ou interdit en bien des endroits
!! Des frais restent des frais, même si l'appli les appelle « remboursables », « dépôt » ou « bonus rendu ». Laissez-la.
# Six signes à regarder
g Qu'est-ce que cela indique ? | Vrai | Faux
y Le minimum pour une récompense est écrit avant de commencer :: Qui n'a rien à cacher le dit tôt.
n Le solde grandit vite pendant deux jours, puis presque plus :: On veut que vous restiez parce que vous y êtes « presque ».
y Une mauvaise réponse ne vous enlève rien :: Dans un quiz gratuit, on récolte, on ne doit jamais rien.
n Il faut inviter cinq personnes avant de pouvoir échanger :: Le prix, ce sont alors vos amis.
y L'entreprise a un nom, une adresse qui répond et une politique de confidentialité :: Vous savez à qui parler en cas de problème.
n L'appli arrive sous forme de fichier depuis un groupe :: Personne ne l'a vérifiée.
# Le test qui le montre en une journée
+ Jouez trois parties et notez ce que vous avez reçu.
+ Cherchez la plus petite récompense et calculez le nombre de jours qu'il vous faut.
+ Échangez dès que possible, même si c'est peu.
+ Des frais apparaissent ou le minimum a bougé ? Supprimez l'appli et dites-le dans un avis.
# Et le quiz de notre appli ?
[Clinko](@clinko) a aussi un quiz, alors faites-nous passer le même test. Une partie compte cinq questions de vingt secondes et coûte {play} diamants, que la roue gratuite vous donne. Une erreur ne vous enlève rien. Tout est ici : [le Quiz de Clinko](@quiz). Pour toutes les autres applis, il y a [dix vérifications rapides](@legit).
Q Quelle appli de quiz est vraie ? :: Nous ne donnons pas de noms, car une appli peut changer ses règles du jour au lendemain. Fiez-vous aux six signes et aux avis les plus récents, pas à la liste d'une vidéo.
Q Pourquoi est-ce que je reçois moins après quelques jours ? :: Beaucoup d'applis sont généreuses au début pour que vous restiez. Dans une vraie, les règles disent toujours la même chose qu'au premier jour.
Q Une appli de quiz peut-elle lire mes SMS ? :: Elle n'a aucune raison de le faire. Les codes de votre banque y arrivent. Refusez, et si elle ne marche pas sans cela, supprimez-la.
Q Peut-on vivre des applis de quiz ? :: Non. C'est un passe-temps avec un petit plus. Qui promet davantage attend quelque chose de vous.

@ withdraw jeux-argent-retrait-immediat 2026-12-30
T Jeux pour gagner de l'argent avec retrait immédiat : vrai ?
H « Retrait immédiat » : ce qu'il y a vraiment derrière cette promesse
S « Immédiat » figure surtout dans la publicité, pas dans les règles. Une appli sérieuse regarde d'abord chaque demande, et cela prend des jours. Cherchez un minimum et un délai écrits.
D Applis et jeux avec retrait immédiat ou quotidien : pourquoi les sérieux ont besoin de quelques jours, quatre promesses qui sont un piège, et quoi vérifier avant.
? Pourquoi une appli sérieuse a-t-elle besoin de temps ? | Elle espère que vous oublierez | *Elle vérifie qu'il n'y a pas de triche :: Sans contrôle, les robots prendraient tout. > 1
? « Immédiat, il suffit de payer les frais de dossier. » Qu'est-ce que c'est ? | Un service rapide | *Le piège lui-même :: Après les premiers frais viennent les suivants. > 2
? Que regardez-vous avant d'installer ? | Le nombre de téléchargements | *Le minimum et le délai :: Les deux doivent être écrits quelque part. > 3
# Pourquoi cela prend quelques jours
+ Vous envoyez la demande et le montant quitte votre solde.
+ L'appli la regarde : une personne, un compte, pas de robot, pas de téléphone trafiqué.
+ La récompense est commandée et envoyée.
+ Vous recevez un message.
Chaque étape peut prendre un jour ou plus, et certains jours personne ne travaille. Les régies publicitaires ne paient l'appli que des semaines plus tard. Une ou deux semaines, c'est donc normal et pas un mauvais signe.
# Quand « immédiat » est un piège
= « Immédiat, vous payez seulement les frais » :: Les frais sont tout le commerce. Ensuite ne viennent que d'autres frais.
= « Immédiat à partir du niveau 50 » :: Le niveau grandit avec vous. Juste avant 50, les pas deviennent minuscules.
= « Retrait quotidien, une somme fixe chaque jour » :: La publicité ne rapporte pas une somme fixe, personne ne peut donc la promettre.
= « Immédiat pour les membres VIP » :: Vous paieriez pour recevoir ce qui est déjà à vous.
# Quatre choses à vérifier avant
| Quoi | Bon signe | Attention
| Minimum | Il est écrit, et on peut l'atteindre | On ne le voit qu'en approchant
| Délai | « Jusqu'à tant de jours » | « Immédiat », ou rien du tout
| Frais | Aucuns | Tous, même petits
| Ancien solde | Il reste, ou une date est donnée | Il disparaît sans un mot
# Pour que rien ne bloque
X Le nom et les données sont écrits sans faute
X Un seul compte, sur un seul téléphone
X Le VPN est coupé
X La première demande est petite
X J'ai gardé une image de la demande avec la date
# Combien de temps dans notre appli
Dans [Clinko](@clinko), une demande prend en général {daysFrom} à {daysTo} jours ouvrés, dans certains cas jusqu'à {daysMax}. Ce n'est pas immédiat, et c'est pourquoi nous le disons avant que vous commenciez. La plus petite carte est à {card} pièces en ce moment, il n'y a pas de frais, et le choix dépend de votre pays. Les étapes sont ici : [comment échanger](@redeem).
Q Existe-t-il des applis avec un vrai retrait immédiat ? :: Certaines envoient de petites cartes cadeaux en quelques minutes quand elles connaissent le compte. La première demande est vérifiée presque partout. Croyez les règles écrites, pas la publicité.
Q Ma demande attend depuis une semaine. Est-ce une arnaque ? :: Pas forcément. Comptez les jours ouvrés et comparez avec le délai des règles. S'il est dépassé, écrivez à l'assistance en donnant la date de la demande.
Q Dois-je payer une taxe pour recevoir mon solde ? :: Jamais à l'appli et jamais d'avance. Cette phrase est l'une des plus vieilles ruses qui soient.
Q Et si l'appli veut un code reçu par SMS ? :: Arrêtez là. Personne n'a besoin d'un code pour vous envoyer quelque chose. Plus de détails : [vraie ou arnaque](@legit).

@ a-levels arrow-puzzle-combien-de-niveaux 2026-12-30
T Combien de niveaux dans Arrow Puzzle ? Jouez le dernier ici
H Combien de niveaux compte Arrow Puzzle, et quel est le dernier ?
S Notre Arrow Puzzle compte 100 niveaux dans dix mondes. Le dernier est le niveau 100, le château, avec 71 flèches. Vous pouvez y jouer ici, sur cette page.
? Combien y a-t-il de niveaux ? | 50 | *100 | Ils ne finissent jamais :: Dix mondes de dix niveaux chacun. > 1
? Combien de flèches sont libres au début du dernier niveau ? | Aucune | *Trois | Vingt :: Trouvez-les, et le reste s'ouvre pas à pas. > 2
? Quel plateau a le plus de flèches ? | Le dernier | *Le niveau 95, le bouclier :: Le château n'est pas le plateau le plus rempli. > 3
# Cent, et de quel jeu il s'agit
Plusieurs jeux s'appellent Arrow Puzzle ou presque, et certains ont bien plus de plateaux. Cette page parle du nôtre : Arrow Puzzle d'AKgroupz pour Android. Il a 100 plateaux, chacun est une image faite de flèches, et il se termine au niveau 100.
# Jouez le dernier niveau ici
Voici le vrai plateau du niveau 100, le château : 71 flèches, dont trois peuvent partir au début. Ici, pas de cœurs à perdre, essayez donc aussi longtemps que vous voulez.
% board 100 | Niveau 100, le château
# Les records parmi les cent
| Record | Niveau | Combien
| Le moins de flèches | 1, la goutte | 7
| Le plus de flèches | 95, le bouclier | 79
| Le plus long chemin jusqu'au plateau vide | 97, la tour | 33 tours
| Une seule flèche libre au départ | 49, 56, 57, 62, 65, 68, 75 | 7 niveaux
| Tous les plateaux ensemble | 1 à 100 | {allArrows} flèches
# Comment arriver au dernier niveau
+ Réussissez un niveau après l'autre. Le suivant s'ouvre quand le précédent est fini.
+ Bloqué ? Prenez un indice. Il y en a trois par niveau.
+ Toujours bloqué ? Le [guide des niveaux](/products/arrow-puzzle/levels) (en anglais) montre la solution des 100 plateaux en dessin.
# Et après le niveau 100 ?
Vous recevez le badge du dernier monde et {landGift} flèches dorées. Retournez ensuite aux niveaux où il manque une étoile : [étoiles et rangs](@a-stars). Chaque niveau refait rapporte aussi des flèches dorées. D'autres plateaux viendront quand beaucoup auront atteint le château.
Q Y a-t-il un niveau 101 ? :: Pas encore. Pour l'instant, le niveau 100 est la fin.
Q Peut-on aller directement au dernier niveau dans le jeu ? :: Non, là-bas les niveaux s'ouvrent l'un après l'autre. Sur cette page, vous pouvez y jouer tout de suite.
Q Le niveau 100 est-il le plus difficile ? :: Pour beaucoup, non. Les plateaux avec une seule flèche libre, comme le niveau 49, paraissent plus durs. De l'aide ici : [les niveaux difficiles](@a-hard).
Q Combien de temps faut-il pour les 100 ? :: Nous n'avons pas encore de chiffre mesuré, car le jeu est en test. Les premiers plateaux prennent environ une minute, les grands nettement plus.

@ promise application-gagner-50-euros-par-jour 2026-12-31 long
T Gagner 50 € par jour avec une appli ? Faites le calcul
H « Gagnez 50 € par jour » avec une appli : est-ce que ça peut être vrai ?
S Les applis gratuites vivent de la publicité, et une vidéo leur rapporte quelques centimes au plus. Chaque promesse par jour est donc un nombre de vidéos.
D Une application pour gagner 50 € par jour, c'est possible ? Ce que rapporte vraiment une vidéo, combien d'heures il faudrait, et un calculateur pour vérifier.
? Une appli promet 50 € par jour pour regarder des vidéos. Que vérifier d'abord ? | Les étoiles sur le store | *Combien de vidéos cela ferait :: Aux prix français, plus de 5 000 par jour. > 1
? Que rapporte une vidéo regardée en entier à l'appli ? | Environ un euro | *Quelques centimes au plus, souvent bien moins :: Cela dépend surtout du pays. > 3
? D'où peut vraiment venir une somme plus grande ? | *D'un travail dont quelqu'un a besoin | De plusieurs applis à la fois :: Aucune appli n'ajoute d'heures à votre journée. > 4
? Un premier petit paiement est arrivé tout de suite. Qu'est-ce que cela prouve ? | Que l'appli est sérieuse | *Très peu :: C'est la publicité la moins chère qui soit, et le dépôt vient après. > 6
# Mettez la promesse à l'épreuve
Choisissez la somme de la publicité et ce que paient les annonceurs dans votre pays. Le calculateur est généreux : il fait comme si l'appli vous donnait tout et ne gardait rien.
% promise | Une journée peut-elle être aussi longue ? | Les prix sont des moyennes approximatives pour des vidéos complètes dans les jeux. Chaque vidéo compte pour 30 secondes, sans pause.
# Comment se fait le calcul
+ Les annonceurs paient un prix pour mille vidéos regardées jusqu'au bout.
+ Divisez-le par mille et vous avez le prix d'une vidéo.
+ L'appli a besoin d'une partie pour les serveurs, les personnes et les impôts.
+ Ce qui reste peut devenir des pièces ou des points pour les joueurs.
En France, avec environ 9 € pour mille vidéos, une vidéo rapporte 0,9 centime. Pour 50 €, il faut 5 556 vidéos de 30 secondes, soit 46 heures. Une journée en compte 24. Et encore, seulement si l'appli ne gardait rien.
# Ce que rapportent mille vidéos, pays par pays
| Pays | Pour 1 000 vidéos | Pour une vidéo
| États-Unis | 30 $ | 3 cents
| Royaume-Uni | 22 $ | 2,2 cents
| Allemagne | 14 $ | 1,4 cent
| France | 10 $ | 1 cent
| Mexique | 3,40 $ | 0,34 cent
| Brésil | 3,10 $ | 0,31 cent
Ce sont des [moyennes mesurées](https://www.appadrevenue.com/guides/mobile-ad-ecpm-by-country) dans des jeux Android, d'avril à juin 2024, arrondies et en dollars. C'est le pays où se trouve le téléphone qui compte : personne n'est payé aux prix américains en France. Et c'est ce que reçoit l'appli, pas ce qui arrive chez vous.
# D'où peut venir une somme plus grande
| Ce que vous faites | Qui paie | À quoi s'attendre
| Regarder des vidéos, jouer à de petits jeux | Les annonceurs | Les plus petites sommes, à toute heure
| Répondre à des sondages | Des entreprises qui veulent des avis | Plus par minute, mais seulement si un sondage vous correspond : [pourquoi ils s'arrêtent](@surveys)
| Essayer une appli ou un service | L'éditeur de cette appli | Une fois par offre, souvent avec des conditions
| Vendre quelque chose, faire un travail | Un client | De l'argent réel pour un travail réel, et aucune appli ne le fait à votre place
Plus on descend dans la liste, plus cela rapporte et plus cela demande. Une publicité qui promet la somme de la dernière ligne pour l'effort de la première ne dit pas la vérité.
# Possible ou impossible ?
g Six phrases de publicité | Possible | Impossible
y « Une petite récompense après quelques semaines de jeu » :: Les petites sommes s'ajoutent. C'est ainsi que marchent les vraies applis.
n « 50 € chaque jour, garantis » :: Personne ne peut le garantir, car personne ne sait combien de publicités il y aura demain.
n « Regardez 10 vidéos et recevez 10 € » :: Cela ferait 1 000 € pour mille vidéos. Aucun annonceur ne paie cela.
y « Plus aux États-Unis qu'en France pour les mêmes vidéos » :: Les annonceurs paient selon le pays. C'est vrai, même si cela semble injuste.
n « Mettez 10 € aujourd'hui, retirez 20 € demain » :: L'argent vient alors de ceux qui entrent après vous, jusqu'à ce que plus personne ne vienne.
y « Un sondage peut rapporter plus qu'une heure de vidéos » :: Souvent, oui. Une entreprise paie plus pour dix minutes de réponses sincères.
# Comment ces publicités vous attrapent
= L'image d'un solde énorme :: Faite en une minute. Un chiffre ne coûte rien tant que personne ne peut le retirer.
= Un visage célèbre recommande l'appli :: Un ordinateur sait aujourd'hui imiter les voix et les visages. Regardez la vraie page de cette personne.
= « Plus que 50 places » :: Une appli n'a pas de places. On vous presse pour que vous ne fassiez pas le calcul.
= « J'ai reçu mes 5 premiers euros tout de suite » :: C'est peut-être même vrai. Cela sert à gagner votre confiance avant de demander un dépôt.
# Ce que vous pouvez attendre à la place
Une appli honnête n'annonce pas de somme par jour, parce qu'elle ne peut pas la connaître. Cela dépend de votre pays, des publicités du jour et de votre temps. Ce qu'elle peut dire, c'est le minimum pour une récompense, le délai d'une demande et ce qui existe dans votre pays.
Prenez cela comme un petit extra pour des minutes qui seraient vides de toute façon, et décidez avant combien de minutes ce sera. Dans [Clinko](@clinko), notre propre appli, vous ne trouverez pas non plus de promesse par jour. Ce qui est écrit, c'est [comment se passe l'échange](@redeem).
# Avant de croire un chiffre
X La publicité annonce une somme par jour ? Alors je fais d'abord le calcul
X Je sais qui paie
X Personne ne me demande d'argent d'avance
X Le minimum pour une récompense est écrit
X J'ai lu les avis les plus récents, et pas seulement les meilleurs
X L'appli me plairait même si elle ne m'apportait rien aujourd'hui
La version longue pour toutes les applis : [vraie ou fausse ?](@legit)
Q Quelle appli donne vraiment 50 € par jour ? :: Aucune qui ne montre que des vidéos ou de petits jeux. Une telle somme demande un travail que quelqu'un paie : vendre, dessiner, livrer, enseigner.
Q Combien une appli reçoit-elle pour une vidéo ? :: D'un quart de cent dans beaucoup de pays à environ 3 cents aux États-Unis, si la vidéo est vue en entier. Une partie seulement va au joueur.
Q Et avec plusieurs téléphones ? :: Non. Un téléphone ne peut pas montrer plus de 2 880 vidéos de 30 secondes en 24 heures, et presque toutes les applis bloquent ceux qui ont plusieurs comptes.
Q Une appli avec un bonus quotidien est-elle donc fausse ? :: Non. Un bonus quotidien de quelques points est normal. Une somme d'argent fixe pour tout le monde, chaque jour, ne l'est pas.
Q Les applis « 20 € par jour » sont-elles différentes ? :: C'est le même calcul avec moins de vidéos. Aux prix français, il faudrait encore plus de 18 heures.
Q J'ai déjà payé un dépôt. Que faire ? :: Ne payez plus rien, quoi qu'on vous écrive. Appelez d'abord votre banque, puis signalez-le. Les étapes sont dans [vraie ou fausse](@legit).

@ no-invites applis-qui-paient-sans-parrainage 2026-12-31 long
T Applis qui paient sans parrainage : ce qui marche tout seul
H Applis à récompenses sans inviter d'amis : ce qui marche tout seul
S Dans une vraie appli, vous n'avez personne à inviter. Des amis peuvent apporter un extra. S'ils deviennent la condition de votre propre récompense, partez.
D Quelles applis paient sans parrainage ? Distinguer un bonus d'une condition, cinq façons qui marchent seul, et pourquoi « amenez cinq amis » ne peut pas marcher.
? Une appli donne des points pour chaque ami. Qu'est-ce que c'est ? | *Un bonus, et c'est très bien | Une arnaque :: Vous ne perdez rien si vous ne le faites pas. > 2
? « Invitez cinq amis pour débloquer votre solde. » Qu'est-ce que c'est ? | Un petit service | *Une condition dont personne n'a parlé :: Les vraies applis disent leurs conditions dès le premier jour. > 2
? Chacun doit amener cinq personnes. Combien de temps cela peut-il durer ? | Toujours | *Quelques tours seulement :: Au tour 15, il faudrait plus de monde qu'il n'y en a sur Terre. > 3
? Quand peut-on savoir si une appli exige des invitations ? | Après quelques semaines | *Avant de commencer :: La page d'échange le montre, et les avis aussi. > 5
# Pourquoi toutes les applis veulent vos amis
Une appli doit être trouvée. Les publicités pour cela coûtent cher, et personne ne sait si ceux qui viennent vont rester. Un ami qui vient grâce à vous reste souvent plus longtemps et ne coûte à l'appli qu'un petit bonus. C'est un échange ordinaire. Les magasins, les banques et les opérateurs font pareil.
Une page « Invitez vos amis » ne dit donc rien de mauvais sur une appli. Ce qui compte, c'est ce qui arrive à ceux qui ne l'ouvrent jamais.
# Extra ou condition : toute la différence est là
| | Un extra | Une condition
| Ce qui est écrit | « Un bonus pour chaque ami » | « Invitez 5 amis pour débloquer votre solde »
| Quand vous l'apprenez | Le premier jour | Au moment de l'échange
| Sans amis, vous perdez | Rien | Tout ce que vous avez récolté
| Que faire | S'en servir ou non | Quitter l'appli
!! La version la plus courante : le solde est là, le bouton est vert, et c'est alors qu'une fenêtre dit qu'il manque un ami. Quand l'ami est venu, il en manque un autre.
# Et si tout le monde devait inviter ?
Faites amener quelques personnes à chacun et comptez les tours. Vous verrez pourquoi une telle règle ne peut jamais marcher pour tous.
% chain | Jusqu'où cela va-t-il ? | Calculé avec environ 8,2 milliards de personnes. En vrai, cela s'arrête bien plus tôt, car les amis connaissent les mêmes amis.
Avec cinq chacun, environ 80 pour cent des gens se trouvent dans le dernier tour et attendent d'autres personnes qui ne viennent jamais. Ce n'est pas de la malchance, c'est dans la règle.
# Cinq façons qui marchent tout seul
| Façon | Ce que vous faites | Bon à savoir
| Jeux avec vidéos | Jouer de petites parties et récolter des points | Toujours là, petites sommes : [ce que rapporte une vidéo](@promise)
| Bonus quotidien et missions | Ouvrir l'appli et faire ce que le jour demande | Le moins d'effort, et on compte les jours, pas les amis
| Sondages | Donner votre avis | Plus par minute, mais tous ne vous correspondent pas : [pourquoi](@surveys)
| Quiz | Savoir quelque chose et être rapide | Seulement ceux sans droit d'entrée : [comment les reconnaître](@quiz-legit)
| Cashback | Acheter ce que vous achèteriez de toute façon | Seulement pour ce dont vous avez vraiment besoin
Deux à la fois suffisent. Avec cinq applis, on n'atteint le minimum dans aucune.
# Comment le savoir avant de commencer
+ Cherchez « inviter » et « parrainage » dans les avis du store.
+ Lisez d'abord les plus récents. Une telle règle apparaît souvent plus tard.
+ Après l'installation, allez à la page d'échange avant de jouer. Elle doit indiquer un nombre de points et rien d'autre.
+ Cherchez dans les règles « amis actifs », « équipe » et « débloquer ».
+ Échangez la plus petite récompense dès que possible. Après, vous le saurez vraiment.
# Extra ou piège ?
g Six phrases que vous pouvez rencontrer | Extra | Piège
y « Un bonus pour chaque ami qui joue » :: Avec des amis on reçoit plus, mais on n'en a pas besoin.
n « Votre solde est prêt. Invitez 3 amis pour le libérer » :: C'est déjà votre solde. Personne n'a à le libérer.
y « Partagez votre code si vous voulez » :: Si vous ne le faites pas, il ne se passe rien.
n « Avec le VIP, plus besoin d'amis » :: Vous paieriez alors pour recevoir ce que vous avez déjà récolté.
n « Il ne manque qu'un ami », depuis des jours :: Ce chiffre est fait pour rester proche, jamais pour arriver à zéro.
y « Les amis invités doivent être de vrais joueurs » :: Bon signe. Cela écarte ceux qui s'invitent eux-mêmes.
# Si vous voulez quand même inviter quelqu'un
- Seulement des gens qui aiment les petits jeux. Les autres l'installent une fois pour vous et ne l'ouvrent plus.
- Dites franchement ce que c'est : un petit extra, payé par la publicité.
- Pas sous les vidéos d'inconnus ni dans des groupes sur un autre sujet.
- Jamais un deuxième compte à vous. Les applis le remarquent et peuvent tous les bloquer.
- Pas d'enfants. La plupart de ces applis sont réservées aux adultes.
# Et dans notre appli ?
Dans [Clinko](@clinko), personne n'a à inviter qui que ce soit. La roue, les jeux, le quiz, les missions, le bonus quotidien et le classement marchent tout seuls, et pour [échanger](@redeem) il faut des pièces, pas des amis. Si vous invitez quelqu'un qui joue vraiment, vous recevez {friend} pièces : [comment marche le code](@invite).
Q Quelle appli paie sans inviter personne ? :: Toute vraie appli à récompenses. Regardez sa page d'échange : s'il n'y a qu'un nombre de points, vous pouvez y arriver seul.
Q Pourquoi mon appli veut-elle soudain des invitations ? :: Soit la règle était cachée depuis le début, soit elle est nouvelle. Dans les deux cas, échangez ce que vous pouvez et laissez le reste.
Q Le parrainage est-il une vente pyramidale ? :: Un bonus pour une recommandation, non. Cela le devient quand les gens paient pour entrer et que leur argent va à ceux d'au-dessus. C'est interdit en France et dans beaucoup de pays.
Q Puis-je m'inviter moi-même avec un deuxième téléphone ? :: Non. On peut comparer les téléphones, les réseaux et les comptes, et presque toutes les règles l'interdisent.
Q Dois-je donner mes contacts à l'appli ? :: Non. Un code ou un lien que vous envoyez vous-même suffit. Dites non si elle demande votre carnet d'adresses.

@ surveys sondages-remuneres-pourquoi-exclu 2026-12-31 long
T Sondages rémunérés : pourquoi on vous exclut, et que faire
H Exclu au milieu d'un sondage : pourquoi cela arrive, et ce qui aide
S Un sondage cherche certaines personnes et n'en veut qu'un nombre limité. Si vous ne correspondez pas ou arrivez trop tard, il s'arrête. C'est rarement une ruse.
D Pourquoi les applis de sondages vous excluent après quelques questions, ce que veut dire « quota atteint », comment en finir plus et reconnaître les vraies.
? Un sondage vous renvoie après trois questions. Quelle est la raison habituelle ? | Vos réponses étaient fausses | *On cherchait quelqu'un d'autre :: Il n'y a pas de mauvais avis, seulement des commandes pour certains groupes. > 2
? Que veut dire « quota atteint » ? | *Assez de gens comme vous ont répondu | La mémoire du téléphone est pleine :: Vous correspondiez, mais vous êtes arrivé trop tard. > 3
? Est-ce utile de dire que vous êtes quelqu'un d'autre ? | Oui, on reçoit plus de sondages | *Non, cela se remarque :: La même question revient, et les réponses ne vont pas ensemble. > 5
? Quelle question n'a rien à faire dans un sondage ? | Votre âge | Ce que vous gagnez, à peu près | *Le numéro de votre carte bancaire :: Personne n'en a besoin pour un avis. > 6
# Qui paie pour votre avis
+ Une entreprise veut savoir quelque chose, par exemple laquelle de deux bouteilles les gens prendraient en rayon.
+ Elle commande des réponses : 500 personnes de 25 à 45 ans qui conduisent.
+ Un institut cherche ces personnes et transmet le sondage aux applis.
+ Vous répondez. L'institut regarde si les réponses sont complètes et tiennent debout.
+ L'appli est payée pour chaque bonne série de réponses, et une partie vous revient.
Personne ne paie donc pour votre temps. On paie pour les réponses complètes de la bonne personne. Cette phrase explique presque tout ce qui agace dans les sondages.
# Soyez une personne sur cent
% sieve | 100 personnes, un sondage, 8 places | 
# Ce que veulent dire les messages
| Message | Ce que cela veut dire | Ce que vous pouvez faire
| « Vous ne correspondez pas au profil », « screened out » | On cherche quelqu'un d'autre | Rien. Passez au suivant
| « Quota atteint », « quota full » | Assez de gens comme vous ont répondu | Commencez plus tôt la prochaine fois
| « Contrôle qualité » | Trop rapide, ou des réponses qui ne vont pas ensemble | Lisez calmement et répondez sincèrement
| « N'est plus disponible » | Le sondage est fermé | Passez au suivant
| Une page blanche | Connexion, VPN ou bloqueur de publicité | Coupez les deux et réessayez une fois
Quelques applis donnent un peu de points quand on vous exclut, la plupart rien. C'est écrit dans leurs règles. Google le dit franchement à propos de sa propre appli de sondages : pour les questions qui servent seulement à voir si vous correspondez, [il peut n'y avoir aucun paiement](https://support.google.com/opinionrewards/answer/7378183?hl=fr).
# Comment se remarquent les réponses bâclées
= Vous allez trop vite :: Le temps de chaque page est mesuré. Celui qui ne lit rien finit en un quart du temps.
= Vous cochez toujours la même colonne :: Vingt fois « d'accord » de suite, cela ressemble à un pouce et pas à un avis.
= « Choisissez bleu ici » :: Une question qui sert seulement à voir si vous lisez. Bleu est la seule bonne réponse.
= Votre âge change :: La même chose est demandée deux fois, loin l'une de l'autre et avec d'autres mots.
# Ce qui aide vraiment
X Mon profil est complet, vrai et le même partout
X Je commence peu après l'arrivée du sondage
X J'ai dix minutes tranquilles et une connexion stable
X Le VPN et le bloqueur de publicité sont coupés
X Je lis chaque question, même les ennuyeuses
X Trop long pour trop peu ? Je le laisse au début, et pas au milieu
!! Ne vous faites pas passer pour quelqu'un d'autre. Plus tard, les réponses ne vont plus ensemble, et vous perdez le sondage et parfois le compte.
# Question normale ou alerte ?
g Répondriez-vous à ceci ? | Normal | Stop
y Quel âge avez-vous et dans quelle région vivez-vous ? :: C'est ainsi qu'on voit si vous correspondez.
y Combien gagne votre foyer, à peu près ? :: Courant, par tranches. « Je préfère ne pas répondre » est une réponse complète.
n Quel est le numéro de votre carte bancaire ? :: Jamais. Personne n'en a besoin pour un avis.
n Payez de petits frais pour débloquer de meilleurs sondages :: On est payé pour des réponses, on ne paie pas pour des questions.
n Saisissez le code que vous venez de recevoir par SMS :: Ce code ouvre un de vos comptes. Il n'est à personne d'autre.
y Avez-vous une voiture, un chien ou un lave-vaisselle ? :: C'est curieux, mais cela sert seulement à former des groupes.
# Ce que vous donnez en échange
Un sondage ne coûte pas d'argent, mais il coûte quelque chose : vous parlez de vous à des inconnus. Les instituts regardent en général des groupes et pas des personnes, mais aucune appli ne peut voir ce que devient chaque réponse. Décidez donc vous-même où est votre limite.
- **Vous pouvez le dire :** âge, région, habitudes, ce que vous aimez ou non.
- **À vous de voir :** revenus, santé, politique, religion.
- **Jamais :** mots de passe, codes PIN, codes reçus, numéros de carte, photos de votre pièce d'identité.
# Les sondages dans notre appli
Dans [Clinko](@clinko), les sondages viennent d'entreprises partenaires. Quand l'une d'elles vous exclut, nous ne voyons pas la raison, et nous ne savons pas à l'avance combien vous correspondront un jour donné. Les pièces s'ajoutent quand le partenaire nous signale un sondage terminé. Les réponses inventées sont contraires aux [règles](@rules). Et si vous n'aimez pas les sondages, laissez-les : les jeux marchent sans eux.
Q Pourquoi suis-je exclu de tous les sondages ? :: Le plus souvent parce qu'on ne cherche pas votre groupe aujourd'hui. Complétez votre profil, revenez à une autre heure et essayez aussi une appli d'un autre institut.
Q Est-ce que je reçois quelque chose pour un sondage qui m'a exclu ? :: Dans quelques applis un peu de points, dans la plupart rien. C'est dans les règles. Si cela arrive après 15 minutes, écrivez au support de l'institut avec une capture d'écran.
Q Les applis de sondages sont-elles vraies ou fausses ? :: Il y a les deux. Une vraie est gratuite, annonce son minimum et ne demande jamais de carte. Les [dix vérifications](@legit) valent ici aussi.
Q Quand arrivent les points ? :: Souvent en quelques minutes, parfois en quelques jours. L'institut peut d'abord regarder les réponses et refuser plus tard celles qui sont bâclées.
Q Pourquoi est-ce que je reçois si peu de sondages ? :: Cela dépend de votre pays, de votre âge et des commandes du moment. Là où peu d'entreprises demandent, il y en a simplement moins.
Q Puis-je répondre deux fois au même sondage ? :: Non, même par une autre appli. Cela se remarque, et en général aucun des deux ne compte.

@ kinds gagner-de-l-argent-en-regardant-des-videos-vrai-ou-faux 2027-01-02 long
T Gagner de l'argent en regardant des vidéos : vrai ou faux ?
H Regarder des vidéos, taper sur l'écran ou payer pour gagner : quelles applis sont vraies ?
S Demandez qui paie. Pour les vidéos, les sondages et les quiz, quelqu'un paie, donc de petites récompenses sont possibles. Pour taper sur l'écran, personne ne paie. Et une appli qui veut d'abord votre argent n'est pas une appli à récompenses.
D Regarder des vidéos, taper sur des pièces, recopier des captchas ou payer un plan pour gagner : sept types d'applis comparés, qui paie et comment repérer les fausses.
? Une appli affiche 2 000 000 de pièces. Combien valent-elles ? | Environ deux euros | *Sans le taux, personne ne le sait :: Un nombre sans taux d'échange n'est qu'un dessin. > 3
? Qui paie quand vous regardez une vidéo dans une appli ? | *L'annonceur | Les autres joueurs :: Une petite somme par vidéo regardée jusqu'au bout. > 1
? Il faut acheter un plan avant de pouvoir gagner. Qu'est-ce que c'est ? | Un investissement | *Une raison de partir :: L'argent vient alors de gens comme vous, pas des annonceurs. > 5
? Qu'est-ce qui montre le plus vite si une appli est vraie ? | Son nombre d'étoiles | *Échanger la plus petite récompense :: Ce qui est arrivé une fois vaut mieux que n'importe quel avis. > 7
# Qui paie ? Une seule question met de l'ordre
Aucune appli ne peut donner plus qu'elle ne reçoit. La première question n'est donc pas « combien ? », mais « de qui ? ». Si quelqu'un a un intérêt à ce que vous faites, de petites récompenses sont possibles. Si vous ne trouvez personne, le solde est un dessin.
# Sept types en un coup d'œil
| Type | Qui paie | Est-ce vrai ? | Prudence quand
| Regarder des vidéos | Les annonceurs | Oui, petites sommes | on promet un montant par jour
| Jouer et gagner (petits jeux) | Les annonceurs | Oui, petites sommes | on demande un dépôt
| Quiz | Les annonceurs | Oui, si c'est gratuit | il faut payer pour entrer
| Sondages | Des entreprises qui cherchent des avis | Oui, si vous correspondez | on demande le numéro de votre carte
| Taper et gagner (pièces) | Personne pour les tapes, seulement pour les pubs entre deux | Le plus souvent, de simples points | les nombres sont énormes et aucun taux n'est écrit
| Recopier et gagner (captchas) | Presque personne | Le plus souvent un piège | l'inscription ou les « erreurs » se paient
| Payer pour gagner (plans, niveaux VIP) | Vous, et ceux qui viennent après vous | Non | toujours
Pour en savoir plus sur deux d'entre eux : [pourquoi un sondage vous exclut](@surveys) et [applis de quiz, vraies ou fausses](@quiz-legit).
# Un million à l'écran : combien ça vaut ?
Ces applis comptent en millions, parce que cela fait beaucoup d'effet. Bougez les deux curseurs et voyez comme le nombre seul en dit peu.
% taps | Des pièces ne sont pas de l'argent | Cinq tapes par seconde, une pièce par tape. Presque personne ne tient ce rythme longtemps.
Avant de commencer, cherchez une phrase dans l'appli : « tant de pièces donnent telle récompense ». Si elle n'y est pas, ou si elle change pendant que vous collectez, vous tapez pour rien.
# Ce qui est normal dans une appli de vidéos
- Vous regardez une vidéo jusqu'au bout et recevez quelques pièces ou points.
- Certains jours il y a moins de vidéos, car ce sont les annonceurs qui décident, pas l'appli.
- La même appli rapporte plus dans un pays que dans un autre.
- Il y a un minimum pour échanger, et il est écrit dès le premier jour.
Ce qu'une vidéo peut rapporter au maximum, et pourquoi une grosse somme par jour est impossible, est calculé ici : [vérifiez n'importe quelle promesse](@promise).
# Pourquoi « payer pour gagner » ne peut pas marcher
Un plan coûte 10 et promet 2 par jour. Au bout de cinq jours vous avez récupéré votre argent, ensuite tout est cadeau. Qui fait ce cadeau ? Il n'y a ni annonceur ni client, seulement les prochains qui achètent un plan. Quand il en vient moins, l'appli disparaît, souvent du jour au lendemain.
!! Les premiers versements arrivent souvent pour de bon. Ils servent à vous faire acheter le plan supérieur et à amener vos amis. Ici, « elle m'a déjà payé » ne prouve rien.
# Vrai ou faux ?
g Six phrases lues dans des publicités | Peut être vrai | À fuir
y « Regardez des vidéos et collectez des points pour des bons » :: Les annonceurs paient pour cela. Les sommes sont petites, mais l'échange est honnête.
n « Chaque tape, c'est de l'argent réel » :: Personne ne paie pour une tape. Au mieux ce sont des points, et seul le taux dit ce qu'ils valent.
n « Le niveau 2 coûte 20 et rapporte 5 par jour » :: C'est un plan, quel que soit son nom. Le revenu, c'est votre propre argent.
y « Les sondages rapportent plus que les vidéos » :: À la minute, c'est souvent le cas. Mais tous ne sont pas pour vous.
n « Recopiez 100 captchas, inscription 5 » :: Qui a vraiment du travail pour vous ne fait pas payer l'entrée.
n « Votre solde sera libre une fois la taxe payée » :: Qui vous doit quelque chose ne demande pas d'argent d'abord. Il la déduirait, tout simplement.
# Deux minutes avant d'installer
+ Écrivez en une phrase qui paie. Si vous n'y arrivez pas, laissez tomber.
+ Cherchez le taux et le minimum : combien de points pour quelle récompense ?
+ Cherchez « retrait », « frais » et « niveau » dans les avis les plus récents.
+ Regardez le développeur : un site, une adresse, d'autres applis ?
+ Collectez seulement jusqu'à la plus petite récompense et échangez-la. Après, vous savez.
Les dix vérifications, avec un test à cliquer : [fiable ou arnaque ?](@legit)
# Et notre propre appli ?
[Clinko](@clinko) est de la famille « jouer et gagner » : neuf jeux rapides, un quiz par jour, des tâches et des sondages de partenaires. Ce sont des annonceurs et des instituts qui paient, il n'y a rien à acheter, et le taux est écrit dans l'appli avant que vous jouiez. Voici comment cela se passe : [échanger](@redeem).
Q Gagner de l'argent en regardant des vidéos, est-ce vrai ? :: En petit, oui. Une vraie appli montre des publicités ordinaires, donne de petites sommes et annonce son minimum. Une fausse promet un montant fixe par jour ou demande des frais avant l'échange.
Q Les applis où l'on tape sur l'écran sont-elles vraies ou fausses ? :: La tape est vraie, la valeur rarement. Personne ne paie pour des tapes, donc les pièces ne valent quelque chose que si l'appli annonce un taux et s'y tient. Échangez tôt, ou ne commencez pas.
Q Payer un plan pour gagner de l'argent, est-ce fiable ? :: Non. S'il faut payer avant de gagner, c'est votre paiement qui est le revenu. Cela peut bien se passer pour les premiers et finit mal pour tous les autres.
Q Les travaux de saisie de captchas existent-ils ? :: Il y en a quelques-uns, et ils rapportent très peu. Dès que l'inscription, la formation ou les « erreurs » coûtent de l'argent, c'est un piège.
Q Quel type rapporte le plus à la minute ? :: En général les sondages, si l'un d'eux vous correspond. Les vidéos et les petits jeux rapportent moins, mais ils sont toujours là.
Q Ces applis sont-elles sûres pour mon téléphone ? :: Les gratuites d'une boutique officielle sont en général inoffensives. N'installez jamais un fichier reçu dans une discussion, et ne donnez jamais à une appli vos SMS, votre écran ou vos codes.
`;

export const GENERAL_FR = `
@ play jeux-pour-gagner-de-l-argent 2027-01-02
T Jeux pour gagner de l'argent gratuitement : la vérité (2027)
H Jeux pour gagner de l'argent gratuitement : comment ça marche vraiment
S Les jeux gratuits à récompenses montrent des publicités et en rendent une part aux joueurs, en pièces ou en points. C'est un petit plus, pas un salaire.
D Peut-on gagner de l'argent en jouant gratuitement ? Qui paie les récompenses, à quoi s'attendre, quels jeux éviter et comment choisir une appli sûre.
? Qui paie les gains d'un jeu gratuit ? | Les autres joueurs | *Les annonceurs :: Ils paient une petite somme chaque fois que quelqu'un voit une publicité. > 1
? Un jeu demande un dépôt avant de pouvoir gagner. Que faites-vous ? | Je mets peu | *Je le ferme :: Ce n'est plus une appli à récompenses, c'est jouer son propre argent. > 2
? Quelqu'un peut-il vous dire combien vous recevrez par jour ? | Oui | *Non :: Cela dépend du pays, des publicités et du temps. > 4
# Comment un jeu gratuit peut offrir des gains
Un annonceur paie à l'appli une petite somme chaque fois que quelqu'un voit une publicité. L'appli en garde une part et en transforme une autre en pièces pour vous. C'est pourquoi les gains sont petits, et pourquoi une vidéo passe presque toujours avant.
# Jouer gratuitement ou payer pour jouer
| | Appli à récompenses gratuite | Jeu d'argent réel
| Ce que cela coûte | Rien | Une entrée, un dépôt ou une mise
| Ce que vous pouvez perdre | Du temps | Votre argent
| Qui paie les gains | Les annonceurs | Les autres joueurs
Si un jeu vous demande de l'argent avant de pouvoir gagner, fermez-le.
# Quels types de jeux existent
- **De hasard :** roues, cartes à gratter, dés. Des parties de quelques secondes. [Voici comment ils marchent dedans](@spin).
- **D'adresse :** questions, morpion, casse-têtes. Ici compte ce que vous savez.
- **Classements sans entrée :** les plus actifs de la semaine reçoivent un plus.
[Clinko](@clinko) est notre appli, lisez en le sachant : elle est gratuite, avec neuf jeux rapides et un classement chaque semaine. Les récompenses ouvrent pays par pays, en commençant par l'Inde.
# Vrai ou faux ?
g Décidez avant de lire la réponse | Vrai | Faux
y Les récompenses dépendent de votre pays :: Les annonceurs paient différemment partout, et toutes les cartes n'existent pas partout.
n Avec assez de temps, cela remplace un emploi :: Non. C'est un plus pour les moments libres. Qui promet davantage veut quelque chose de vous.
n Une appli sérieuse a besoin du code de votre carte :: Jamais. Pour vous donner quelque chose, personne n'a besoin d'un code.
y Avec un VPN, beaucoup de ces applis ne s'ouvrent pas :: Les annonceurs paient pour de vraies personnes dans un vrai pays.
# Mieux utiliser son temps
+ Revenez chaque jour : séries et bonus du jour demandent le moins d'effort.
+ Regardez d'abord les missions, car jouer compte souvent aussi pour elles.
+ Jouez là où vous décidez, pas le hasard : questions, morpion.
+ Échangez tôt une petite quantité. Vous saurez si l'appli tient parole.
# Quel jeu est fiable pour gagner de l'argent ? Cinq tests
+ **La boutique.** Il vient de Google Play ou de l'App Store, pas d'un fichier ou d'un groupe.
+ **L'argent.** Il ne demande rien : ni dépôt, ni inscription payante, ni « taxe » pour retirer.
+ **Le taux.** Avant de jouer, il dit combien de pièces donnent quelle récompense.
+ **Le minimum.** Il ne monte pas quand vous approchez. Les avis les plus récents le disent.
+ **Le vrai test.** Échangez la plus petite récompense. Si elle arrive, le jeu tient parole.
Si un seul échoue, cherchez un autre jeu. Quels types d'applis tiennent presque toujours, et lesquels presque jamais : [vidéos, tapes, plans payants](@kinds).
# Avant d'installer
X Je connais le minimum pour échanger
X Je sais combien de temps cela prend et ce qui existe dans mon pays
X J'ai lu les avis les plus récents, pas les meilleurs
X Je sais qui est derrière l'appli
La liste complète est ici : [fiable ou arnaque ?](@legit)
Q Est-ce vrai qu'on peut gagner de l'argent en jouant ? :: Oui, mais de petites choses. Les jeux gratuits partagent une partie de leurs revenus publicitaires, en pièces ou en points. Qui promet un salaire ne dit pas la vérité.
Q Avec quels jeux peut-on gagner quelque chose ? :: Roues, cartes à gratter, quiz, petits puzzles et jeux avec des tâches. Plus que le type de jeu, c'est l'appli qui compte : gratuite, issue d'une boutique officielle, avec des règles claires.
Q Y a-t-il des jeux pour gagner de l'argent sans dépôt ? :: Oui, les applis à récompenses gratuites ne demandent aucun dépôt. Certaines échangent les points contre des bons ou d'autres récompenses à partir d'un minimum. Regardez lesquelles avant de commencer. Si un jeu demande un dépôt pour pouvoir retirer, laissez-le.
Q Quel jeu donne des gains sans investir ? :: Toute appli à récompenses sérieuse : elles sont gratuites et vivent de la publicité. Si l'une demande un dépôt, elle n'en fait pas partie.
Q Combien peut-on gagner en jouant ? :: Peu, et cela dépend du pays, des publicités et du temps. Méfiez-vous de qui annonce une somme par jour.
Q Y a-t-il des jeux qui paient tout de suite ? :: Les pièces arrivent aussitôt. L'échange prend plus de temps presque partout, car on vérifie d'abord qu'il n'y a pas eu de triche. La vérité sur le [retrait immédiat](@withdraw).

@ no-investment applications-pour-gagner-de-l-argent-sans-investir
T Gagner de l'argent sans investir : les applis qui marchent
H Applis pour gagner de l'argent sans investir : ce qui marche vraiment
S Sans investir veut dire : vous donnez du temps, jamais d'argent. Sondages, tests d'applis et jeux avec publicité le permettent, chacun avec ses limites.
? Que met-on dans une appli sans investissement ? | *Du temps | Un petit dépôt | Les données de sa carte :: Si elle demande de l'argent, ce n'est plus sans investir. > 1
? Qu'est-ce qui rapporte souvent le plus par minute ? | La roue | *Un sondage ou une offre :: Cela demande aussi plus : attention, données et patience. > 2
? « Payez les frais pour débloquer votre solde. » Qu'est-ce ? | Normal | *Une arnaque :: Aucune appli sérieuse ne fait payer ce qui est à vous. > 3
# Ce que veut dire « sans investir »
Qu'il ne sort jamais d'argent de votre poche : ni inscription, ni dépôt, ni « frais de retrait ». Ce que vous donnez, c'est du temps et de l'attention. Quelqu'un paie pour cela, presque toujours un annonceur, un institut de sondage ou l'éditeur d'une autre appli.
# Les quatre voies comparées
| Voie | Qui paie | Bon à savoir
| Jeux avec publicité | Annonceurs | Peu par partie, mais amusant
| Sondages | Instituts et marques | On est parfois écarté au milieu
| Tester des applis | Leurs éditeurs | Lisez bien jusqu'où il faut aller
| Inviter des amis | L'appli elle-même | Seul compte qui joue vraiment
# Les promesses et ce qu'elles cachent
= « 50 par jour sans rien faire » :: Personne ne peut savoir ce que vous recevrez. Une somme par jour est le signe d'arnaque le plus clair.
= « De petits frais et votre solde est libre » :: Puis viennent d'autres frais. Le solde à l'écran n'existe pas.
= « Offre valable encore 10 minutes » :: La hâte sert à vous empêcher de réfléchir. Une bonne appli sera là demain.
= « Téléchargez le fichier dans le groupe » :: Hors de la boutique, personne n'a rien vérifié. Il peut lire vos messages.
# Bien commencer en cinq étapes
+ Choisissez une seule appli, pas cinq à la fois.
+ Vérifiez qui est derrière. [Le test en dix questions](@legit) prend cinq minutes.
+ Créez le compte avec un mot de passe que vous n'utilisez nulle part ailleurs, ou avec Google.
+ Récoltez jusqu'au plus petit minimum et échangez.
+ C'est arrivé ? Alors continuez. Rien ? Vous avez perdu quelques jours et pas d'argent.
# Notre propre appli dans cette liste
[Clinko](@clinko) est à nous, nous ne sommes donc pas neutres. Elle est gratuite, on ne peut rien y acheter, et elle propose jeux, missions, sondages et invitations. Les récompenses ouvrent pays par pays ; l'onglet Rewards montre si le vôtre en est. [Voici comment commencer](@start).
# Quand il faut arrêter
!! Si une appli vous demande de l'argent, un code reçu par SMS ou l'accès à votre écran, fermez-la et supprimez-la. Il n'y a pas d'exception.
Q Est-ce vraiment possible sans mettre d'argent ? :: Oui, pour de petits montants. C'est un annonceur ou un institut de sondage qui paie, pas vous.
Q Quelle appli est la meilleure ? :: Celle qui tient parole dans votre pays. Essayez-en une, échangez le minimum, décidez ensuite.
Q Faut-il le déclarer ? :: Cela dépend du pays et du montant. Demandez au service des impôts, pas à une appli.

@ legit application-pour-gagner-de-l-argent-arnaque
T Application pour gagner de l'argent : fiable ou arnaque ?
H Application pour gagner de l'argent : fiable ou arnaque ? Dix vérifications
S Le test le plus rapide : demande-t-elle de l'argent ? Une appli sérieuse ne le fait jamais. Regardez ensuite qui est derrière et si les règles sont écrites.
D Une application pour gagner de l'argent est-elle fiable ? Dix vérifications en cinq minutes, les pièges courants et que faire si vous avez déjà payé.
? Quel est le signe le plus clair d'une fausse appli ? | Beaucoup de publicité | *Elle demande de l'argent d'abord :: La publicité est normale. Des frais ne le sont jamais. > 1
? Quels avis en disent le plus ? | Ceux à cinq étoiles | *Les plus récents :: Les anciens et les faux ne montrent pas ce qui se passe aujourd'hui. > 2
? Vous avez déjà payé des « frais ». Et maintenant ? | Je paie les suivants | *Je ne paie plus et j'appelle ma banque :: Plus tôt, mieux c'est. > 4
# Le test d'une minute
Demande-t-elle de l'argent, un code reçu par SMS ou le partage de votre écran ? Alors elle est fausse, aussi belle soit-elle. Inutile de regarder plus loin.
!! Une « taxe », des « frais de déblocage » ou un « dépôt remboursé » sont le même piège sous un autre nom.
# Les dix questions
% checker | Pensez à une appli et répondez
# Comment marche le piège
+ Une publicité ou un groupe promet une somme par jour.
+ Les premiers pas sont faciles et votre « solde » grimpe vite.
+ Au moment du retrait, il manque quelque chose : des frais, une taxe, un niveau supérieur.
+ Vous payez, et la condition suivante apparaît.
+ Un jour, le groupe disparaît, et le solde avec lui.
# Si vous avez déjà payé
+ Ne payez plus rien, quoi qu'on vous dise.
+ Appelez aujourd'hui votre banque ou le service utilisé.
+ Changez les mots de passe donnés et supprimez l'appli.
+ Gardez des captures de tout et portez plainte.
# Les signes trompeurs
= Beaucoup de téléchargements :: Cela s'achète. Regardez plutôt les avis du dernier mois.
= Une vidéo la recommande :: Beaucoup sont payées pour cela. Montrent-elles un échange terminé ?
= Un ami a déjà reçu quelque chose :: Les premières fois marchent parfois, pour que vous misiez plus.
= Elle a un site :: Un site se fait en un après-midi. Ce qui compte : un nom d'entreprise et une adresse qui répond.
# Et notre appli ?
[Clinko](@clinko) est à nous, alors ne nous croyez pas sur parole : vérifiez. Elle est sur Google Play, l'entreprise s'appelle AKgroupz, on ne peut rien y payer et le compte se supprime dans l'appli. Faites-lui passer le même test.
Q Cette appli est-elle vraie ? :: Regardez d'abord trois choses : elle ne coûte rien, elle vient d'une boutique officielle et son créateur a un nom et une adresse e-mail. S'il en manque une, laissez-la.
Q Les applis de quiz pour gagner de l'argent sont-elles fiables ou des arnaques ? :: Il y a les deux. Une vraie est gratuite, montre des publicités et annonce son minimum dès le début. Une fausse demande des frais ou relève le minimum juste avant que vous l'atteigniez.
Q Une appli de Google Play est-elle toujours sûre ? :: Non, mais bien plus qu'un fichier reçu dans un groupe. Faites aussi les autres vérifications.
Q Pourquoi tant de publicité dans les applis sérieuses ? :: Parce qu'elle paie les récompenses. C'est agaçant, mais ce n'est pas une arnaque.
Q Puis-je récupérer mon argent ? :: Parfois, si vous agissez vite. Commencez par votre banque. Qui promet de le récupérer contre des frais est le piège suivant.

@ codes codes-cartes-cadeaux-gratuits
T Codes de cartes cadeaux gratuits : le vrai et le faux
H Codes de cartes cadeaux gratuits : le vrai et le faux
S Les vrais codes viennent d'un magasin, d'une promotion ou d'une appli à récompenses. Les « générateurs » ne peuvent pas marcher. Voyez pourquoi.
? D'où vient un code valable ? | D'un générateur | *Du magasin qui le vend :: Il ne vaut que si le magasin l'a enregistré. > 1
? Pourquoi ne peut-on pas deviner un code ? | C'est interdit | *Il y a trop de possibilités :: Plus que l'on ne pourra jamais en essayer. > 2
? Un site veut « vérifier que vous êtes humain » avec trois applis. Que se passe-t-il ? | Le code arrive | *Il est payé, vous n'avez rien :: C'est tout le métier de ces pages. > 3
# D'où viennent les vrais codes
- **Du magasin :** achetés, en carte ou en ligne.
- **D'une promotion :** de la marque elle-même, sur son site ou son appli.
- **D'une appli à récompenses :** vous récoltez des points et les échangez, si cela existe dans votre pays.
- **D'un ami :** quelqu'un l'a acheté et vous l'offre.
Dans les quatre cas, quelqu'un a payé le code. C'est cela qui le rend valable.
# Pourquoi un générateur ne peut pas marcher
Un code est une suite de lettres et de chiffres tirée au hasard. Exister ne suffit pas : le magasin doit l'avoir vendu. Déplacez le curseur et voyez combien de combinaisons il y a.
% codes | Combien de temps pour tous les essayer
# Vraie voie ou piège ?
g Qu'en pensez-vous ? | Vraie | Piège
n Un site qui génère des codes en direct :: Il affiche des lettres au hasard. Aucun magasin ne les connaît.
y Une promotion dans l'appli officielle d'une marque :: Les conditions et l'auteur de l'offre y sont écrits.
n Une vidéo avec des « codes encore inutilisés » :: S'ils étaient valables, le premier venu les aurait dépensés.
n Quelqu'un paie avec une carte cadeau et demande le code :: Qui a le code a l'argent. Ne l'envoyez jamais.
# Utiliser un code sans risque
+ Saisissez-le uniquement sur le site ou dans l'appli du magasin.
+ Vérifiez le pays : beaucoup de codes ne valent que là où ils ont été vendus.
+ Ne montrez jamais une photo du code, même à une « assistance ».
+ Gardez le reçu jusqu'à ce que le crédit soit sur votre compte.
# Et dans Clinko ?
Dans [notre appli](@clinko), vous récoltez des pièces en jouant et choisissez parmi les récompenses qui existent dans votre pays. Toutes les cartes n'existent pas partout. Ce qui compte est ce que montre l'onglet Rewards. [Voici comment échanger](@redeem).
Q Y a-t-il des codes gratuits pour Google Play ? :: Oui, lors de promotions et dans certaines applis à récompenses. Jamais dans un générateur.
Q Mon code ne marche pas. Pourquoi ? :: Le plus souvent : un autre pays, une lettre confondue (O et 0) ou déjà utilisé. Demandez au magasin, avec le reçu.
Q Est-il risqué d'essayer un générateur ? :: Oui. Ces pages vivent de vos données, d'applis installées et de publicités trompeuses.

@ spin roues-et-cartes-a-gratter-avec-gains
T Applis de roue et cartes à gratter : comment ça marche
H Applis de roue, de grattage et de quiz : ce qui se passe derrière
S À la roue ou au grattage, le résultat est tiré au toucher ; l'animation ne fait que le montrer. Au quiz, vous décidez. La publicité paie les gains.
? Quand un tour est-il décidé ? | Quand la roue s'arrête | *Avant qu'elle ne bouge :: Un nombre au hasard décide. La roue tourne vers une case déjà tirée. > 1
? Dix tours sans grand gain. Est-ce plus probable maintenant ? | *Non | Oui, il est dû :: Le onzième tour a les mêmes chances que le premier. > 2
? Où peut-on progresser ? | Roue | Grattage | *Quiz :: Là, rien n'est tiré au sort. > 3
# C'est le tirage qui décide, pas la roue
Une appli bien faite tire le résultat sur son serveur quand vous touchez, puis la roue s'arrête au bon endroit. C'est une bonne nouvelle : personne ne peut le changer depuis son téléphone. La force de votre doigt n'y fait rien.
% wheel | Des cases égales, des chances différentes
# Ce que l'on croit des roues
= Des cases égales ont la même chance. :: Le dessin ne dit rien. Une grande case peut sortir rarement.
= On gagne plus la nuit. :: Le tirage ne connaît pas l'heure.
= Après une mauvaise série, un gain est dû. :: Chaque tour repart de zéro.
= Il y a un moment précis pour toucher. :: Le résultat est décidé au toucher, quel que soit le moment.
# Roue, grattage et quiz
| | Qui décide | Progresse-t-on en s'entraînant ?
| Roue | Le hasard | Non
| Grattage | Le hasard | Non
| Quiz | Vous | Oui
Mieux vaut donc utiliser les jeux de hasard pour ce qui est gratuit et garder son temps pour les autres.
# Pourquoi une vidéo avant le gain
L'annonceur paie pour la vidéo, et le gain vient de là. Fermée trop tôt, il n'y a ni paiement ni gain. Une appli honnête vous prévient avant, et ne demande jamais d'argent à la place de la vidéo.
# Reconnaître une roue honnête
X Tourner ne coûte pas d'argent, jamais
X Ce qu'on peut gagner est clairement écrit
X Le gain est sur le compte juste après la vidéo
X Il y a une entreprise avec un nom et une assistance qui répond
# Dans notre appli
Dans [Clinko](@clinko), la roue et la carte à gratter sont gratuites et donnent des diamants. Avec eux, vous lancez les jeux qui donnent des pièces. Les détails : [la roue](@spin-win) et [les cartes à gratter](@scratch).
Q Les applis de roue sont-elles truquées ? :: Dans les sérieuses, les chances sont fixes et égales pour tous. Les grands gains sont rares, il faut le savoir.
Q Les « hacks » de roue marchent-ils ? :: Non. Le résultat n'est pas dans le téléphone. Ce qu'on télécharge est souvent un programme nuisible.
Q Est-ce un jeu d'argent ? :: Tant que rien ne coûte d'argent, vous ne misez rien. Dès qu'on vous fait payer un tour, arrêtez.

@ arrows jeu-de-fleches-solution
T Jeu de flèches : réussir chaque niveau, avec 7 astuces
H Jeu de flèches : sept astuces pour réussir chaque niveau
S Cherchez les flèches dont le chemin est libre jusqu'au bord et touchez-les d'abord. Chacune qui part en libère d'autres. De l'extérieur vers l'intérieur.
D Bloqué dans un jeu de flèches ? La règle du puzzle, sept astuces pour les niveaux difficiles, un exemple à jouer et 100 niveaux avec leur solution.
? Par où commencer sur un plateau plein ? | Par le milieu | *Par le bord :: C'est là que le chemin vers la sortie est le plus court. > 2
? Le plateau peut-il empirer quand une flèche part ? | Oui | *Non, il y a juste plus de place :: C'est pourquoi il n'y a pas d'impasse. > 1
? Qu'est-ce qui coûte le plus de cœurs ? | *Toucher au hasard | Réfléchir longtemps :: Sans chrono, regarder est gratuit. > 3
# La règle de tous ces jeux
Une flèche ne peut partir que si rien ne se trouve devant sa pointe, jusqu'au bord. En partant, elle libère de la place et n'en prend jamais. Un plateau bien fait a donc toujours une solution. Essayez avec le poisson :
% board 2 | Neuf flèches, plusieurs chemins
# Les sept astuces
+ **Commencez par le bord.** Les flèches tournées vers l'extérieur y sont presque toujours libres.
+ **Suivez la ligne jusqu'au bout.** Pas seulement jusqu'à la flèche voisine.
+ **Restez sur place.** Là où une flèche est partie, la suivante se libère souvent.
+ **Remontez la chaîne.** Bloquée ? Regardez qui bloque, et qui bloque celle-là.
+ **D'abord les longues.** Leur corps ferme beaucoup de chemins à la fois.
+ **Travaillez par zones.** Un coin entier plutôt qu'un peu partout.
+ **Un indice avant un cœur.** Les indices reviennent au niveau suivant.
# Ce qui coûte des cœurs
= Toucher vite :: La plupart de ces jeux n'ont pas de chrono. La vitesse n'apporte rien.
= Ne regarder que la pointe :: Le chemin peut être fermé à l'autre bout du plateau.
= Oublier le corps :: Une longue flèche tourne et bloque là où on ne l'attend pas.
= Refaire la même erreur :: La flèche reste bloquée tant que celle de devant n'est pas partie.
# Quand une seule est libre
Sur les grands plateaux, une seule flèche peut être libre au départ. Faites alors une fois le tour du bord sans rien toucher. La méthode pas à pas, avec un plateau de 41 flèches pour s'exercer : [niveaux difficiles](@a-hard).
# Notre propre jeu
[Arrow Puzzle](@a-start) est à nous : 100 plateaux dessinés dans [dix mondes](@a-lands), sans chrono et avec trois cœurs. Il est en test en ce moment. Les astuces de cette page valent aussi pour d'autres jeux avec la même règle.
Q Y a-t-il toujours une solution ? :: Dans les jeux bien faits, oui. Dans le nôtre, chaque plateau a été vérifié.
Q N'y a-t-il qu'un seul bon ordre ? :: Non, souvent beaucoup. Dès que plusieurs flèches sont libres, peu importe laquelle part d'abord.
Q Ces jeux aident-ils à se concentrer ? :: Pendant la partie, il faut certainement bien regarder. Nous ne promettons rien de plus.
`;
