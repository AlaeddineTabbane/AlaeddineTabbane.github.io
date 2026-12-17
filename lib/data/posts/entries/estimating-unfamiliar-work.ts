import type { Post } from '../types';

export const post: Post = {
  slug: 'estimating-unfamiliar-work',
  date: '2026-09-29',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7510639131266420736/',
  originalLang: 'en',
  tags: ['practices'],
  en: {
    title: `How I estimate a task I've never done before`,
    excerpt: `Most bad estimates aren't bad math. They're a confident guess about the part of the task nobody has looked at yet.`,
    body: [
      { type: 'p', text: `Most bad estimates aren't bad math. They're a confident guess about the part of the task nobody has looked at yet.` },
      { type: 'p', text: `Here's how I estimate work I've never done before.` },
      { type: 'point', title: `1. Split it until every piece is something I've done before.`, text: `Most of a "new" task isn't new: a form, an endpoint, a migration, a test. The pieces I can't name are the real estimate — everything else is arithmetic.` },
      { type: 'point', title: `2. Find the unknown first, and try it.`, text: `Before committing to a number, I spend a few hours on the riskiest part: the unfamiliar API, the library nobody on the team has used, the data I haven't seen. Half a day of trying beats a week of guessing.` },
      { type: 'point', title: `3. Give a range, not a point.`, text: `"2 to 4 days" carries information that "3 days" hides: how unsure I am, and why. The width of the range is the honest part.` },
      { type: 'point', title: `4. Count the work around the work.`, text: `Code review, tests, deploy, the questions to the product side, the edge case that shows up on day two. It's rarely in the estimate. It's always in the calendar.` },
      { type: 'point', title: `5. Re-estimate out loud.`, text: `An estimate is a forecast, not a promise. The moment I learn something that changes it, the people depending on it hear it from me — not on the deadline.` },
      { type: 'note', text: `The honest nuance: the goal isn't accuracy. It's no surprises. A task that's late but that everyone saw coming a week ago is fine. A task that surprises everyone on the due date is the real failure.` },
      { type: 'p', text: `An estimate isn't a number. It's a list of what you don't know yet.` },
      { type: 'p', text: `How do you estimate work you've never done before?` },
    ],
  },
  fr: {
    title: `Comment j'estime une tâche que je n'ai jamais faite`,
    excerpt: `La plupart des mauvaises estimations ne sont pas des erreurs de calcul. Ce sont des suppositions faites avec assurance sur la partie de la tâche que personne n'a encore regardée.`,
    body: [
      { type: 'p', text: `La plupart des mauvaises estimations ne sont pas des erreurs de calcul. Ce sont des suppositions faites avec assurance sur la partie de la tâche que personne n'a encore regardée.` },
      { type: 'p', text: `Voici comment j'estime un travail que je n'ai jamais fait.` },
      { type: 'point', title: `1. Découper jusqu'à ce que chaque morceau soit quelque chose que j'ai déjà fait.`, text: `L'essentiel d'une tâche « nouvelle » n'est pas nouveau : un formulaire, un endpoint, une migration, un test. Les morceaux que je ne sais pas nommer sont la vraie estimation ; tout le reste, c'est de l'arithmétique.` },
      { type: 'point', title: `2. Trouver l'inconnu d'abord, et l'essayer.`, text: `Avant de m'engager sur un chiffre, je passe quelques heures sur la partie la plus risquée : l'API inconnue, la bibliothèque que personne dans l'équipe n'a utilisée, les données que je n'ai pas encore vues. Une demi-journée d'essai vaut mieux qu'une semaine de suppositions.` },
      { type: 'point', title: `3. Donner une fourchette, pas un chiffre.`, text: `« 2 à 4 jours » contient une information que « 3 jours » cache : à quel point je suis incertain, et pourquoi. La largeur de la fourchette, c'est la partie honnête.` },
      { type: 'point', title: `4. Compter le travail autour du travail.`, text: `La revue de code, les tests, le déploiement, les questions à l'équipe produit, le cas limite qui apparaît le deuxième jour. C'est rarement dans l'estimation. C'est toujours dans le calendrier.` },
      { type: 'point', title: `5. Réestimer à voix haute.`, text: `Une estimation est une prévision, pas une promesse. Dès que j'apprends quelque chose qui la change, les personnes qui en dépendent l'apprennent de moi, pas le jour de l'échéance.` },
      { type: 'note', text: `La nuance honnête : le but n'est pas la précision. C'est l'absence de surprise. Une tâche en retard que tout le monde a vue venir une semaine avant, ça va. Une tâche qui surprend tout le monde le jour de l'échéance, voilà le vrai échec.` },
      { type: 'p', text: `Une estimation n'est pas un chiffre. C'est la liste de ce qu'on ne sait pas encore.` },
      { type: 'p', text: `Comment estimez-vous un travail que vous n'avez jamais fait ?` },
    ],
  },
};
