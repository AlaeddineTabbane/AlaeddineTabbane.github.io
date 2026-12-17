import type { Post } from '../types';

export const post: Post = {
  slug: 'mcp-server-in-production',
  date: '2026-08-25',
  linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7497933313358274561/',
  originalLang: 'en',
  tags: ['ai', 'node'],
  en: {
    title: `Running an MCP server in production: three things I got wrong first`,
    excerpt: `Everyone's writing about MCP. Far fewer have run one in production.`,
    body: [
      { type: 'p', text: `Everyone's writing about MCP. Far fewer have run one in production.` },
      { type: 'p', text: `I built and maintain the MCP server at Navoy — a NestJS service that exposes our travel APIs as typed tools our AI agents call. 10 tools, three external providers behind them, a year in production.` },
      { type: 'p', text: `Three things I got wrong first, in case they save you the detour:` },
      { type: 'point', title: `1. The tool description IS the API.`, text: `I wrote descriptions like documentation: what the tool does. Wrong audience. The model isn't reading to understand — it's reading to decide. The lift came from being prescriptive about when to call it, not just what it does. "Search hotels by city and dates" is a label. "Call this when the user has a destination and dates and needs availability" is a trigger.` },
      { type: 'point', title: `2. Scope your tools, and fail closed.`, text: `Not every caller should see every tool. I filter tools/list by scope — a narrowly scoped token never learns the other tools exist. And authentication fails closed in every environment, including dev. The version where dev was permissive is the version that eventually ships.` },
      { type: 'point', title: `3. Shape responses for a model, not a browser.`, text: `Our upstream APIs return everything. An agent doesn't need everything — it needs the fields that inform the next decision, and it pays for each token twice: once reading, once reasoning. Trimming payloads improved answers and cost. Same for errors: an error message isn't a log line, it's an instruction. "Invalid request" is a dead end. "No availability for those dates — try a wider range" is a retry.` },
      { type: 'note', text: `The honest limit: I build the tool layer agents consume, not the agents themselves. Those are a different service and a different problem.` },
      { type: 'p', text: `MCP is a small spec. The hard part isn't the protocol — it's designing an interface for a caller that reasons instead of reading docs.` },
      { type: 'p', text: `Building with MCP? What's surprised you?` },
    ],
  },
  fr: {
    title: `Un serveur MCP en production : trois choses que j'ai d'abord mal faites`,
    excerpt: `Tout le monde écrit sur MCP. Bien moins de gens en ont fait tourner un en production.`,
    body: [
      { type: 'p', text: `Tout le monde écrit sur MCP. Bien moins de gens en ont fait tourner un en production.` },
      { type: 'p', text: `J'ai construit et je maintiens le serveur MCP de Navoy, un service NestJS qui expose nos API de voyage sous forme d'outils typés appelés par nos agents IA. 10 outils, trois fournisseurs externes derrière, un an en production.` },
      { type: 'p', text: `Trois choses que j'ai d'abord mal faites, au cas où elles vous éviteraient le détour :` },
      { type: 'point', title: `1. La description de l'outil EST l'API.`, text: `J'écrivais les descriptions comme de la documentation : ce que fait l'outil. Mauvais public. Le modèle ne lit pas pour comprendre, il lit pour décider. Le gain est venu en étant prescriptif sur le moment où l'appeler, pas seulement sur ce qu'il fait. « Rechercher des hôtels par ville et par dates » est une étiquette. « Appelle cet outil quand l'utilisateur a une destination et des dates et a besoin des disponibilités » est un déclencheur.` },
      { type: 'point', title: `2. Limitez la portée de vos outils, et fermez par défaut.`, text: `Tous les appelants ne doivent pas voir tous les outils. Je filtre tools/list selon la portée : un jeton à portée étroite n'apprend jamais que les autres outils existent. Et l'authentification échoue en position fermée dans tous les environnements, y compris en dev. La version où le dev était permissif est celle qui finit par partir en production.` },
      { type: 'point', title: `3. Façonnez les réponses pour un modèle, pas pour un navigateur.`, text: `Nos API en amont renvoient tout. Un agent n'a pas besoin de tout : il a besoin des champs qui éclairent la décision suivante, et il paie chaque jeton deux fois, une fois en lisant, une fois en raisonnant. Alléger les réponses a amélioré les réponses et le coût. Pareil pour les erreurs : un message d'erreur n'est pas une ligne de log, c'est une instruction. « Requête invalide » est une impasse. « Aucune disponibilité à ces dates, essayez une plage plus large » est une nouvelle tentative.` },
      { type: 'note', text: `La limite honnête : je construis la couche d'outils que consomment les agents, pas les agents eux-mêmes. C'est un autre service et un autre problème.` },
      { type: 'p', text: `MCP est une petite spécification. La difficulté n'est pas le protocole, c'est de concevoir une interface pour un appelant qui raisonne au lieu de lire la documentation.` },
      { type: 'p', text: `Vous construisez avec MCP ? Qu'est-ce qui vous a surpris ?` },
    ],
  },
};
