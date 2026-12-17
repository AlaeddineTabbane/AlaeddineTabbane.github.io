import type { Post } from '../types';

export const post: Post = {
  slug: 'standardising-claude-code-in-my-team',
  date: '2026-09-03',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7501187296667394049/',
  originalLang: 'fr',
  tags: ['ai', 'practices'],
  en: {
    title: `I standardised Claude Code in my team: the part nobody talks about`,
    excerpt: `I standardised Claude Code in my team a year ago. We ship about 30% faster. Here's the part nobody talks about.`,
    body: [
      { type: 'p', text: `I standardised Claude Code in my team a year ago. We ship about 30% faster.` },
      { type: 'p', text: `Here's the part nobody talks about.` },
      { type: 'point', title: `1. The bottleneck didn't disappear, it moved.`, text: `We were producing code faster, so there was more code to review. My weeks didn't get lighter, they shifted: less writing, much more reviewing. The team didn't get faster at deciding, only at producing. If your review process was already the weak point, AI won't fix it — it will put it under pressure.` },
      { type: 'point', title: `2. The conventions worked, not the tool.`, text: `For the first three months, everyone prompted their own way and we got three different styles of code back. The gain only came once we wrote down our conventions: how to frame a request, what context to give, what we never delegate. The tool is the same for everyone. The agreement between us is what made the difference.` },
      { type: 'point', title: `3. My real worry is what this changes for a junior.`, text: `I learned by getting stuck. The three-hour block is where judgment gets built. When the answer arrives in twelve seconds, that step is skipped — and judgment can't be bought. I haven't solved this. I simply ask people to explain the code to me before merging it, and "the AI wrote it" has never been an acceptable answer in review.` },
      { type: 'note', text: `The honest nuance: none of this is an argument against these tools. I use them every day and I wouldn't go back. It's an argument that the gain isn't free — it's paid for in review discipline.` },
      { type: 'p', text: `The tool multiplies judgment. If there's no judgment, it multiplies the mess.` },
      { type: 'p', text: `Have you rolled out AI in a team? What surprised you?` },
    ],
  },
  fr: {
    title: `J'ai standardisé Claude Code dans mon équipe : la partie dont personne ne parle`,
    excerpt: `J'ai standardisé Claude Code dans mon équipe il y a un an. On livre environ 30 % plus vite. Voilà la partie dont personne ne parle.`,
    body: [
      { type: 'p', text: `J'ai standardisé Claude Code dans mon équipe il y a un an. On livre environ 30 % plus vite.` },
      { type: 'p', text: `Voilà la partie dont personne ne parle.` },
      { type: 'point', title: `1. Le goulot d'étranglement n'a pas disparu, il a déménagé.`, text: `On produisait du code plus vite, donc il y avait plus de code à relire. Mes semaines ne se sont pas allégées, elles se sont déplacées : moins d'écriture, beaucoup plus de revue. L'équipe n'est pas devenue plus rapide à décider, seulement à produire. Si votre processus de revue était déjà le point faible, l'IA ne va pas le réparer, elle va le mettre sous pression.` },
      { type: 'point', title: `2. Ce sont les conventions qui ont marché, pas l'outil.`, text: `Les trois premiers mois, chacun promptait à sa façon et on récupérait trois styles de code différents. Le gain n'est arrivé qu'une fois qu'on a écrit nos conventions : comment cadrer une demande, quoi donner comme contexte, ce qu'on ne délègue jamais. L'outil est le même pour tout le monde. C'est l'accord entre nous qui a fait la différence.` },
      { type: 'point', title: `3. Ma vraie inquiétude, c'est ce que ça change pour un junior.`, text: `J'ai appris en restant coincé. Le blocage de trois heures, c'est là que se construit le jugement. Quand la réponse arrive en douze secondes, cette étape saute, et le jugement, lui, ne s'achète pas. Je n'ai pas résolu ça. Je demande simplement à ce qu'on m'explique le code avant de le fusionner, et « l'IA l'a écrit » n'a jamais été une réponse acceptable en revue.` },
      { type: 'note', text: `La nuance honnête : rien de tout ça n'est un argument contre ces outils. Je les utilise tous les jours et je ne reviendrais pas en arrière. C'est un argument pour dire que le gain n'est pas gratuit, il se paie en discipline de revue.` },
      { type: 'p', text: `L'outil multiplie le jugement. S'il n'y a pas de jugement, il multiplie le désordre.` },
      { type: 'p', text: `Vous avez déployé l'IA dans une équipe ? Qu'est-ce qui vous a surpris ?` },
    ],
  },
};
