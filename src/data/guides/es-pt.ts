import type { Guide, Lang } from "./types";

/* Spanish and Brazilian Portuguese. Same rules as in en.ts: Clinko is ours and we say so, no promised income, never that Clinko pays money for coins. */

export type ClinkoText = Omit<Guide, "slug" | "group">;
const day = { published: "2026-12-27", updated: "2026-12-27" };
const base = (lang: Lang) => ({ lang, ...day });
const REPORT = "/guides/real-or-fake-earning-app#where-to-report";

export const ES: Guide[] = [
  {
    ...base("es"),
    slug: "juegos-para-ganar-dinero",
    group: "play",
    clinko: true,
    title: "Juegos para ganar dinero en 2027: cómo funcionan de verdad",
    heading: "Juegos para ganar dinero: cómo funcionan de verdad",
    description: "Qué hay de cierto en los juegos para ganar dinero o premios gratis: quién paga, cuánto se puede esperar, qué apps evitar y cómo elegir una segura.",
    short: "Los juegos gratis con recompensas muestran anuncios y devuelven una parte a los jugadores en forma de monedas o puntos. Es un pequeño extra, no un sueldo. Y nunca hay que pagar para jugar.",
    blocks: [
      { h: "Cómo puede dar premios un juego gratis" },
      { p: "Un anunciante paga a la app una cantidad pequeña cada vez que alguien ve un anuncio. La app se queda una parte y convierte otra en monedas para ti. Por eso los premios son pequeños, y por eso casi siempre ves un vídeo antes de cobrarlos." },
      { h: "Jugar gratis o pagar por jugar: no es lo mismo" },
      { table: { head: ["", "App de recompensas gratis", "Juego con dinero real"], rows: [["Qué cuesta", "Nada", "Una entrada, un depósito o una apuesta"], ["Qué puedes perder", "Tiempo", "Tu dinero"], ["Quién paga los premios", "Los anunciantes", "Los otros jugadores"]] } },
      { p: "Si un juego te pide meter dinero antes de poder ganar, ciérralo." },
      { h: "Qué tipos de juegos hay" },
      { list: ["**De suerte:** ruletas, tarjetas para rascar, dados. Rondas de pocos segundos.", "**De habilidad:** preguntas, tres en raya, puzles. Aquí cuenta lo que sabes.", "**Clasificaciones sin entrada:** los más activos de la semana reciben un extra."] },
      { p: "[Clinko](/es/clinko) es nuestra app, así que léelo sabiendo eso: es gratis, tiene nueve juegos rápidos y una clasificación semanal, y las monedas se canjean por las recompensas que muestra la app. Las recompensas se abren país por país, empezando por la India." },
      { h: "Cómo aprovechar mejor el tiempo" },
      { steps: ["Entra cada día: las rachas y el bono diario son lo que menos esfuerzo pide.", "Haz primero las tareas del día, porque jugar suele contar también para ellas.", "Juega a las preguntas si sabes del tema: ahí decides tú, no la suerte.", "Apaga la VPN. Muchas de estas apps no funcionan con ella."] },
      { h: "Antes de instalar" },
      { p: "Mira el mínimo para canjear, cuánto tarda, qué hay en tu país y la edad mínima. Después lee las reseñas más nuevas, no las mejores. Aquí tienes la lista completa: [¿app real o falsa?](/es/guides/app-para-ganar-dinero-real-o-falsa)" },
    ],
    faq: [
      { q: "¿Qué juego da premios sin invertir?", a: "Cualquier app de recompensas seria: son gratis y viven de los anuncios. Si pide un depósito, no es una de ellas." },
      { q: "¿Cuánto se puede ganar jugando?", a: "Poco, y depende del país, de los anuncios disponibles y del tiempo. Desconfía de quien te diga una cantidad por día." },
      { q: "¿Hay juegos que pagan al instante?", a: "Las monedas llegan al momento. Canjearlas tarda más en casi todas las apps, porque antes se revisa que no haya trampas." },
    ],
  },
  {
    ...base("es"),
    slug: "app-para-ganar-dinero-real-o-falsa",
    group: "legit",
    clinko: true,
    title: "¿App para ganar dinero real o falsa? 10 señales para saberlo",
    heading: "¿Esta app para ganar dinero es real o falsa? Diez comprobaciones",
    description: "Cómo saber en cinco minutos si una app para ganar dinero es fiable: diez comprobaciones, los trucos más usados y qué hacer si ya has pagado.",
    short: "La prueba más rápida: ¿te pide dinero? Una app seria nunca lo hace. Después mira de dónde viene, quién está detrás y si sus reglas están escritas.",
    blocks: [
      { h: "Las diez comprobaciones" },
      { steps: ["**Ningún pago.** Ni para entrar, ni para subir de nivel, ni para liberar tu saldo.", "**Está en Google Play o en la App Store,** no en un archivo de Telegram o WhatsApp.", "**El desarrollador tiene nombre,** web y un correo que contesta.", "**La política de privacidad nombra a la empresa.**", "**Solo pide los permisos que necesita.** Un juego no tiene que leer tus SMS.", "**El mínimo para canjear no se mueve** cuando te acercas.", "**Alguien responde a las reseñas.** Lee las nuevas de dos y tres estrellas.", "**No promete una cantidad al día.**", "**No te mete prisa** con cuentas atrás ni plazas limitadas.", "**Puedes borrar tu cuenta y tus datos.**"] },
      { h: "Trucos que vuelven cada año" },
      { list: ["**La tasa para cobrar:** ves un saldo enorme, pero antes hay que pagar \"impuestos\". Ese saldo nunca existió.", "**El primer pago fácil:** una cantidad pequeña y luego un grupo \"premium\" con depósito.", "**El nombre prestado:** el logo de una app conocida con una letra cambiada.", "**El falso soporte:** alguien en los comentarios te pide un código o compartir la pantalla."] },
      { h: "¿Ya has pagado?" },
      { steps: ["No pagues más. Un segundo pago no recupera el primero.", "Llama a tu banco y bloquea el medio de pago.", `Denúncialo ante la policía o el servicio oficial de tu país. [Lista de algunos países (en inglés)](${REPORT}).`, "Guarda capturas, números y justificantes, y denuncia la app en la tienda."] },
      { p: "Deja activado [Google Play Protect](https://support.google.com/googleplay/answer/2812853): revisa las apps antes de instalarlas." },
      { p: "Hazle la misma prueba a la nuestra: [qué es Clinko y cómo comprobarlo](/es/clinko)." },
    ],
    faq: [
      { q: "¿Una app de Google Play es siempre fiable?", a: "Es más segura que un archivo suelto, pero mira igualmente al desarrollador, los permisos y las reseñas recientes." },
      { q: "¿Puedo fiarme de una captura de pago?", a: "No. Se falsifica en segundos. Sirven más las reseñas nuevas y una respuesta del soporte." },
    ],
  },
  {
    ...base("es"),
    slug: "como-resolver-juegos-de-flechas",
    group: "arrows",
    title: "Juego de flechas: cómo resolver cada nivel, con 7 trucos",
    heading: "Cómo resolver un juego de flechas: siete trucos que sirven siempre",
    description: "¿Atascado en un juego de flechas? La regla del puzle, siete trucos para los niveles difíciles, un ejemplo resuelto y 100 niveles con su solución.",
    short: "Busca las flechas que tienen el camino libre hasta el borde y tócalas primero. Cada flecha que sale abre paso a otras. De fuera hacia dentro, el tablero se vuelve más fácil con cada toque.",
    blocks: [
      { h: "La regla" },
      { p: "Cada flecha sale en la dirección de su punta. Si hay algo en esa línea, no puede salir. Solo importa la punta: el cuerpo sigue su propio camino, como una serpiente." },
      { h: "Siete trucos" },
      { steps: ["**Empieza por el borde:** las flechas que apuntan hacia fuera están libres.", "**Sigue la punta con la vista** hasta el final antes de tocar.", "**Vacía un lado entero:** será la salida del centro.", "**Busca la flecha clave,** esa larga que bloquea a otras cinco.", "**Piensa al revés:** ¿quién está delante de la que quiero sacar? ¿Y delante de esa?", "**No puedes estropear el tablero:** una flecha que sale nunca cierra un camino.", "**Guarda las pistas** para el final, cuando quedan pocas flechas."] },
      { h: "Un ejemplo resuelto", id: "example" },
      { p: "Es el nivel «Fish» de [Arrow Puzzle](/products/arrow-puzzle), nuestro juego. Los números muestran un orden que funciona: del 1 al 6 están libres desde el principio, y cuando sale la 2 se abre el lado derecho para la 7, la 8 y la 9." },
      { h: "Por qué cuestan los niveles difíciles" },
      { p: "No es por el número de flechas, sino por las pocas que están libres al empezar. Si te atascas, deja de contar flechas y busca salidas. En nuestra [guía de niveles](/products/arrow-puzzle/levels) (en inglés) están los 100 tableros con su orden." },
    ],
    faq: [
      { q: "¿Puede quedar un nivel sin solución?", a: "No con la regla clásica. Cada flecha que sale solo deja más sitio." },
      { q: "¿Hay una sola solución?", a: "No. Suele haber varias flechas libres a la vez y puedes elegir el orden." },
    ],
  },
];

export const CLINKO_ES: ClinkoText = {
  ...base("es"),
  title: "¿Qué es Clinko? App de juegos con recompensas, gratis",
  heading: "Qué es Clinko y cómo funciona",
  description: "Clinko es una app gratuita de juegos con recompensas para Android, hecha por AKgroupz. Juegos, monedas, diamantes, países y cómo comprobar que es real.",
  short: "Clinko es una app gratuita de recompensas para Android, creada por AKgroupz. Juegas partidas cortas, reúnes monedas y eliges entre las recompensas que muestra la app. No se paga nada. Es solo para mayores de 18 años.",
  blocks: [
    { h: "Qué juegos tiene" },
    { list: ["**Spin & Win** y **Scratch Cards:** ruleta y tarjetas para rascar; dan diamantes.", "**Daily Quiz:** preguntas de cultura general contra el reloj.", "**Tic Tac Toe:** tres en raya contra el ordenador, en tres niveles.", "**Clinko Got Latent:** adivina un número oculto del 0 al 10.", "**Balloon Pop, Dice Roll y Flip the Coin:** rondas de pocos segundos.", "**Future Games:** historias divertidas, sin monedas."] },
    { h: "Monedas y diamantes" },
    { p: "Las **monedas** se consiguen con juegos, bonos y tareas, y sirven para las recompensas. Los **diamantes** abren las rondas de casi todos los juegos. Ninguno de los dos se puede comprar." },
    { h: "Recompensas y países" },
    { p: "Las recompensas se abren país por país, empezando por la India. La pestaña **Rewards** te dice qué hay hoy en tu país y cuántas monedas hacen falta: míralo antes de empezar a reunir. La app está en inglés." },
    { h: "¿Es real? Compruébalo" },
    { p: "Está en [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) como **com.clinko.app**, no pide ningún depósito, tiene [política de privacidad](/products/clinko/privacy-policy) y [condiciones](/products/clinko/terms-and-conditions) públicas (en inglés) y la cuenta [se puede borrar](/products/clinko/account-deletion). También es verdad que es un pequeño extra para ratos libres, no un trabajo." },
  ],
  faq: [
    { q: "¿Clinko es gratis?", a: "Sí. No hay depósito ni nada que comprar. La app vive de los anuncios." },
    { q: "¿Funciona con VPN?", a: "No. Apágala antes de abrir la app." },
    { q: "¿Dónde pido ayuda?", a: "En Help & Support dentro de la app o en clinko.support@gmail.com. El soporte nunca pide contraseñas ni códigos." },
  ],
};

export const PT: Guide[] = [
  {
    ...base("pt"),
    slug: "jogo-que-ganha-dinheiro",
    group: "play",
    clinko: true,
    title: "Jogo que ganha dinheiro sem pagar nada: a verdade em 2027",
    heading: "Jogo que ganha dinheiro sem pagar nada: como funciona de verdade",
    description: "Existe jogo que ganha dinheiro de graça? Quem paga os prêmios, quanto esperar, a diferença para jogos de aposta e como escolher um app seguro.",
    short: "Jogos grátis com recompensas mostram anúncios e devolvem uma parte aos jogadores em moedas ou pontos. É um extra pequeno, não um salário. E você nunca precisa pagar para jogar.",
    blocks: [
      { h: "Como um jogo grátis consegue dar prêmios" },
      { p: "O anunciante paga ao app um valor pequeno cada vez que alguém vê um anúncio. O app fica com uma parte e transforma outra em moedas para você. Por isso os prêmios são pequenos e quase sempre aparece um vídeo antes." },
      { h: "Jogar de graça ou pagar para jogar: não é a mesma coisa" },
      { table: { head: ["", "App de recompensas grátis", "Jogo com dinheiro"], rows: [["Quanto custa", "Nada", "Entrada, depósito ou aposta"], ["O que você pode perder", "Tempo", "Seu dinheiro"], ["Quem paga os prêmios", "Os anunciantes", "Os outros jogadores"]] } },
      { p: "Se o jogo pede depósito antes de você poder ganhar, feche." },
      { h: "Que tipos de jogos existem" },
      { list: ["**De sorte:** roleta, raspadinha, dados. Rodadas de poucos segundos.", "**De habilidade:** quiz, jogo da velha, quebra-cabeças. Aqui conta o que você sabe.", "**Rankings sem inscrição paga:** os mais ativos da semana ganham um extra."] },
      { p: "O [Clinko](/pt/clinko) é o nosso app, então leia sabendo disso: é grátis, tem nove jogos rápidos e um ranking semanal, e as moedas são trocadas pelas recompensas mostradas no app. As recompensas abrem país por país, começando pela Índia." },
      { h: "Como aproveitar melhor o tempo" },
      { steps: ["Entre todo dia: sequência e bônus diário são o que dá menos trabalho.", "Faça primeiro as tarefas do dia, porque jogar costuma contar para elas também.", "Prefira o quiz se você conhece o assunto: ali quem decide é você.", "Desligue a VPN. Muitos desses apps não funcionam com ela."] },
      { h: "Antes de instalar" },
      { p: "Veja o mínimo para resgatar, quanto tempo leva, o que existe no seu país e a idade mínima. Depois leia as avaliações mais novas, não as melhores. A lista completa está aqui: [app confiável ou golpe?](/pt/guides/app-de-ganhar-dinheiro-e-confiavel)" },
    ],
    faq: [
      { q: "Qual jogo dá prêmios sem depositar?", a: "Qualquer app de recompensas sério: é grátis e vive de anúncios. Se pede depósito, não é um deles." },
      { q: "Quanto dá para ganhar jogando?", a: "Pouco, e depende do país, dos anúncios e do tempo. Desconfie de quem promete um valor por dia." },
      { q: "Existe jogo que paga na hora?", a: "As moedas caem na hora. O resgate demora mais em quase todos os apps, porque antes há uma checagem contra trapaça." },
    ],
  },
  {
    ...base("pt"),
    slug: "app-de-ganhar-dinheiro-e-confiavel",
    group: "legit",
    clinko: true,
    title: "App de ganhar dinheiro é confiável? 10 sinais de golpe",
    heading: "Este app de ganhar dinheiro é confiável? Dez checagens rápidas",
    description: "Como saber em cinco minutos se um app de ganhar dinheiro é confiável: dez checagens, os golpes mais comuns e o que fazer se você já pagou.",
    short: "O teste mais rápido: ele pede dinheiro? Um app sério nunca pede. Depois veja de onde ele vem, quem está por trás e se as regras estão escritas.",
    blocks: [
      { h: "As dez checagens" },
      { steps: ["**Nenhum pagamento.** Nem para entrar, nem para subir de nível, nem para liberar o saldo.", "**Está no Google Play ou na App Store,** não em um arquivo do Telegram ou WhatsApp.", "**O desenvolvedor tem nome,** site e um e-mail que responde.", "**A política de privacidade cita a empresa.**", "**Só pede as permissões de que precisa.** Um jogo não precisa ler seus SMS.", "**O mínimo para resgatar não muda** quando você chega perto.", "**Alguém responde às avaliações.** Leia as novas, de duas e três estrelas.", "**Não promete um valor por dia.**", "**Não apressa você** com contagem regressiva ou vagas limitadas.", "**Dá para apagar a conta e os dados.**"] },
      { h: "Golpes que voltam todo ano" },
      { list: ["**A taxa de saque:** aparece um saldo enorme, mas antes é preciso pagar \"imposto\". Esse saldo nunca existiu.", "**O primeiro pagamento fácil:** um valor pequeno e depois um grupo \"premium\" com depósito.", "**O nome emprestado:** o logo de um app famoso com uma letra trocada.", "**O falso suporte:** alguém nos comentários pede um código ou o compartilhamento de tela."] },
      { h: "Já pagou?" },
      { steps: ["Não pague de novo. O segundo pagamento não traz o primeiro de volta.", "Ligue para o seu banco e bloqueie o meio de pagamento.", `Registre a ocorrência na polícia ou no serviço oficial do seu país. [Lista de alguns países (em inglês)](${REPORT}).`, "Guarde prints, números e comprovantes, e denuncie o app na loja."] },
      { p: "Deixe o [Google Play Protect](https://support.google.com/googleplay/answer/2812853) ligado: ele verifica os apps antes da instalação." },
      { p: "Faça o mesmo teste com o nosso: [o que é o Clinko e como conferir](/pt/clinko)." },
    ],
    faq: [
      { q: "Todo app do Google Play é confiável?", a: "É mais seguro do que um arquivo solto, mas confira mesmo assim o desenvolvedor, as permissões e as avaliações recentes." },
      { q: "Posso confiar em print de pagamento?", a: "Não. Um print falso fica pronto em segundos. Avaliações novas e uma resposta do suporte valem mais." },
    ],
  },
  {
    ...base("pt"),
    slug: "como-resolver-jogos-de-setas",
    group: "arrows",
    title: "Jogo de setas: como passar de cada fase, com 7 dicas",
    heading: "Como resolver um jogo de setas: sete dicas que sempre funcionam",
    description: "Travou em um jogo de setas? A regra do quebra-cabeça, sete dicas para as fases difíceis, um exemplo resolvido e 100 fases com a solução.",
    short: "Procure as setas com o caminho livre até a borda e toque nelas primeiro. Cada seta que sai abre espaço para outras. De fora para dentro, o tabuleiro fica mais fácil a cada toque.",
    blocks: [
      { h: "A regra" },
      { p: "Cada seta sai na direção da ponta. Se houver algo nessa linha, ela não sai. Só a ponta importa: o corpo segue o próprio caminho, como uma cobra." },
      { h: "Sete dicas" },
      { steps: ["**Comece pela borda:** as setas que apontam para fora já estão livres.", "**Siga a ponta com os olhos** até o fim antes de tocar.", "**Esvazie um lado inteiro:** ele vira a saída do meio.", "**Ache a seta-chave,** aquela comprida que trava outras cinco.", "**Pense ao contrário:** quem está na frente da que eu quero tirar? E na frente dessa?", "**Não dá para estragar o tabuleiro:** uma seta que sai nunca fecha um caminho.", "**Guarde as dicas** para o fim, quando restam poucas setas."] },
      { h: "Um exemplo resolvido", id: "example" },
      { p: "É a fase \"Fish\" do [Arrow Puzzle](/products/arrow-puzzle), o nosso jogo. Os números mostram uma ordem que funciona: de 1 a 6 estão livres desde o começo e, quando a 2 sai, o lado direito abre para a 7, a 8 e a 9." },
      { h: "Por que as fases difíceis são difíceis" },
      { p: "Não é a quantidade de setas, é quão poucas estão livres no começo. Se travar, pare de contar setas e procure saídas. No nosso [guia de fases](/products/arrow-puzzle/levels) (em inglês) estão os 100 tabuleiros com a ordem." },
    ],
    faq: [
      { q: "Uma fase pode ficar sem solução?", a: "Não com a regra clássica. Cada seta que sai só deixa mais espaço." },
      { q: "Existe só uma solução?", a: "Não. Quase sempre há várias setas livres ao mesmo tempo, e a ordem é sua." },
    ],
  },
];

export const CLINKO_PT: ClinkoText = {
  ...base("pt"),
  title: "O que é o Clinko? App grátis de jogos com recompensas",
  heading: "O que é o Clinko e como funciona",
  description: "Clinko é um app grátis de jogos com recompensas para Android, feito pela AKgroupz. Jogos, moedas, diamantes, países e como conferir se é confiável.",
  short: "Clinko é um app grátis de recompensas para Android, criado pela AKgroupz. Você joga partidas curtas, junta moedas e escolhe entre as recompensas mostradas no app. Não se paga nada. É só para maiores de 18 anos.",
  blocks: [
    { h: "Quais jogos tem" },
    { list: ["**Spin & Win** e **Scratch Cards:** roleta e raspadinha; dão diamantes.", "**Daily Quiz:** perguntas de conhecimentos gerais contra o relógio.", "**Tic Tac Toe:** jogo da velha contra o computador, em três níveis.", "**Clinko Got Latent:** adivinhe um número escondido de 0 a 10.", "**Balloon Pop, Dice Roll e Flip the Coin:** rodadas de poucos segundos.", "**Future Games:** histórias divertidas, sem moedas."] },
    { h: "Moedas e diamantes" },
    { p: "As **moedas** vêm de jogos, bônus e tarefas e servem para as recompensas. Os **diamantes** abrem as rodadas de quase todos os jogos. Nenhum dos dois pode ser comprado." },
    { h: "Recompensas e países" },
    { p: "As recompensas abrem país por país, começando pela Índia. A aba **Rewards** mostra o que existe hoje no seu país e quantas moedas são necessárias: olhe antes de começar a juntar. O app está em inglês." },
    { h: "É confiável? Confira você mesmo" },
    { p: "Está no [Google Play](https://play.google.com/store/apps/details?id=com.clinko.app) como **com.clinko.app**, não pede depósito, tem [política de privacidade](/products/clinko/privacy-policy) e [termos](/products/clinko/terms-and-conditions) públicos (em inglês), e a conta [pode ser apagada](/products/clinko/account-deletion). Também é verdade que é um pequeno extra para o tempo livre, não um emprego." },
  ],
  faq: [
    { q: "O Clinko é grátis?", a: "Sim. Não há depósito nem nada para comprar. O app vive de anúncios." },
    { q: "Funciona com VPN?", a: "Não. Desligue antes de abrir o app." },
    { q: "Onde peço ajuda?", a: "Em Help & Support dentro do app ou em clinko.support@gmail.com. O suporte nunca pede senhas nem códigos." },
  ],
};
