import type { Post } from '../types';

export const post: Post = {
  slug: 'typescript-everywhere',
  date: '2026-07-28',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7487886875244888066/',
  originalLang: 'en',
  tags: ['typescript'],
  en: {
    title: `Where TypeScript actually earns its keep`,
    excerpt: `TypeScript gets sold as "fewer bugs." Honestly? That's not where it earned its keep for me.`,
    body: [
      { type: 'p', text: `TypeScript gets sold as "fewer bugs." Honestly? That's not where it earned its keep for me.` },
      { type: 'p', text: `The real wins were somewhere else:` },
      { type: 'point', title: `1. Shared types between frontend and backend.`, text: `One source of truth for what an API returns. The frontend stops guessing, stops defensively checking fields that "might" exist. Change the shape on the server and the client lights up red before anything ships. That single thing removes a whole category of "works on my machine."` },
      { type: 'point', title: `2. Refactors you're not afraid of.`, text: `Rename a field, change a function's signature, restructure a module, and the compiler hands you the exact list of everything you just broke. Big changes stop being scary bets and become mechanical. You refactor more because it costs less.` },
      { type: 'point', title: `3. The types are the documentation that can't go stale.`, text: `Comments lie. READMEs rot. Types are checked on every build, so they're always true. New devs read the signatures and know how to use the code, no archaeology required.` },
      {
        type: 'list',
        label: `Honest limits`,
        items: [
          { text: `A throwaway script doesn't need it. Match the tool to the stakes.` },
          { text: `You can over-engineer types into a puzzle nobody can read. If a type needs a comment to explain it, simplify.` },
        ],
      },
      { type: 'p', text: `Fewer bugs is a nice side effect. Confidence to change things is the real product.` },
      { type: 'p', text: `TS everywhere, or plain JS for the small stuff — where do you draw the line?` },
    ],
  },
  fr: {
    title: `Là où TypeScript rapporte vraiment`,
    excerpt: `On vend TypeScript comme « moins de bugs ». Honnêtement ? Ce n'est pas là qu'il a fait ses preuves pour moi.`,
    body: [
      { type: 'p', text: `On vend TypeScript comme « moins de bugs ». Honnêtement ? Ce n'est pas là qu'il a fait ses preuves pour moi.` },
      { type: 'p', text: `Les vrais gains étaient ailleurs :` },
      { type: 'point', title: `1. Des types partagés entre frontend et backend.`, text: `Une seule source de vérité pour ce que renvoie une API. Le frontend arrête de deviner, arrête de vérifier par précaution des champs qui « pourraient » exister. Changez la forme côté serveur et le client s'allume en rouge avant que quoi que ce soit ne soit livré. Rien que ça fait disparaître toute une catégorie de « ça marche sur ma machine ».` },
      { type: 'point', title: `2. Des refactorings qui ne font plus peur.`, text: `Renommez un champ, changez la signature d'une fonction, restructurez un module, et le compilateur vous donne la liste exacte de tout ce que vous venez de casser. Les gros changements cessent d'être des paris risqués et deviennent mécaniques. On refactore davantage parce que ça coûte moins cher.` },
      { type: 'point', title: `3. Les types sont une documentation qui ne se périme pas.`, text: `Les commentaires mentent. Les README pourrissent. Les types sont vérifiés à chaque build, donc toujours vrais. Les nouveaux développeurs lisent les signatures et savent comment utiliser le code, sans archéologie.` },
      {
        type: 'list',
        label: `Limites honnêtes`,
        items: [
          { text: `Un script jetable n'en a pas besoin. Adaptez l'outil à l'enjeu.` },
          { text: `On peut transformer les types en casse-tête illisible. Si un type a besoin d'un commentaire pour être compris, simplifiez-le.` },
        ],
      },
      { type: 'p', text: `Moins de bugs, c'est un effet secondaire agréable. La confiance pour changer les choses, c'est le vrai produit.` },
      { type: 'p', text: `TS partout, ou JS simple pour les petites choses : où placez-vous la limite ?` },
    ],
  },
};
