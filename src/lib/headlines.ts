import data from '@/content/headlines.json';
import { headlineFeeds, headlineTopics } from '@/data/headline-feeds.mjs';

/**
 * Headlines from public RSS feeds (Guy, 29 Nov 2026), written by scripts/fetch-headlines.mjs before
 * every build. Only the headline, a short plain-text excerpt, the source, the date and a link.
 */
export type HeadlineTopic = 'agentic' | 'crypto' | 'ai';

export type Headline = {
  title: string;
  link: string;
  /** ISO time. */
  date: string;
  excerpt: string;
  source: string;
  topics: HeadlineTopic[];
};

export type HeadlinesFile = {
  updatedAt: string;
  sources: { id: string; name: string; site: string; ok: boolean; lastOk: string | null; error?: string }[];
  items: Headline[];
};

export const headlines = data as HeadlinesFile;

/** Display names and sites, from the feed config. */
export const headlineSources: Record<string, { name: string; site: string }> = Object.fromEntries(
  headlineFeeds.map((f) => [f.id, { name: f.name, site: f.site }]),
);

/** The sources shown on the page: those enabled in the config. */
export const activeHeadlineSources = headlineFeeds.filter((f) => f.enabled !== false).map((f) => ({ id: f.id, name: f.name, site: f.site }));

export const headlineTopicTabs = headlineTopics as { id: HeadlineTopic; label: string }[];
