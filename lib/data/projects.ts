export interface ProjectMeta {
  slug: string;
  /** Shows the interactive MCP demo on the case study. */
  hasDemo?: boolean;
  /** Slug of an article about this project. */
  relatedPost?: string;
}

/** Order here is the order on the site. The dictionaries must list the same slugs in the same order. */
export const PROJECTS_META: ProjectMeta[] = [
  { slug: 'navoy', hasDemo: true, relatedPost: 'mcp-server-in-production' },
  { slug: 'trading-bot' },
  { slug: 'teleconsultation' },
];

export const PROJECT_SLUGS = PROJECTS_META.map((p) => p.slug);
export const getProjectMeta = (slug: string) => PROJECTS_META.find((p) => p.slug === slug);
