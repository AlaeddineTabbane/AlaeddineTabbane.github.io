import type { Post } from '../types';

export const post: Post = {
  slug: 'questions-before-writing-code',
  date: '2026-10-01',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7511413238509768705/',
  originalLang: 'en',
  tags: ['practices'],
  en: {
    title: `The questions I ask before writing any code`,
    excerpt: `The most expensive code I've written wasn't buggy. It worked perfectly — for a problem nobody actually had.`,
    body: [
      { type: 'p', text: `The most expensive code I've written wasn't buggy. It worked perfectly — for a problem nobody actually had.` },
      { type: 'p', text: `So before I open the editor, I ask four questions.` },
      { type: 'point', title: `1. What problem does this solve, and for whom?`, text: `If I can't say it in one sentence without naming a technology, I don't understand the task yet. "Add a Redis cache" is a solution. "The dashboard takes eight seconds to load for every manager" is a problem.` },
      { type: 'point', title: `2. What does "done" look like?`, text: `A screen, a number, a test that passes. Without a clear finish line, a task keeps growing until someone stops it.` },
      { type: 'point', title: `3. What already exists?`, text: `Half the time there's a helper, a component or an endpoint that does most of it. Twenty minutes of reading beats two days of writing something the codebase already has.` },
      { type: 'point', title: `4. What's the smallest version a real user can touch?`, text: `Not the smallest version of the product — the smallest version of this change. Ship that, watch it get used, then decide what comes next.` },
      { type: 'note', text: `The honest nuance: this isn't a meeting or a document. For a small task it's five minutes in my head. The point is that the questions get asked before the code — not in code review, when changing direction costs ten times more.` },
      { type: 'p', text: `Writing code is the fast part. Knowing what to write is the job.` },
      { type: 'p', text: `What do you check before you start coding?` },
    ],
  },
  fr: {
    title: `Les questions que je me pose avant d'écrire la moindre ligne de code`,
    excerpt: `Le code le plus coûteux que j'ai écrit n'était pas bogué. Il fonctionnait parfaitement, pour un problème que personne n'avait réellement.`,
    body: [
      { type: 'p', text: `Le code le plus coûteux que j'ai écrit n'était pas bogué. Il fonctionnait parfaitement, pour un problème que personne n'avait réellement.` },
      { type: 'p', text: `Alors, avant d'ouvrir l'éditeur, je me pose quatre questions.` },
      { type: 'point', title: `1. Quel problème cela résout-il, et pour qui ?`, text: `Si je ne peux pas le dire en une phrase sans citer une technologie, c'est que je n'ai pas encore compris la tâche. « Ajouter un cache Redis » est une solution. « Le tableau de bord met huit secondes à charger pour chaque manager » est un problème.` },
      { type: 'point', title: `2. À quoi ressemble « terminé » ?`, text: `Un écran, un chiffre, un test qui passe. Sans ligne d'arrivée claire, une tâche continue de grossir jusqu'à ce que quelqu'un l'arrête.` },
      { type: 'point', title: `3. Qu'est-ce qui existe déjà ?`, text: `Une fois sur deux, il y a un helper, un composant ou un endpoint qui fait déjà l'essentiel. Vingt minutes de lecture valent mieux que deux jours à écrire quelque chose que la base de code contient déjà.` },
      { type: 'point', title: `4. Quelle est la plus petite version qu'un vrai utilisateur peut toucher ?`, text: `Pas la plus petite version du produit : la plus petite version de ce changement. Livrez-la, regardez-la être utilisée, puis décidez de la suite.` },
      { type: 'note', text: `La nuance honnête : ce n'est ni une réunion ni un document. Pour une petite tâche, c'est cinq minutes dans ma tête. L'important, c'est que les questions soient posées avant le code, pas en revue de code, quand changer de direction coûte dix fois plus cher.` },
      { type: 'p', text: `Écrire du code, c'est la partie rapide. Savoir quoi écrire, c'est le métier.` },
      { type: 'p', text: `Que vérifiez-vous avant de commencer à coder ?` },
    ],
  },
};
