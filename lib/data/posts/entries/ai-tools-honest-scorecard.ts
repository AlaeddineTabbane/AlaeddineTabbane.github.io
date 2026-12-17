import type { Post } from '../types';

export const post: Post = {
  slug: 'ai-tools-honest-scorecard',
  date: '2026-07-16',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7483469281087705088/',
  originalLang: 'en',
  tags: ['ai'],
  en: {
    title: `A year of Claude Code and Cursor: the honest scorecard`,
    excerpt: `I've used Claude Code and Cursor every day for about a year. Here's the honest scorecard, not the hype.`,
    body: [
      { type: 'p', text: `I've used Claude Code and Cursor every day for about a year. Here's the honest scorecard, not the hype.` },
      {
        type: 'list',
        label: `Where AI genuinely saved me time`,
        items: [
          { lead: `Boilerplate and glue code`, text: `— the stuff you've written a hundred times. Gone in seconds.` },
          { lead: `Refactors across many files`, text: `— renaming, restructuring, moving patterns consistently through a codebase.` },
          { lead: `First-draft tests`, text: `— a solid starting point for unit and E2E specs that I then tighten.` },
          { lead: `Getting oriented in an unfamiliar codebase fast`, text: `— "explain how this flows" beats reading top-to-bottom.` },
        ],
      },
      {
        type: 'list',
        label: `Where it still falls down`,
        items: [
          { lead: `Architecture`, text: `— it'll confidently pick the wrong abstraction and never tell you it's unsure.` },
          { lead: `Subtle bugs`, text: `— it writes code that looks right and quietly fails on the edge case you didn't mention.` },
          { lead: `Your product`, text: `— it doesn't know your users, your constraints, or last quarter's decision about why you don't do it that way.` },
        ],
      },
      { type: 'p', text: `The teams winning with AI aren't the ones who trust it most, they're the ones who review it hardest. I standardized these tools across a team and delivery got ~30% faster, but only because we treated every AI output like a junior's pull request: fast, useful, and always reviewed before it shipped.` },
      { type: 'p', text: `Your turn: where has AI-assisted coding burned you, or genuinely saved you? What's the one task you'd never hand it?` },
    ],
  },
  fr: {
    title: `Un an de Claude Code et Cursor : le bilan honnête`,
    excerpt: `J'utilise Claude Code et Cursor tous les jours depuis environ un an. Voici le bilan honnête, sans le battage.`,
    body: [
      { type: 'p', text: `J'utilise Claude Code et Cursor tous les jours depuis environ un an. Voici le bilan honnête, sans le battage.` },
      {
        type: 'list',
        label: `Là où l'IA m'a vraiment fait gagner du temps`,
        items: [
          { lead: `Le code répétitif et le code de liaison`, text: `— ce qu'on a écrit cent fois. Réglé en quelques secondes.` },
          { lead: `Les refactorings sur de nombreux fichiers`, text: `— renommer, restructurer, propager un pattern de façon cohérente dans une base de code.` },
          { lead: `Les premiers jets de tests`, text: `— un bon point de départ pour des tests unitaires et E2E que je resserre ensuite.` },
          { lead: `S'orienter vite dans une base de code inconnue`, text: `— « explique-moi comment ça s'enchaîne » vaut mieux que tout lire de haut en bas.` },
        ],
      },
      {
        type: 'list',
        label: `Là où elle échoue encore`,
        items: [
          { lead: `L'architecture`, text: `— elle choisit avec assurance la mauvaise abstraction et ne vous dit jamais qu'elle hésite.` },
          { lead: `Les bugs subtils`, text: `— elle écrit du code qui a l'air juste et qui échoue discrètement sur le cas limite que vous n'avez pas mentionné.` },
          { lead: `Votre produit`, text: `— elle ne connaît ni vos utilisateurs, ni vos contraintes, ni la décision du trimestre dernier qui explique pourquoi on ne fait pas comme ça.` },
        ],
      },
      { type: 'p', text: `Les équipes qui réussissent avec l'IA ne sont pas celles qui lui font le plus confiance, ce sont celles qui la relisent le plus sévèrement. J'ai standardisé ces outils dans une équipe et la livraison est devenue environ 30 % plus rapide, mais seulement parce que nous traitions chaque production de l'IA comme la pull request d'un junior : rapide, utile, et toujours relue avant d'être livrée.` },
      { type: 'p', text: `À vous : où le code assisté par IA vous a-t-il brûlé, ou vraiment sauvé ? Quelle est la tâche que vous ne lui confieriez jamais ?` },
    ],
  },
};
