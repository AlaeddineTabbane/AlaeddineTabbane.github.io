import type { Post } from '../types';

export const post: Post = {
  slug: 'react-codebase-green-flags',
  date: '2026-06-18',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7473340233913131008/',
  originalLang: 'en',
  tags: ['react', 'practices'],
  en: {
    title: `The three signals I check first in a React codebase`,
    excerpt: `I've joined teams where the React app "worked" — and still spent the first month afraid to touch anything.`,
    body: [
      { type: 'p', text: `I've joined teams where the React app "worked" — and still spent the first month afraid to touch anything.` },
      { type: 'p', text: `After 6+ years on React and Next.js, I don't need perfect architecture on day one. I need signals that the codebase won't fight every change. Here are the three I check first.` },
      { type: 'point', title: `1. I can find a feature in under a minute`, text: `Not a perfect folder tree — just consistent patterns. Pages, components, hooks, and API calls for the same feature live near each other (or follow the same rule everywhere). If every new screen is a treasure hunt, velocity dies quietly.` },
      { type: 'point', title: `2. Data fetching and state follow a rule — any rule`, text: `useEffect chains, random global state, and five ways to call the API on one screen — that's the smell. I look for one obvious pattern: React Query / Server Components / a thin service layer — whatever the team picked, applied consistently. Chaos here = bugs that only show up in production.` },
      { type: 'point', title: `3. Loading, error, and empty states exist on the paths that matter`, text: `Not every component needs a skeleton. But login, checkout, dashboards, anything that hits an API — if there's no loading or error UI, users will find the failure before you do. This tells me the team ships for real users, not just happy-path demos.` },
      {
        type: 'list',
        label: `What I don't treat as dealbreakers on their own`,
        items: [
          { text: `Not the latest React version or every new hook on day one` },
          { text: `A messy components/ folder from year one — refactor beats rewrite` },
          { text: `Opinions on CSS approach (Tailwind, CSS modules, styled-components) — consistency beats taste wars` },
        ],
      },
      { type: 'p', text: `The bar isn't "senior-engineer perfect." It's "can a new dev ship a safe change this week?"` },
      { type: 'p', text: `What's the first red flag you spot when you open a React repo — folder chaos, state spaghetti, or missing error handling? (Or something else entirely?)` },
    ],
  },
  fr: {
    title: `Les trois signaux que je vérifie en premier dans une base de code React`,
    excerpt: `J'ai rejoint des équipes où l'application React « marchait », et j'ai quand même passé le premier mois à avoir peur de toucher à quoi que ce soit.`,
    body: [
      { type: 'p', text: `J'ai rejoint des équipes où l'application React « marchait », et j'ai quand même passé le premier mois à avoir peur de toucher à quoi que ce soit.` },
      { type: 'p', text: `Après plus de 6 ans sur React et Next.js, je n'ai pas besoin d'une architecture parfaite dès le premier jour. J'ai besoin de signaux montrant que la base de code ne résistera pas à chaque changement. Voici les trois que je vérifie en premier.` },
      { type: 'point', title: `1. Je trouve une fonctionnalité en moins d'une minute`, text: `Pas une arborescence parfaite, simplement des patterns cohérents. Les pages, composants, hooks et appels API d'une même fonctionnalité vivent près les uns des autres (ou suivent la même règle partout). Si chaque nouvel écran est une chasse au trésor, la vélocité meurt en silence.` },
      { type: 'point', title: `2. Le chargement des données et l'état suivent une règle, n'importe laquelle`, text: `Des chaînes de useEffect, un état global désordonné et cinq façons d'appeler l'API sur un même écran : voilà le mauvais signe. Je cherche un pattern évident : React Query, Server Components ou une fine couche de services, peu importe ce que l'équipe a choisi, du moment que c'est appliqué partout. Le chaos ici, ce sont des bugs qui n'apparaissent qu'en production.` },
      { type: 'point', title: `3. Les états de chargement, d'erreur et vides existent sur les parcours qui comptent`, text: `Tous les composants n'ont pas besoin d'un squelette. Mais la connexion, le paiement, les tableaux de bord, tout ce qui appelle une API : s'il n'y a pas d'interface de chargement ou d'erreur, les utilisateurs trouveront la panne avant vous. Ça me dit que l'équipe livre pour de vrais utilisateurs, pas seulement pour des démos où tout se passe bien.` },
      {
        type: 'list',
        label: `Ce que je ne considère pas comme rédhibitoire en soi`,
        items: [
          { text: `Ne pas avoir la dernière version de React ni chaque nouveau hook dès le premier jour` },
          { text: `Un dossier components/ en désordre qui date de la première année : refactorer vaut mieux que réécrire` },
          { text: `Les préférences de CSS (Tailwind, CSS modules, styled-components) : la cohérence l'emporte sur les guerres de goût` },
        ],
      },
      { type: 'p', text: `La barre n'est pas « parfait selon un senior ». C'est « un nouveau développeur peut-il livrer un changement sûr cette semaine ? »` },
      { type: 'p', text: `Quel est le premier signal d'alarme que vous repérez en ouvrant un dépôt React : le chaos des dossiers, un état en spaghetti ou l'absence de gestion d'erreurs ? (Ou tout autre chose ?)` },
    ],
  },
};
