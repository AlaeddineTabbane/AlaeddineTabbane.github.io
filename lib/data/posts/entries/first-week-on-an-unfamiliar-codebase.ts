import type { Post } from '../types';

export const post: Post = {
  slug: 'first-week-on-an-unfamiliar-codebase',
  date: '2026-09-15',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7505535988329418752/',
  originalLang: 'en',
  tags: ['practices'],
  en: {
    title: `What I do in my first week on an unfamiliar codebase`,
    excerpt: `Joining an existing codebase is a skill nobody teaches. You're expected to be productive in a system thousands of decisions deep, and none of those decisions are written down.`,
    body: [
      { type: 'p', text: `Joining an existing codebase is a skill nobody teaches. You're expected to be productive in a system thousands of decisions deep, and none of those decisions are written down.` },
      { type: 'p', text: `I've joined a lot of codebases — as an employee, as a subcontractor, as a tech lead. This is what I do in the first week.` },
      { type: 'point', title: `1. Run it before I read it.`, text: `Day one, I get it building and running locally. The setup is the most honest documentation there is: every step the README forgot is a place where the team's knowledge lives in someone's head.` },
      { type: 'point', title: `2. Follow one request, end to end.`, text: `I pick a single real user action and trace it from the button to the database and back. One vertical slice teaches more than reading every folder. This is also where AI tools genuinely earn their keep — "walk me through how this request flows" beats reading top to bottom, as long as I check the answer against the code.` },
      { type: 'point', title: `3. Read the tests before the code.`, text: `Tests show what the team thinks matters. The parts with no tests show what nobody wants to touch — and that's usually where the first bug report comes from.` },
      { type: 'point', title: `4. Read recent pull requests, not just the wiki.`, text: `The wiki says how the team wants to work. The last few weeks of merged PRs show how it actually works: what gets pushed back on in review, what gets merged without a comment.` },
      { type: 'point', title: `5. Ship something small in week one.`, text: `A typo fix, a missing validation, a flaky test. The change doesn't matter — going through the real review, CI and deploy once teaches the process faster than any onboarding doc.` },
      { type: 'note', text: `The honest nuance: don't refactor anything in week one. The strange code almost always has a reason you don't know yet — a customer, an incident, a constraint that never made it into a comment. Understand it first. Improve it in week three.` },
      { type: 'p', text: `The goal of the first week isn't to be productive. It's to find out where the real knowledge lives.` },
      { type: 'p', text: `What's the first thing you do when you join a new codebase?` },
    ],
  },
  fr: {
    title: `Ce que je fais pendant ma première semaine sur une base de code inconnue`,
    excerpt: `Rejoindre une base de code existante est une compétence que personne n'enseigne. On attend de vous que vous soyez productif dans un système construit sur des milliers de décisions, dont aucune n'est écrite.`,
    body: [
      { type: 'p', text: `Rejoindre une base de code existante est une compétence que personne n'enseigne. On attend de vous que vous soyez productif dans un système construit sur des milliers de décisions, dont aucune n'est écrite.` },
      { type: 'p', text: `J'ai rejoint beaucoup de bases de code, comme salarié, comme sous-traitant, comme tech lead. Voici ce que je fais la première semaine.` },
      { type: 'point', title: `1. Le lancer avant de le lire.`, text: `Dès le premier jour, je le fais compiler et tourner en local. L'installation est la documentation la plus honnête qui soit : chaque étape oubliée par le README est un endroit où le savoir de l'équipe vit dans la tête de quelqu'un.` },
      { type: 'point', title: `2. Suivre une requête de bout en bout.`, text: `Je choisis une seule action réelle d'un utilisateur et je la suis du bouton jusqu'à la base de données, puis retour. Une seule tranche verticale en apprend plus que la lecture de tous les dossiers. C'est aussi là que les outils d'IA sont vraiment utiles : « explique-moi comment cette requête circule » vaut mieux que tout lire de haut en bas, à condition de vérifier la réponse dans le code.` },
      { type: 'point', title: `3. Lire les tests avant le code.`, text: `Les tests montrent ce que l'équipe juge important. Les parties sans tests montrent ce que personne ne veut toucher, et c'est généralement de là que vient le premier rapport de bug.` },
      { type: 'point', title: `4. Lire les pull requests récentes, pas seulement le wiki.`, text: `Le wiki dit comment l'équipe veut travailler. Les PR fusionnées ces dernières semaines montrent comment elle travaille vraiment : ce qui est contesté en revue, ce qui est fusionné sans un commentaire.` },
      { type: 'point', title: `5. Livrer quelque chose de petit dès la première semaine.`, text: `Une faute de frappe corrigée, une validation manquante, un test instable. Le changement importe peu : passer une fois par la vraie revue, la CI et le déploiement apprend le processus plus vite que n'importe quel document d'intégration.` },
      { type: 'note', text: `La nuance honnête : ne refactorez rien la première semaine. Le code étrange a presque toujours une raison que vous ne connaissez pas encore : un client, un incident, une contrainte qui n'a jamais été écrite dans un commentaire. Comprenez-le d'abord. Améliorez-le la troisième semaine.` },
      { type: 'p', text: `Le but de la première semaine n'est pas d'être productif. C'est de découvrir où se trouve le vrai savoir.` },
      { type: 'p', text: `Quelle est la première chose que vous faites quand vous rejoignez une nouvelle base de code ?` },
    ],
  },
};
