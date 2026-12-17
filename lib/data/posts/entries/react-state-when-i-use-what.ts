import type { Post } from '../types';

export const post: Post = {
  slug: 'react-state-when-i-use-what',
  date: '2026-09-08',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7503134299978903552/',
  originalLang: 'en',
  tags: ['react'],
  en: {
    title: `React state: when I use what`,
    excerpt: `Most React state bugs I review aren't state bugs. They're one mistake wearing four different costumes: treating server data like local data.`,
    body: [
      { type: 'p', text: `Most React state bugs I review aren't state bugs. They're one mistake wearing four different costumes: treating server data like local data.` },
      { type: 'p', text: `Here's the ladder I actually climb, in order.` },
      { type: 'point', title: `1. useState — until it hurts.`, text: `One component owns it, nobody else needs it. That covers more cases than people expect. I don't reach for a library because an app "feels big enough" — I reach when passing props gets genuinely painful, and not one step before.` },
      { type: 'point', title: `2. Context — for things that rarely change.`, text: `Theme, locale, the current user. Context is a delivery mechanism, not a state manager: every consumer re-renders when the value changes. Put a fast-changing value in there and you've built a performance problem that's hard to see and harder to trace.` },
      { type: 'point', title: `3. Zustand — for client state that's actually shared.`, text: `UI state several unrelated parts of the app read and write: a wizard's progress, filters, a drawer. Small, no boilerplate, no provider wrapping. I use it at Navoy and I've never wanted the ceremony of Redux back for this kind of thing.` },
      { type: 'point', title: `4. TanStack Query — for anything that came from the server.`, text: `This is the one that changes how the whole app feels. Server data isn't state you own, it's a cache of someone else's state — it goes stale, it needs refetching, it can fail, two components can ask for it at once. Once that moved out of my "state management", most of my global state simply disappeared. A lot of Redux stores I've seen were just a hand-rolled, buggier version of this.` },
      { type: 'note', text: `The honest nuance: none of this is a rule. A three-screen app with useState everywhere and no libraries is a perfectly good app. The cost of the wrong abstraction is higher than the cost of a bit of prop drilling.` },
      { type: 'p', text: `The question was never "which state library". It's "who owns this data" — and the answer is usually not you.` },
      { type: 'p', text: `Where do you draw the line between useState and reaching for a library?` },
    ],
  },
  fr: {
    title: `L'état en React : quoi utiliser, et quand`,
    excerpt: `La plupart des bugs d'état React que je relis ne sont pas des bugs d'état. C'est une seule erreur sous quatre déguisements : traiter les données du serveur comme des données locales.`,
    body: [
      { type: 'p', text: `La plupart des bugs d'état React que je relis ne sont pas des bugs d'état. C'est une seule erreur sous quatre déguisements : traiter les données du serveur comme des données locales.` },
      { type: 'p', text: `Voici l'échelle que je gravis vraiment, dans l'ordre.` },
      { type: 'point', title: `1. useState, jusqu'à ce que ça fasse mal.`, text: `Un composant le possède, personne d'autre n'en a besoin. Ça couvre plus de cas qu'on ne le pense. Je ne prends pas une bibliothèque parce qu'une application « semble assez grande » ; je le fais quand faire descendre les props devient vraiment pénible, et pas une étape avant.` },
      { type: 'point', title: `2. Context, pour ce qui change rarement.`, text: `Le thème, la langue, l'utilisateur connecté. Context est un mécanisme de distribution, pas un gestionnaire d'état : chaque consommateur se re-rend quand la valeur change. Mettez-y une valeur qui change souvent et vous avez créé un problème de performance difficile à voir et encore plus difficile à retracer.` },
      { type: 'point', title: `3. Zustand, pour l'état client vraiment partagé.`, text: `L'état d'interface que plusieurs parties sans lien de l'application lisent et modifient : la progression d'un assistant, des filtres, un tiroir. Léger, sans code répétitif, sans provider à envelopper. Je l'utilise chez Navoy et je n'ai jamais regretté la cérémonie de Redux pour ce genre de besoin.` },
      { type: 'point', title: `4. TanStack Query, pour tout ce qui vient du serveur.`, text: `C'est celui qui change la sensation de toute l'application. Les données du serveur ne sont pas un état qui vous appartient, c'est un cache de l'état de quelqu'un d'autre : il devient obsolète, il faut le recharger, il peut échouer, deux composants peuvent le demander en même temps. Une fois sorti de ma « gestion d'état », l'essentiel de mon état global a tout simplement disparu. Beaucoup de stores Redux que j'ai vus n'étaient qu'une version artisanale et plus boguée de ça.` },
      { type: 'note', text: `La nuance honnête : rien de tout ça n'est une règle. Une application de trois écrans avec useState partout et aucune bibliothèque est une très bonne application. Le coût de la mauvaise abstraction est plus élevé que celui d'un peu de prop drilling.` },
      { type: 'p', text: `La question n'a jamais été « quelle bibliothèque d'état ». C'est « à qui appartiennent ces données », et la réponse est généralement : pas à vous.` },
      { type: 'p', text: `Où placez-vous la limite entre useState et le recours à une bibliothèque ?` },
    ],
  },
};
