import type { Post } from '../types';

export const post: Post = {
  slug: 'what-actually-needs-a-test',
  date: '2026-09-24',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7508826720871985152/',
  originalLang: 'en',
  tags: ['testing'],
  en: {
    title: 'How I decide what actually needs a test',
    excerpt: 'Most test-coverage debates are about the wrong number. The question isn\'t "what percentage is tested" — it\'s "what breaks silently if this changes."',
    body: [
      { type: 'p', text: 'Most test-coverage debates are about the wrong number. The question isn\'t "what percentage is tested" — it\'s "what breaks silently if this changes."' },
      { type: 'p', text: 'Here\'s the heuristic I actually use.' },
      { type: 'point', title: '1. I test what can fail without anyone noticing.', text: 'A crash gets caught immediately — someone sees the error. The dangerous bugs are the ones that quietly return the wrong answer. That\'s what earns a test first.' },
      { type: 'point', title: '2. I test behavior, not implementation.', text: 'If I can refactor the internals and a passing test turns red for no functional reason, the test is testing the wrong thing. It should survive a rewrite and only fail when the actual behavior changes.' },
      { type: 'point', title: '3. The failure path gets as much attention as the happy path.', text: 'The empty list, the timeout, the duplicate submit, the permission that\'s missing. Almost nobody writes these first — and almost every real incident lives here.' },
      { type: 'point', title: '4. I ask "would this test have caught the last bug like it?"', text: 'Not "is there a test." A test that passes whether the code is right or wrong is decoration, not protection.' },
      { type: 'note', text: 'The honest nuance: 100% coverage isn\'t the goal, and chasing it produces exactly the decorative tests from point 4. A smaller set of tests that would actually fail on a real regression beats a large set that wouldn\'t.' },
      { type: 'p', text: 'The real question was never "how much is tested." It\'s "what would I actually notice if it broke."' },
      { type: 'p', text: 'What\'s your rule for deciding something needs a test?' },
    ],
  },
  fr: {
    title: 'Comment je décide de ce qui mérite vraiment un test',
    excerpt: 'La plupart des débats sur la couverture de tests portent sur le mauvais chiffre. La question n\'est pas « quel pourcentage est testé », mais « qu\'est-ce qui casse en silence si ce code change ».',
    body: [
      { type: 'p', text: 'La plupart des débats sur la couverture de tests portent sur le mauvais chiffre. La question n\'est pas « quel pourcentage est testé », mais « qu\'est-ce qui casse en silence si ce code change ».' },
      { type: 'p', text: 'Voici l\'heuristique que j\'utilise vraiment.' },
      { type: 'point', title: '1. Je teste ce qui peut échouer sans que personne ne s\'en aperçoive.', text: 'Un crash se remarque tout de suite : quelqu\'un voit l\'erreur. Les bugs dangereux sont ceux qui renvoient discrètement une mauvaise réponse. Ce sont eux qui méritent un test en premier.' },
      { type: 'point', title: '2. Je teste le comportement, pas l\'implémentation.', text: 'Si je peux refactorer l\'intérieur et qu\'un test qui passait devient rouge sans raison fonctionnelle, ce test vérifie la mauvaise chose. Il doit survivre à une réécriture et n\'échouer que lorsque le comportement réel change.' },
      { type: 'point', title: '3. Le chemin d\'erreur mérite autant d\'attention que le chemin nominal.', text: 'La liste vide, le timeout, la double soumission, la permission manquante. Presque personne ne les écrit en premier, et presque tous les vrais incidents se trouvent là.' },
      { type: 'point', title: '4. Je me demande : « ce test aurait-il attrapé le dernier bug de ce genre ? »', text: 'Pas « y a-t-il un test ». Un test qui passe que le code soit juste ou faux est de la décoration, pas une protection.' },
      { type: 'note', text: 'La nuance honnête : 100 % de couverture n\'est pas l\'objectif, et le poursuivre produit exactement les tests décoratifs du point 4. Un petit ensemble de tests qui échoueraient vraiment sur une vraie régression vaut mieux qu\'un grand ensemble qui n\'échouerait pas.' },
      { type: 'p', text: 'La vraie question n\'a jamais été « combien est testé ». C\'est « qu\'est-ce que je remarquerais vraiment si ça cassait ».' },
      { type: 'p', text: 'Quelle est votre règle pour décider que quelque chose mérite un test ?' },
    ],
  },
};
