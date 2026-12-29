import type { Guide, Lang } from "./types";

/* Spanish and Brazilian Portuguese. Same rules as in en.ts: Clinko is ours and we say so, no promised income, never that Clinko pays money for coins. */

export type ClinkoText = Omit<Guide, "slug" | "group">;
const day = { published: "2026-12-27", updated: "2026-12-27" };
const base = (lang: Lang) => ({ lang, ...day });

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
