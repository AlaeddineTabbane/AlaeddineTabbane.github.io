import type { Post } from '../types';

export const post: Post = {
  slug: 'node-express-api-mistakes',
  date: '2026-07-21',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7485315963916316672/',
  originalLang: 'en',
  tags: ['node'],
  en: {
    title: `Three mistakes behind most Node API bugs`,
    excerpt: `Most of the Node API bugs I've reviewed come down to the same 3 mistakes. None of them are exotic — that's exactly why they keep shipping.`,
    body: [
      { type: 'p', text: `Most of the Node API bugs I've reviewed come down to the same 3 mistakes. None of them are exotic — that's exactly why they keep shipping.` },
      { type: 'point', title: `1. Business logic living inside the route handler.`, text: `The controller fetches, calculates, validates, and responds, all in one 80-line function. It works until requirements change, and then every route is a merge conflict.` },
      { type: 'list', items: [{ lead: `Fix:`, text: `controllers handle HTTP, services handle logic. A route should read like a table of contents: take the request, call a service, return the result.` }] },
      { type: 'point', title: `2. Trusting input because "the frontend already validates it."`, text: `The frontend is a suggestion, not a guarantee. Anyone can hit your endpoint directly.` },
      { type: 'list', items: [{ lead: `Fix:`, text: `validate at the edge, every time — shape, types, required fields — before the data touches your logic. Same rule whether it's a form or a partner integration.` }] },
      { type: 'point', title: `3. One catch-all that swallows every error the same way.`, text: `A 500 for everything means the client can't tell "you sent bad data" from "our database is down", and neither can you at 2am.` },
      { type: 'list', items: [{ lead: `Fix:`, text: `consistent, typed errors with the right status codes, logged with enough context to actually debug.` }] },
      { type: 'note', text: `The nuance: don't over-correct. A 3-endpoint internal tool doesn't need layers of abstraction. Match the structure to the size of the problem.` },
      { type: 'p', text: `Boring fundamentals, but they're the difference between an API you can extend and one you're scared to touch.` },
      { type: 'p', text: `Which of these have you shipped? I've done all three, the error-handling one more than once.` },
    ],
  },
  fr: {
    title: `Trois erreurs derrière la plupart des bugs d'API Node`,
    excerpt: `La plupart des bugs d'API Node que j'ai relus se ramènent aux 3 mêmes erreurs. Aucune n'est exotique, et c'est justement pour ça qu'elles continuent d'arriver en production.`,
    body: [
      { type: 'p', text: `La plupart des bugs d'API Node que j'ai relus se ramènent aux 3 mêmes erreurs. Aucune n'est exotique, et c'est justement pour ça qu'elles continuent d'arriver en production.` },
      { type: 'point', title: `1. La logique métier vit dans le handler de la route.`, text: `Le contrôleur récupère, calcule, valide et répond, le tout dans une seule fonction de 80 lignes. Ça marche jusqu'à ce que les besoins changent, et alors chaque route devient un conflit de fusion.` },
      { type: 'list', items: [{ lead: `Correctif :`, text: `les contrôleurs gèrent le HTTP, les services gèrent la logique. Une route devrait se lire comme une table des matières : recevoir la requête, appeler un service, renvoyer le résultat.` }] },
      { type: 'point', title: `2. Faire confiance aux entrées parce que « le frontend les valide déjà ».`, text: `Le frontend est une suggestion, pas une garantie. N'importe qui peut appeler votre endpoint directement.` },
      { type: 'list', items: [{ lead: `Correctif :`, text: `valider à l'entrée, à chaque fois (forme, types, champs obligatoires) avant que les données n'atteignent votre logique. Même règle qu'il s'agisse d'un formulaire ou d'une intégration partenaire.` }] },
      { type: 'point', title: `3. Un seul catch-all qui avale toutes les erreurs de la même façon.`, text: `Une 500 pour tout, c'est un client qui ne peut pas distinguer « vous avez envoyé des données invalides » de « notre base de données est en panne », et vous non plus à 2 h du matin.` },
      { type: 'list', items: [{ lead: `Correctif :`, text: `des erreurs cohérentes et typées, avec les bons codes de statut, journalisées avec assez de contexte pour pouvoir vraiment déboguer.` }] },
      { type: 'note', text: `La nuance : ne corrigez pas à l'excès. Un outil interne à 3 endpoints n'a pas besoin de couches d'abstraction. Adaptez la structure à la taille du problème.` },
      { type: 'p', text: `Des fondamentaux ennuyeux, mais c'est la différence entre une API qu'on peut faire évoluer et une API à laquelle on a peur de toucher.` },
      { type: 'p', text: `Lesquelles de ces erreurs avez-vous déjà livrées ? Je les ai faites toutes les trois, celle sur la gestion des erreurs plus d'une fois.` },
    ],
  },
};
