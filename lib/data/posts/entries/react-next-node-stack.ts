import type { Post } from '../types';

export const post: Post = {
  slug: 'react-next-node-stack',
  date: '2026-06-15',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7472254943026941952/',
  originalLang: 'en',
  tags: ['react', 'node'],
  en: {
    title: `Why I keep coming back to React, Next.js and Node.js`,
    excerpt: `After 6+ years building products, I keep coming back to the same stack: React, Next.js, and Node.js. Not because it's trendy.`,
    body: [
      { type: 'p', text: `After 6+ years building products, I keep coming back to the same stack: React, Next.js, and Node.js.` },
      { type: 'p', text: `Not because it's trendy. Because it solves the problems most teams actually have — shipping fast, hiring without friction, and keeping one codebase sane as the product grows.` },
      {
        type: 'list',
        label: `Why it works in practice`,
        items: [
          { lead: `One language, full product.`, text: `TypeScript on the frontend and backend means your team isn't split into two worlds. A feature — UI, API, validation — can move end-to-end without handoffs.` },
          { lead: `Next.js handles the hard frontend defaults.`, text: `Routing, performance, SEO — things that used to need a separate setup — come built in. You spend time on the product, not plumbing.` },
          { lead: `Node.js is enough for most backends.`, text: `Express (or NestJS when the project needs more structure) covers APIs, auth, background jobs, and integrations without jumping to a second language.` },
          { lead: `Hiring is easier.`, text: `React + Node is the most common full-stack pairing in job posts for a reason — the talent pool is real.` },
        ],
      },
      {
        type: 'list',
        label: `Best practices that actually saved us time (not theory)`,
        items: [
          { lead: `TypeScript everywhere`, text: `— frontend, backend, shared types. Catches bugs at compile time instead of in a user's browser.` },
          { lead: `Thin API layer`, text: `— controllers handle HTTP; business logic lives in services. When requirements change, you're not rewriting routes.` },
          { lead: `One source of truth for data shapes`, text: `— share types or schemas between client and server so the frontend never guesses what the API returns.` },
          { lead: `Test the paths users actually hit`, text: `— login, checkout, core flows — not every helper function. Quality where it matters beats 100% coverage of trivia.` },
        ],
      },
      {
        type: 'list',
        label: `Honest limits`,
        items: [
          { text: `Not every problem needs Next.js. A simple internal tool might be fine with plain React + Vite.` },
          { text: `Node isn't the answer for heavy CPU work or every scale edge case — know when to reach for something else.` },
          { text: `"Full-stack in one person" only works with discipline. Without clear boundaries, you get a tangled monolith with a React face.` },
        ],
      },
      { type: 'p', text: `The stack isn't magic. Consistent conventions are. Same patterns in every repo → onboarding drops from weeks to days.` },
      { type: 'p', text: `Quick poll: if you had to pick ONE full-stack combo for a new product in 2026 — React + Next + Node, Django + React, Laravel, or something else? What tipped your choice?` },
    ],
  },
  fr: {
    title: `Pourquoi je reviens toujours à React, Next.js et Node.js`,
    excerpt: `Après plus de 6 ans à construire des produits, je reviens toujours à la même stack : React, Next.js et Node.js. Pas parce qu'elle est à la mode.`,
    body: [
      { type: 'p', text: `Après plus de 6 ans à construire des produits, je reviens toujours à la même stack : React, Next.js et Node.js.` },
      { type: 'p', text: `Pas parce qu'elle est à la mode. Parce qu'elle résout les problèmes que la plupart des équipes ont réellement : livrer vite, recruter sans friction, et garder une base de code saine à mesure que le produit grandit.` },
      {
        type: 'list',
        label: `Pourquoi ça marche en pratique`,
        items: [
          { lead: `Un seul langage pour tout le produit.`, text: `TypeScript côté frontend et côté backend, c'est une équipe qui n'est pas coupée en deux mondes. Une fonctionnalité (UI, API, validation) peut avancer de bout en bout sans passage de relais.` },
          { lead: `Next.js gère les réglages difficiles du frontend.`, text: `Routage, performance, SEO : ce qui demandait autrefois une configuration à part est intégré. Vous passez votre temps sur le produit, pas sur la tuyauterie.` },
          { lead: `Node.js suffit pour la plupart des backends.`, text: `Express (ou NestJS quand le projet a besoin de plus de structure) couvre les API, l'authentification, les tâches de fond et les intégrations sans passer à un second langage.` },
          { lead: `Le recrutement est plus facile.`, text: `React et Node sont le duo full-stack le plus courant dans les offres d'emploi, et ce n'est pas un hasard : le vivier de talents est réel.` },
        ],
      },
      {
        type: 'list',
        label: `Les bonnes pratiques qui nous ont vraiment fait gagner du temps (pas de la théorie)`,
        items: [
          { lead: `TypeScript partout`, text: `— frontend, backend, types partagés. Les bugs sont attrapés à la compilation plutôt que dans le navigateur d'un utilisateur.` },
          { lead: `Une couche API fine`, text: `— les contrôleurs gèrent le HTTP ; la logique métier vit dans des services. Quand les besoins changent, vous ne réécrivez pas les routes.` },
          { lead: `Une seule source de vérité pour la forme des données`, text: `— partagez les types ou les schémas entre client et serveur pour que le frontend n'ait jamais à deviner ce que renvoie l'API.` },
          { lead: `Tester les parcours que les utilisateurs empruntent vraiment`, text: `— connexion, paiement, flux principaux — pas chaque fonction utilitaire. De la qualité là où elle compte vaut mieux que 100 % de couverture sur des détails.` },
        ],
      },
      {
        type: 'list',
        label: `Limites honnêtes`,
        items: [
          { text: `Tous les problèmes n'ont pas besoin de Next.js. Un simple outil interne peut très bien se contenter de React et Vite.` },
          { text: `Node n'est pas la réponse pour les calculs lourds ni pour tous les cas limites de montée en charge ; il faut savoir quand choisir autre chose.` },
          { text: `« Full-stack à une seule personne » ne marche qu'avec de la discipline. Sans frontières claires, on obtient un monolithe emmêlé avec une façade React.` },
        ],
      },
      { type: 'p', text: `La stack n'a rien de magique. Des conventions cohérentes, si. Les mêmes patterns dans chaque dépôt → l'intégration passe de plusieurs semaines à quelques jours.` },
      { type: 'p', text: `Petit sondage : si vous deviez choisir UNE combinaison full-stack pour un nouveau produit en 2026 (React + Next + Node, Django + React, Laravel, ou autre chose), laquelle ? Qu'est-ce qui a fait pencher la balance ?` },
    ],
  },
};
