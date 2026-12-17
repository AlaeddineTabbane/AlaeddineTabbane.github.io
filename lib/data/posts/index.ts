import { TAGS, type Post, type PostSummary, type PostText, type Tag } from './types';
import { post as whatActuallyNeedsATest } from './entries/what-actually-needs-a-test';
import { post as aiAssistedWorkflow } from './entries/ai-assisted-workflow';
import { post as playwrightEndToEndTesting } from './entries/playwright-end-to-end-testing';
import { post as reactNextNodeStack } from './entries/react-next-node-stack';
import { post as reactCodebaseGreenFlags } from './entries/react-codebase-green-flags';
import { post as stackConventions } from './entries/stack-conventions';
import { post as aiToolsHonestScorecard } from './entries/ai-tools-honest-scorecard';
import { post as nodeExpressApiMistakes } from './entries/node-express-api-mistakes';
import { post as typescriptEverywhere } from './entries/typescript-everywhere';
import { post as aiWorkflowStepByStep } from './entries/ai-workflow-step-by-step';
import { post as nextjs16MiddlewareToProxy } from './entries/nextjs-16-middleware-to-proxy';
import { post as stripeWebhooksPitfalls } from './entries/stripe-webhooks-pitfalls';
import { post as mcpServerInProduction } from './entries/mcp-server-in-production';
import { post as standardisingClaudeCodeInMyTeam } from './entries/standardising-claude-code-in-my-team';
import { post as reactStateWhenIUseWhat } from './entries/react-state-when-i-use-what';
import { post as howIReviewAPullRequest } from './entries/how-i-review-a-pull-request';
import { post as firstWeekOnAnUnfamiliarCodebase } from './entries/first-week-on-an-unfamiliar-codebase';
import { post as debuggingBugsYouCantReproduce } from './entries/debugging-bugs-you-cant-reproduce';
import { post as estimatingUnfamiliarWork } from './entries/estimating-unfamiliar-work';
import { post as questionsBeforeWritingCode } from './entries/questions-before-writing-code';

export * from './types';

export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/alaeddine-tabbane/';

const ALL: Post[] = [
  whatActuallyNeedsATest,
  aiAssistedWorkflow,
  playwrightEndToEndTesting,
  reactNextNodeStack,
  reactCodebaseGreenFlags,
  stackConventions,
  aiToolsHonestScorecard,
  nodeExpressApiMistakes,
  typescriptEverywhere,
  aiWorkflowStepByStep,
  nextjs16MiddlewareToProxy,
  stripeWebhooksPitfalls,
  mcpServerInProduction,
  standardisingClaudeCodeInMyTeam,
  reactStateWhenIUseWhat,
  howIReviewAPullRequest,
  firstWeekOnAnUnfamiliarCodebase,
  debuggingBugsYouCantReproduce,
  estimatingUnfamiliarWork,
  questionsBeforeWritingCode,
];

export const POSTS: Post[] = [...ALL].sort((a, b) => b.date.localeCompare(a.date));
export const POST_SLUGS: string[] = POSTS.map((p) => p.slug);

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function postSummaries(lang: 'en' | 'fr'): PostSummary[] {
  return POSTS.map((p) => ({ slug: p.slug, date: p.date, tags: p.tags, title: p[lang].title, excerpt: p[lang].excerpt }));
}

/** Plain text of a post, used for reading time and feeds. */
export function postPlainText(text: PostText): string {
  return text.body
    .map((b) => {
      if (b.type === 'point') return `${b.title} ${b.text}`;
      if (b.type === 'list') return [b.label ?? '', ...b.items.map((i) => `${i.lead ?? ''} ${i.text}`)].join(' ');
      return b.text;
    })
    .join(' ');
}

/** Reading time in whole minutes, at 220 words a minute, never under 1. */
export function readingMinutes(text: PostText): number {
  const words = postPlainText(text).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function isTag(v: string | null | undefined): v is Tag {
  return typeof v === 'string' && (TAGS as readonly string[]).includes(v);
}

export function postsByTag(tag: Tag | null): Post[] {
  return tag ? POSTS.filter((p) => p.tags.includes(tag)) : POSTS;
}

export function tagCounts(): Record<Tag, number> {
  const counts = Object.fromEntries(TAGS.map((t) => [t, 0])) as Record<Tag, number>;
  for (const p of POSTS) for (const t of p.tags) counts[t] += 1;
  return counts;
}
