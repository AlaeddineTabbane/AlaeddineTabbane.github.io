import type { Post } from '../types';

export const post: Post = {
  slug: 'nextjs-16-middleware-to-proxy',
  date: '2026-08-06',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7491068937493880832/',
  originalLang: 'en',
  tags: ['react'],
  en: {
    title: `Next.js 16: middleware.ts is now proxy.ts`,
    excerpt: `If you upgrade to Next.js 16 and your middleware.ts stops doing what you expect — it wasn't deleted. It was renamed.`,
    body: [
      { type: 'p', text: `If you upgrade to Next.js 16 and your middleware.ts stops doing what you expect — it wasn't deleted. It was renamed.` },
      { type: 'p', text: `middleware.ts → proxy.ts. The exported function changes too: middleware → proxy. The logic inside stays exactly the same.` },
      { type: 'p', text: `Why the rename: "middleware" made everyone think of Express middleware — a step in a request chain inside your app. That's not what it is. It sits in front of your app, at the network boundary. "Proxy" says that out loud. proxy runs on the Node.js runtime; middleware.ts still works for Edge cases but is deprecated and going away.` },
      {
        type: 'list',
        label: `Three things worth knowing before you upgrade`,
        items: [
          { lead: `There's a codemod.`, text: `It renames the file and the function for you. Don't do it by hand.` },
          { lead: `Config flags renamed too.`, text: `skipMiddlewareUrlNormalize → skipProxyUrlNormalize. Easy to miss — it fails quietly.` },
          { lead: `Check your auth libraries.`, text: `Anything that shipped its own middleware.ts wiring (next-intl, auth helpers) needs its integration updated, not just the filename.` },
        ],
      },
      { type: 'p', text: `What actually lives in mine: about 200 lines running on every matched request at Navoy — reading the session cookie, checking token expiry, and redirecting before a page ever renders. That's the part people underestimate. It isn't a routing detail; it's the gate every request passes through. Naming it "proxy" makes that obvious to the next person reading the repo.` },
      { type: 'p', text: `Renames are boring. Renames that fix a wrong mental model are not.` },
      { type: 'p', text: `Upgraded to 16 yet — did anything catch you out?` },
    ],
  },
  fr: {
    title: `Next.js 16 : middleware.ts devient proxy.ts`,
    excerpt: `Si vous passez à Next.js 16 et que votre middleware.ts ne fait plus ce que vous attendez, il n'a pas été supprimé. Il a été renommé.`,
    body: [
      { type: 'p', text: `Si vous passez à Next.js 16 et que votre middleware.ts ne fait plus ce que vous attendez, il n'a pas été supprimé. Il a été renommé.` },
      { type: 'p', text: `middleware.ts → proxy.ts. La fonction exportée change aussi : middleware → proxy. La logique à l'intérieur reste exactement la même.` },
      { type: 'p', text: `Pourquoi ce renommage : « middleware » faisait penser à tout le monde au middleware d'Express, une étape dans une chaîne de requêtes à l'intérieur de l'application. Ce n'est pas ce qu'il est. Il se place devant l'application, à la frontière réseau. « Proxy » le dit clairement. proxy tourne sur le runtime Node.js ; middleware.ts fonctionne encore pour les cas Edge, mais il est déprécié et va disparaître.` },
      {
        type: 'list',
        label: `Trois choses à savoir avant de migrer`,
        items: [
          { lead: `Il existe un codemod.`, text: `Il renomme le fichier et la fonction pour vous. Ne le faites pas à la main.` },
          { lead: `Des options de configuration sont renommées aussi.`, text: `skipMiddlewareUrlNormalize → skipProxyUrlNormalize. Facile à rater, et l'échec est silencieux.` },
          { lead: `Vérifiez vos bibliothèques d'authentification.`, text: `Tout ce qui fournissait son propre câblage de middleware.ts (next-intl, helpers d'authentification) doit voir son intégration mise à jour, pas seulement le nom du fichier.` },
        ],
      },
      { type: 'p', text: `Ce qu'il y a vraiment dans le mien : environ 200 lignes exécutées sur chaque requête ciblée chez Navoy, qui lisent le cookie de session, vérifient l'expiration du jeton et redirigent avant même qu'une page ne s'affiche. C'est la partie que l'on sous-estime. Ce n'est pas un détail de routage ; c'est la porte par laquelle passe chaque requête. L'appeler « proxy » rend ça évident pour la prochaine personne qui lira le dépôt.` },
      { type: 'p', text: `Les renommages sont ennuyeux. Ceux qui corrigent un mauvais modèle mental ne le sont pas.` },
      { type: 'p', text: `Déjà passé à la 16 ? Quelque chose vous a-t-il surpris ?` },
    ],
  },
};
