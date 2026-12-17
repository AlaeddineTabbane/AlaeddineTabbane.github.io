import type { Post } from '../types';

export const post: Post = {
  slug: 'stripe-webhooks-pitfalls',
  date: '2026-08-13',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7493666700282937346/',
  originalLang: 'fr',
  tags: ['node'],
  en: {
    title: `Stripe payments: three webhook pitfalls I didn't see coming`,
    excerpt: `Payments aren't "integrating Stripe." They're everything that happens afterwards.`,
    body: [
      { type: 'p', text: `Payments aren't "integrating Stripe." They're everything that happens afterwards.` },
      { type: 'p', text: `I built Navoy's payment service: the Stripe API, webhooks, reconciliation. Here are the three things I hadn't anticipated.` },
      { type: 'point', title: `1. The same event arrives more than once.`, text: `A webhook isn't a notification: it's a delivery promise, kept as many times as it takes. Without idempotency, an order gets created twice and a customer gets charged twice. The rule: every event carries an identifier, and processing must be safe to replay with no side effects.` },
      { type: 'point', title: `2. Arrival order isn't guaranteed.`, text: `I've seen a "payment confirmed" arrive after the "refund." If your logic assumes a sequence, it will eventually be wrong. You don't rebuild state from the order of the messages; you rebuild it from what each event asserts.` },
      { type: 'point', title: `3. A webhook always gets lost eventually.`, text: `Network, deployment, timeout: one day, the event doesn't arrive. That's where reconciliation becomes essential — a job that compares your state with the provider's and catches up on the differences. It isn't over-engineering; it's the only way to sleep at night.` },
      { type: 'note', text: `The nuance: on a product with three transactions a day, reconciliation can wait. On a product that really takes money, it's what saves you from having to explain to a customer where their money went.` },
      { type: 'p', text: `Payments are still the only place in the code where a bug is counted in euros, not in tickets.` },
      { type: 'p', text: `Do you handle webhooks in production? What surprised you?` },
    ],
  },
  fr: {
    title: `Paiements Stripe : trois pièges des webhooks que je n'avais pas vus venir`,
    excerpt: `Le paiement, ce n'est pas « intégrer Stripe ». C'est tout ce qui arrive après.`,
    body: [
      { type: 'p', text: `Le paiement, ce n'est pas « intégrer Stripe ». C'est tout ce qui arrive après.` },
      { type: 'p', text: `J'ai construit le service de paiement de Navoy : API Stripe, webhooks, réconciliation. Voici les trois choses que je n'avais pas anticipées.` },
      { type: 'point', title: `1. Le même événement arrive plusieurs fois.`, text: `Un webhook n'est pas une notification : c'est une promesse de livraison, tenue autant de fois qu'il le faut. Sans idempotence, une commande se crée en double et un client se retrouve débité deux fois. La règle : chaque événement porte un identifiant, et le traitement doit pouvoir être rejoué sans effet de bord.` },
      { type: 'point', title: `2. L'ordre d'arrivée n'est pas garanti.`, text: `J'ai vu un « paiement confirmé » arriver après le « remboursement ». Si votre logique suppose une séquence, elle finira par se tromper. On ne reconstruit pas un état à partir de l'ordre des messages, on le reconstruit à partir de ce que chaque événement affirme.` },
      { type: 'point', title: `3. Un webhook finit toujours par se perdre.`, text: `Réseau, déploiement, timeout : un jour, l'événement n'arrive pas. C'est là que la réconciliation devient indispensable, un traitement qui compare votre état à celui du fournisseur et rattrape les écarts. Ce n'est pas de la sur-ingénierie, c'est la seule façon de dormir.` },
      { type: 'note', text: `La nuance : sur un produit à trois transactions par jour, la réconciliation peut attendre. Sur un produit qui encaisse vraiment, c'est ce qui vous évite d'avoir à expliquer à un client où est passé son argent.` },
      { type: 'p', text: `Le paiement reste le seul endroit du code où un bug se compte en euros, pas en tickets.` },
      { type: 'p', text: `Vous gérez des webhooks en production ? Qu'est-ce qui vous a surpris ?` },
    ],
  },
};
