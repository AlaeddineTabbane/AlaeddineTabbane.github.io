import type { Post } from '../types';

export const post: Post = {
  slug: 'how-i-review-a-pull-request',
  date: '2026-09-10',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7503799246060482560/',
  originalLang: 'en',
  tags: ['practices'],
  en: {
    title: `The order I review a pull request in`,
    excerpt: `Most code review comments are about the wrong things. Naming, formatting, a missing semicolon — the parts a linter could have caught.`,
    body: [
      { type: 'p', text: `Most code review comments are about the wrong things. Naming, formatting, a missing semicolon — the parts a linter could have caught.` },
      { type: 'p', text: `Here's the order I actually review a pull request in.` },
      { type: 'point', title: `1. Does it do what the ticket asked — and only that?`, text: `Before reading a single line, I check the scope. A PR that fixes the bug and also "tidies up" three unrelated files is really four PRs, and the risky change is usually hiding in the tidy-up.` },
      { type: 'point', title: `2. What happens when it fails?`, text: `The happy path is the part the author already tested. I go straight to the edges: the empty list, the timeout, the null that "can't happen", the second click on the submit button. That's where production bugs live.` },
      { type: 'point', title: `3. Where does the data come from — and is it trusted?`, text: `Anything crossing a boundary — user input, an API response, a query param — should be validated where it enters, not deep inside the logic. If I can't point to where that happens, that's my first comment.` },
      { type: 'point', title: `4. Would a test have caught this?`, text: `Not "is there a test". Would a test fail if this change were reverted? A test that passes either way is decoration.` },
      { type: 'point', title: `5. Will the next person understand it?`, text: `Naming and structure matter — but they come last, not first. By this point I know what the code does, so I can tell whether a name is misleading or just not how I'd have written it. Only the first one deserves a comment.` },
      { type: 'note', text: `The honest nuance: none of this works on a 2,000-line pull request. Past a certain size every review turns into "LGTM" — not because people are lazy, but because nobody can hold that much in their head. The cheapest review improvement is a smaller PR.` },
      { type: 'p', text: `If a tool can catch it, a human shouldn't be commenting on it. Save your reviews for what only a person can see.` },
      { type: 'p', text: `What's the first thing you look at when you open a pull request?` },
    ],
  },
  fr: {
    title: `L'ordre dans lequel je relis une pull request`,
    excerpt: `La plupart des commentaires de revue de code portent sur les mauvaises choses. Le nommage, la mise en forme, un point-virgule manquant : ce qu'un linter aurait pu attraper.`,
    body: [
      { type: 'p', text: `La plupart des commentaires de revue de code portent sur les mauvaises choses. Le nommage, la mise en forme, un point-virgule manquant : ce qu'un linter aurait pu attraper.` },
      { type: 'p', text: `Voici l'ordre dans lequel je relis vraiment une pull request.` },
      { type: 'point', title: `1. Fait-elle ce que demandait le ticket, et seulement ça ?`, text: `Avant de lire une seule ligne, je vérifie le périmètre. Une PR qui corrige le bug et qui « range un peu » trois fichiers sans rapport, ce sont en réalité quatre PR, et le changement risqué se cache généralement dans le rangement.` },
      { type: 'point', title: `2. Que se passe-t-il quand ça échoue ?`, text: `Le chemin nominal, c'est la partie que l'auteur a déjà testée. Je vais directement aux limites : la liste vide, le timeout, le null qui « ne peut pas arriver », le deuxième clic sur le bouton d'envoi. C'est là que vivent les bugs de production.` },
      { type: 'point', title: `3. D'où viennent les données, et sont-elles fiables ?`, text: `Tout ce qui franchit une frontière (saisie utilisateur, réponse d'API, paramètre d'URL) doit être validé à l'entrée, pas au fond de la logique. Si je ne peux pas montrer où ça se passe, c'est mon premier commentaire.` },
      { type: 'point', title: `4. Un test aurait-il attrapé ça ?`, text: `Pas « y a-t-il un test ». Un test échouerait-il si ce changement était annulé ? Un test qui passe dans les deux cas est de la décoration.` },
      { type: 'point', title: `5. La prochaine personne va-t-elle comprendre ?`, text: `Le nommage et la structure comptent, mais ils viennent en dernier, pas en premier. À ce stade, je sais ce que fait le code, donc je peux distinguer un nom trompeur d'un nom que je n'aurais simplement pas choisi. Seul le premier mérite un commentaire.` },
      { type: 'note', text: `La nuance honnête : rien de tout ça ne marche sur une pull request de 2 000 lignes. Au-delà d'une certaine taille, chaque revue se transforme en « LGTM », non pas parce que les gens sont paresseux, mais parce que personne ne peut garder autant de choses en tête. L'amélioration de revue la moins chère, c'est une PR plus petite.` },
      { type: 'p', text: `Si un outil peut l'attraper, un humain ne devrait pas le commenter. Gardez vos revues pour ce que seule une personne peut voir.` },
      { type: 'p', text: `Quelle est la première chose que vous regardez quand vous ouvrez une pull request ?` },
    ],
  },
};
