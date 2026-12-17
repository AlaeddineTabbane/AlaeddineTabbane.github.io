import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-assisted-workflow',
  date: '2026-06-07',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7469473010807402496/',
  originalLang: 'en',
  tags: ['ai'],
  en: {
    title: `How AI cut our delivery time by ~30% — and why it wasn't the code`,
    excerpt: `I cut my team's delivery time by ~30% using AI — but not the way most people think. The real win wasn't the code. It was everything around it.`,
    body: [
      { type: 'p', text: `I cut my team's delivery time by ~30% using AI — but not the way most people think.` },
      { type: 'p', text: `Everyone's talking about AI writing code. The real win wasn't the code. It was everything around it.` },
      { type: 'p', text: `Here's what actually moved the needle when I rolled Claude Code + Cursor into our daily workflow:` },
      {
        type: 'list',
        items: [
          { lead: `Prompting conventions, not vibes.`, text: `We standardized how we ask — context, constraints, examples — so output was consistent across the team, not a lottery.` },
          { lead: `AI-assisted code review.`, text: `A first pass before human review caught the boring stuff (edge cases, naming, missed tests) so engineers spent their time on architecture, not nitpicks.` },
          { lead: `Killing boilerplate.`, text: `Test scaffolding, TypeScript types, repetitive CRUD — generated in seconds, freeing hours for the hard 20%.` },
        ],
      },
      { type: 'p', text: `And where it's bad? Architecture decisions and debugging novel issues. AI confidently suggests wrong things — you still need engineers who know when to say no.` },
      { type: 'p', text: `The result: ~30% faster delivery, without dropping quality (we held 95% test coverage the whole time).` },
      { type: 'p', text: `AI didn't replace the team. It removed the friction so the team could do the work that matters.` },
    ],
  },
  fr: {
    title: `Comment l'IA a réduit nos délais de livraison d'environ 30 % — et pourquoi ce n'était pas le code`,
    excerpt: `J'ai réduit les délais de livraison de mon équipe d'environ 30 % grâce à l'IA, mais pas de la façon dont on l'imagine. Le vrai gain n'était pas le code, c'était tout ce qu'il y a autour.`,
    body: [
      { type: 'p', text: `J'ai réduit les délais de livraison de mon équipe d'environ 30 % grâce à l'IA, mais pas de la façon dont on l'imagine.` },
      { type: 'p', text: `Tout le monde parle de l'IA qui écrit du code. Le vrai gain n'était pas le code. C'était tout ce qu'il y a autour.` },
      { type: 'p', text: `Voici ce qui a vraiment fait la différence quand j'ai intégré Claude Code et Cursor à notre travail quotidien :` },
      {
        type: 'list',
        items: [
          { lead: `Des conventions de prompt, pas de l'intuition.`, text: `Nous avons standardisé notre façon de demander (contexte, contraintes, exemples) pour que le résultat soit cohérent dans toute l'équipe, et pas une loterie.` },
          { lead: `Une revue de code assistée par IA.`, text: `Un premier passage avant la revue humaine attrapait le travail ingrat (cas limites, nommage, tests oubliés), et les ingénieurs consacraient leur temps à l'architecture plutôt qu'aux détails.` },
          { lead: `La fin du code répétitif.`, text: `Squelettes de tests, types TypeScript, CRUD répétitif : générés en quelques secondes, ce qui libérait des heures pour les 20 % difficiles.` },
        ],
      },
      { type: 'p', text: `Et là où elle est mauvaise ? Les décisions d'architecture et le débogage de problèmes inédits. L'IA propose des choses fausses avec assurance ; il faut toujours des ingénieurs qui savent dire non.` },
      { type: 'p', text: `Résultat : une livraison environ 30 % plus rapide, sans baisse de qualité (nous avons gardé 95 % de couverture de tests tout du long).` },
      { type: 'p', text: `L'IA n'a pas remplacé l'équipe. Elle a supprimé les frictions pour que l'équipe puisse faire le travail qui compte.` },
    ],
  },
};
