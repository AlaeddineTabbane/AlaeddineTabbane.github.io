import type { Post } from '../types';

export const post: Post = {
  slug: 'debugging-bugs-you-cant-reproduce',
  date: '2026-09-22',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7508079760078430208/',
  originalLang: 'en',
  tags: ['practices'],
  en: {
    title: `How I debug a bug I can't reproduce`,
    excerpt: `Most bugs labeled "can't reproduce" aren't random. Something is different — the environment, the data, or the timing — and the bug is actually 100% reproducible once that difference is found.`,
    body: [
      { type: 'p', text: `Most bugs labeled "can't reproduce" aren't random. Something is different — the environment, the data, or the timing — and the bug is actually 100% reproducible once that difference is found.` },
      { type: 'p', text: `Here's what I check, in order.` },
      { type: 'point', title: `1. Compare the environment before comparing the code.`, text: `Same browser? Same data? Same feature flags? Same user role? I've lost hours debugging "the code" when the real difference was a stale cache or a config value nobody mentioned.` },
      { type: 'point', title: `2. Ask what changed recently, not what looks wrong.`, text: `A bug that appears out of nowhere almost always has a recent cause — a deploy, a data migration, a dependency bump. Git log and the deploy history are often faster than reading the suspect function.` },
      { type: 'point', title: `3. Reproduce the state, not the click.`, text: `Most "unreproducible" bugs aren't about the sequence of actions — they're about a specific state: a record with a null field, a list with exactly one item, a token that's about to expire. Find the state and the click sequence stops mattering.` },
      { type: 'point', title: `4. If I genuinely can't reproduce it, I stop guessing and add logs.`, text: `Guessing and shipping a "fix" for a bug I haven't reproduced is how you get a bug that looks fixed and isn't. A few targeted log lines in production beat ten guesses in a code review.` },
      { type: 'note', text: `The honest nuance: sometimes the real fix isn't the bug itself — it's making the bug reproducible. A flaky test or a hard-to-trigger edge case is often worth fixing at the reproduction level, not just patching the symptom.` },
      { type: 'p', text: `The goal was never to fix it fast. It's to actually understand why it happened — otherwise it comes back with a different symptom.` },
      { type: 'p', text: `What's the worst non-reproducible bug you've ever chased?` },
    ],
  },
  fr: {
    title: `Comment je débogue un bug que je n'arrive pas à reproduire`,
    excerpt: `La plupart des bugs étiquetés « impossible à reproduire » ne sont pas aléatoires. Quelque chose est différent (l'environnement, les données ou le timing) et le bug est en réalité reproductible à 100 % une fois cette différence trouvée.`,
    body: [
      { type: 'p', text: `La plupart des bugs étiquetés « impossible à reproduire » ne sont pas aléatoires. Quelque chose est différent (l'environnement, les données ou le timing) et le bug est en réalité reproductible à 100 % une fois cette différence trouvée.` },
      { type: 'p', text: `Voici ce que je vérifie, dans l'ordre.` },
      { type: 'point', title: `1. Comparer l'environnement avant de comparer le code.`, text: `Même navigateur ? Mêmes données ? Mêmes feature flags ? Même rôle utilisateur ? J'ai perdu des heures à déboguer « le code » alors que la vraie différence était un cache périmé ou une valeur de configuration que personne n'avait mentionnée.` },
      { type: 'point', title: `2. Chercher ce qui a changé récemment, pas ce qui a l'air faux.`, text: `Un bug qui apparaît de nulle part a presque toujours une cause récente : un déploiement, une migration de données, une mise à jour de dépendance. Le git log et l'historique des déploiements sont souvent plus rapides que la lecture de la fonction suspecte.` },
      { type: 'point', title: `3. Reproduire l'état, pas le clic.`, text: `La plupart des bugs « non reproductibles » ne tiennent pas à la suite d'actions, mais à un état précis : un enregistrement avec un champ null, une liste avec exactement un élément, un jeton sur le point d'expirer. Trouvez l'état et la séquence de clics n'a plus d'importance.` },
      { type: 'point', title: `4. Si je n'arrive vraiment pas à le reproduire, j'arrête de deviner et j'ajoute des logs.`, text: `Deviner et livrer un « correctif » pour un bug que je n'ai pas reproduit, c'est le meilleur moyen d'obtenir un bug qui a l'air corrigé et qui ne l'est pas. Quelques lignes de log ciblées en production valent mieux que dix suppositions en revue de code.` },
      { type: 'note', text: `La nuance honnête : parfois, le vrai correctif n'est pas le bug lui-même, c'est de rendre le bug reproductible. Un test instable ou un cas limite difficile à déclencher mérite souvent d'être corrigé au niveau de la reproduction, pas seulement en masquant le symptôme.` },
      { type: 'p', text: `Le but n'a jamais été de le corriger vite. C'est de comprendre vraiment pourquoi il s'est produit, sinon il revient avec un autre symptôme.` },
      { type: 'p', text: `Quel est le pire bug non reproductible que vous ayez jamais traqué ?` },
    ],
  },
};
