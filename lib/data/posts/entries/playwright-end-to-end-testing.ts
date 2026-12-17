import type { Post } from '../types';

export const post: Post = {
  slug: 'playwright-end-to-end-testing',
  date: '2026-06-11',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7470835994100125697/',
  originalLang: 'en',
  tags: ['testing'],
  en: {
    title: `What running tests on every push actually changed`,
    excerpt: `"We don't have time to write tests" is how teams end up with no time at all.`,
    body: [
      { type: 'p', text: `"We don't have time to write tests" is how teams end up with no time at all.` },
      { type: 'p', text: `I've heard it on every team I've joined. Then we built a product where automated tests ran on every single push — and ended up at 95% coverage with E2E suites in CI. Here's what that actually changed, and what it cost.` },
      {
        type: 'list',
        label: `What it bought us`,
        items: [
          { lead: `Manual QA dropped by half.`, text: `The boring regression checks — login flows, forms, permissions — ran themselves on every push. Humans only tested what was genuinely new.` },
          { lead: `Refactoring stopped being scary.`, text: `With Playwright covering the critical user journeys end-to-end, "let's restructure this module" became a Tuesday task, not a risk assessment meeting.` },
          { lead: `Bugs surfaced in minutes, not in production.`, text: `The cost of a bug is a function of when you find it. CI finding it 5 minutes after the commit is the cheapest it will ever be.` },
        ],
      },
      {
        type: 'list',
        label: `What nobody tells you about high coverage`,
        items: [
          { lead: `Flaky tests will eat the whole benefit if you let them.`, text: `One unreliable E2E test and the team starts ignoring red pipelines. We treated a flaky test as a P1 bug — fix it or delete it, never "just re-run it."` },
          { lead: `95% coverage of the wrong things is worth less than 60% of the right things.`, text: `We prioritized user-critical paths (auth, payments, data sync) over chasing the number.` },
          { lead: `E2E tests are slow.`, text: `Keeping the suite fast enough that nobody is tempted to skip it is ongoing work, not a setup task.` },
        ],
      },
      { type: 'p', text: `The mindset shift that mattered: tests aren't something you do after the work. They're what makes the next piece of work fast.` },
      { type: 'p', text: `Honest question: what's your team's real relationship with tests — disciplined suite, "we have some, they're flaky," or none and shipping anyway? And if you could only keep ONE layer — unit, integration, or E2E — which one survives?` },
    ],
  },
  fr: {
    title: `Ce que des tests à chaque push ont vraiment changé`,
    excerpt: `« On n'a pas le temps d'écrire des tests », c'est comme ça que les équipes finissent par ne plus avoir de temps du tout.`,
    body: [
      { type: 'p', text: `« On n'a pas le temps d'écrire des tests », c'est comme ça que les équipes finissent par ne plus avoir de temps du tout.` },
      { type: 'p', text: `Je l'ai entendu dans chaque équipe que j'ai rejointe. Puis nous avons construit un produit où les tests automatisés tournaient à chaque push, et nous avons fini à 95 % de couverture avec des suites E2E dans la CI. Voici ce que ça a vraiment changé, et ce que ça a coûté.` },
      {
        type: 'list',
        label: `Ce que ça nous a apporté`,
        items: [
          { lead: `La QA manuelle a diminué de moitié.`, text: `Les vérifications de régression ingrates (connexion, formulaires, permissions) tournaient toutes seules à chaque push. Les humains ne testaient plus que ce qui était vraiment nouveau.` },
          { lead: `Refactorer a cessé de faire peur.`, text: `Avec Playwright qui couvrait de bout en bout les parcours utilisateurs critiques, « restructurons ce module » est devenu une tâche du mardi, pas une réunion d'évaluation des risques.` },
          { lead: `Les bugs apparaissaient en quelques minutes, pas en production.`, text: `Le coût d'un bug dépend du moment où on le trouve. Une CI qui le trouve 5 minutes après le commit, c'est le moins cher qu'il coûtera jamais.` },
        ],
      },
      {
        type: 'list',
        label: `Ce qu'on ne vous dit pas sur une couverture élevée`,
        items: [
          { lead: `Les tests instables mangent tout le bénéfice si on les laisse faire.`, text: `Un seul test E2E peu fiable, et l'équipe commence à ignorer les pipelines rouges. Nous traitions un test instable comme un bug P1 : on le corrige ou on le supprime, jamais « on relance ».` },
          { lead: `95 % de couverture sur les mauvaises choses vaut moins que 60 % sur les bonnes.`, text: `Nous avons donné la priorité aux parcours critiques pour l'utilisateur (authentification, paiements, synchronisation des données) plutôt qu'au chiffre.` },
          { lead: `Les tests E2E sont lents.`, text: `Garder la suite assez rapide pour que personne ne soit tenté de la sauter est un travail continu, pas une tâche de mise en place.` },
        ],
      },
      { type: 'p', text: `Le changement d'état d'esprit qui a compté : les tests ne sont pas quelque chose qu'on fait après le travail. Ce sont eux qui rendent le travail suivant rapide.` },
      { type: 'p', text: `Question honnête : quelle est la vraie relation de votre équipe avec les tests ? Une suite disciplinée, « on en a quelques-uns, ils sont instables », ou aucun et on livre quand même ? Et si vous ne pouviez garder qu'UNE couche (unitaire, intégration ou E2E), laquelle survivrait ?` },
    ],
  },
};
