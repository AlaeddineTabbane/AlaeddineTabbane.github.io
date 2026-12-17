import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-workflow-step-by-step',
  date: '2026-07-30',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7488643282416324609/',
  originalLang: 'en',
  tags: ['ai'],
  en: {
    title: `My AI-assisted workflow, step by step`,
    excerpt: `Everyone says AI makes you faster. Far fewer show the actual workflow. Here's mine, step by step.`,
    body: [
      { type: 'p', text: `Everyone says AI makes you faster. Far fewer show the actual workflow. Here's mine, step by step — the loop that made a whole team faster, not just flashier.` },
      { type: 'point', title: `1. I start with a scoped prompt, not a wish.`, text: `Not "build the checkout." → "Add a service that takes this validated input, does X, returns this shape. Here are the existing patterns." Vague in, garbage out — every time.` },
      { type: 'point', title: `2. I let it draft, and I read every line.`, text: `The speed is real. So is the confident nonsense. I never merge code I haven't read and understood — if I can't explain it, it doesn't ship.` },
      { type: 'point', title: `3. I review it like a junior's pull request.`, text: `Great junior: fast, capable, occasionally very wrong about the thing that matters. Same posture. I check the edge cases it glossed over and the abstraction it picked.` },
      { type: 'point', title: `4. Tests before trust.`, text: `AI is genuinely good at first-draft tests. I use that — then tighten them around the paths users actually hit. The tests are what let me move fast without hoping.` },
      { type: 'point', title: `5. I own the result.`, text: `"The AI wrote it" is not a defense in a code review or an incident. My name's on the commit. That mindset is the whole game.` },
      { type: 'p', text: `Done this way, standardizing these tools across a 3-engineer team cut our delivery time by ~30% — not because we trusted the AI more, but because we reviewed it harder.` },
      { type: 'p', text: `The tool is a force multiplier for judgment. If the judgment isn't there, it just multiplies the mess.` },
      { type: 'p', text: `What's the one step in your AI workflow you'd never skip?` },
    ],
  },
  fr: {
    title: `Mon workflow assisté par IA, étape par étape`,
    excerpt: `Tout le monde dit que l'IA rend plus rapide. Bien moins de gens montrent le workflow réel. Voici le mien, étape par étape.`,
    body: [
      { type: 'p', text: `Tout le monde dit que l'IA rend plus rapide. Bien moins de gens montrent le workflow réel. Voici le mien, étape par étape : la boucle qui a rendu toute une équipe plus rapide, pas seulement plus impressionnante.` },
      { type: 'point', title: `1. Je commence par un prompt cadré, pas par un souhait.`, text: `Pas « construis le paiement ». → « Ajoute un service qui prend cette entrée validée, fait X, renvoie cette forme. Voici les patterns existants. » Flou en entrée, n'importe quoi en sortie, à chaque fois.` },
      { type: 'point', title: `2. Je la laisse écrire un premier jet, et je lis chaque ligne.`, text: `La vitesse est réelle. Les absurdités affirmées avec assurance aussi. Je ne fusionne jamais du code que je n'ai pas lu et compris ; si je ne peux pas l'expliquer, il n'est pas livré.` },
      { type: 'point', title: `3. Je le relis comme la pull request d'un junior.`, text: `Un excellent junior : rapide, compétent, parfois très à côté sur ce qui compte. Même posture. Je vérifie les cas limites qu'il a survolés et l'abstraction qu'il a choisie.` },
      { type: 'point', title: `4. Les tests avant la confiance.`, text: `L'IA est vraiment douée pour les premiers jets de tests. Je m'en sers, puis je les resserre autour des parcours que les utilisateurs empruntent vraiment. Ce sont les tests qui me permettent d'aller vite sans compter sur la chance.` },
      { type: 'point', title: `5. J'assume le résultat.`, text: `« C'est l'IA qui l'a écrit » n'est pas une défense en revue de code ni lors d'un incident. C'est mon nom sur le commit. Tout repose sur cet état d'esprit.` },
      { type: 'p', text: `Appliquée ainsi, la standardisation de ces outils dans une équipe de 3 ingénieurs a réduit nos délais de livraison d'environ 30 %, non pas parce que nous faisions davantage confiance à l'IA, mais parce que nous la relisions plus sévèrement.` },
      { type: 'p', text: `L'outil multiplie le jugement. S'il n'y a pas de jugement, il multiplie seulement le désordre.` },
      { type: 'p', text: `Quelle est l'étape de votre workflow IA que vous ne sauteriez jamais ?` },
    ],
  },
};
