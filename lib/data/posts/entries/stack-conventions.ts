import type { Post } from '../types';

export const post: Post = {
  slug: 'stack-conventions',
  date: '2026-07-09',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7480894219470106624/',
  originalLang: 'en',
  tags: ['practices'],
  en: {
    title: `Three conventions that cut onboarding from weeks to days`,
    excerpt: `Onboarding a new dev to our codebase used to take weeks. We got it down to days.`,
    body: [
      { type: 'p', text: `Onboarding a new dev to our codebase used to take weeks. We got it down to days.` },
      { type: 'p', text: `The stack didn't change: React, Next.js, Node.js, same as always. What changed were the conventions around it. Boring, unglamorous rules that every repo follows without exception.` },
      { type: 'p', text: `The 3 that made the biggest difference:` },
      { type: 'point', title: `1. One folder structure — every project, no debate.`, text: `Same shape everywhere: features grouped by domain, not by file type. A dev who's seen one repo already knows where things live in the next one. Nobody burns a morning hunting for "where does this go?"` },
      { type: 'point', title: `2. Business logic never lives in a route or a component.`, text: `Controllers handle HTTP, components handle UI and both stay thin. The real logic sits in services you can read, test, and change without touching the plumbing. When requirements shift, you're editing one file, not ten.` },
      { type: 'point', title: `3. One source of truth for data shapes.`, text: `Shared TypeScript types (or schemas) between client and server. The frontend never guesses what the API returns, and a breaking change lights up at compile time instead of in a user's browser.` },
      {
        type: 'list',
        label: `Honest limits`,
        items: [
          { text: `Conventions only work if the whole team holds the line — one "I'll just do it my way" repo undoes the benefit.` },
          { text: `Too many rules is its own tax. Keep the list short enough that people actually remember it.` },
        ],
      },
      { type: 'p', text: `The tools get the headlines. The conventions do the work.` },
      { type: 'p', text: `One question: what's the ONE convention you'd make non-negotiable on every project? Genuinely curious what others swear by.` },
    ],
  },
  fr: {
    title: `Trois conventions qui ont fait passer l'intégration de semaines à jours`,
    excerpt: `Intégrer un nouveau développeur à notre base de code prenait des semaines. Nous sommes descendus à quelques jours.`,
    body: [
      { type: 'p', text: `Intégrer un nouveau développeur à notre base de code prenait des semaines. Nous sommes descendus à quelques jours.` },
      { type: 'p', text: `La stack n'a pas changé : React, Next.js, Node.js, comme toujours. Ce qui a changé, ce sont les conventions autour. Des règles ennuyeuses, sans éclat, que chaque dépôt suit sans exception.` },
      { type: 'p', text: `Les 3 qui ont fait la plus grande différence :` },
      { type: 'point', title: `1. Une seule structure de dossiers, pour chaque projet, sans débat.`, text: `La même forme partout : les fonctionnalités regroupées par domaine, pas par type de fichier. Un développeur qui a vu un dépôt sait déjà où se trouvent les choses dans le suivant. Personne ne perd une matinée à chercher « où est-ce que ça va ? »` },
      { type: 'point', title: `2. La logique métier ne vit jamais dans une route ni dans un composant.`, text: `Les contrôleurs gèrent le HTTP, les composants gèrent l'interface, et les deux restent fins. La vraie logique se trouve dans des services qu'on peut lire, tester et modifier sans toucher à la tuyauterie. Quand les besoins changent, on modifie un fichier, pas dix.` },
      { type: 'point', title: `3. Une seule source de vérité pour la forme des données.`, text: `Des types TypeScript (ou des schémas) partagés entre client et serveur. Le frontend ne devine jamais ce que renvoie l'API, et un changement cassant apparaît à la compilation plutôt que dans le navigateur d'un utilisateur.` },
      {
        type: 'list',
        label: `Limites honnêtes`,
        items: [
          { text: `Les conventions ne marchent que si toute l'équipe tient la ligne ; un seul dépôt « je fais à ma façon » annule le bénéfice.` },
          { text: `Trop de règles, c'est une taxe en soi. Gardez la liste assez courte pour que les gens s'en souviennent vraiment.` },
        ],
      },
      { type: 'p', text: `Les outils font les gros titres. Les conventions font le travail.` },
      { type: 'p', text: `Une question : quelle est LA convention que vous rendriez non négociable sur chaque projet ? Je suis sincèrement curieux de savoir ce que les autres ne lâchent jamais.` },
    ],
  },
};
