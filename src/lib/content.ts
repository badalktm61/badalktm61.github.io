import { readFileSync } from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';

// Drafts show while running `npm run dev`, never on the live site.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getArticles() {
  return (await getCollection('articles', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getBooks() {
  return (await getCollection('books', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getTestimonials() {
  return (await getCollection('testimonials', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(entry: CollectionEntry<'articles'>) {
  const words = (entry.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export type VideoInfo = { platform: 'youtube' | 'tiktok'; id: string; vertical: boolean };

// Works out the platform and video id from a pasted YouTube or TikTok link.
export function parseVideo(url: string): VideoInfo | null {
  const u = new URL(url);
  const host = u.hostname.replace(/^www\.|^m\./, '');
  if (host === 'youtu.be') return { platform: 'youtube', id: u.pathname.slice(1), vertical: false };
  if (host.endsWith('youtube.com')) {
    const shorts = u.pathname.match(/^\/shorts\/([\w-]+)/);
    if (shorts) return { platform: 'youtube', id: shorts[1], vertical: true };
    const embed = u.pathname.match(/^\/(?:embed|live)\/([\w-]+)/);
    const id = embed?.[1] ?? u.searchParams.get('v');
    return id ? { platform: 'youtube', id, vertical: false } : null;
  }
  if (host.endsWith('tiktok.com')) {
    const m = u.pathname.match(/\/video\/(\d+)/);
    return m ? { platform: 'tiktok', id: m[1], vertical: true } : null;
  }
  return null;
}

// View counts are saved by scripts/tiktok-thumbs.mjs before each build.
function tiktokViews(): Record<string, number> {
  try { return JSON.parse(readFileSync('src/data/tiktok-views.json', 'utf8')); } catch { return {}; }
}
export const TOP_TIKTOKS = 5;

// Podcasts and other wide videos, plus only the most-watched TikToks.
export async function getShowcaseVideos() {
  const views = tiktokViews();
  const videos = (await getVideos()).map((v) => ({ ...v, views: v.info.platform === 'tiktok' ? views[v.info.id] : undefined }));
  const wide = videos.filter((v) => !v.info.vertical);
  const shorts = videos
    .filter((v) => v.info.vertical)
    .sort((a, b) => (b.views ?? -1) - (a.views ?? -1))
    .slice(0, TOP_TIKTOKS);
  return { wide, shorts };
}

export async function getVideos() {
  const all = (await getCollection('videos', visible)).sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return all
    .map((entry) => ({ entry, info: parseVideo(entry.data.url) }))
    .filter((v): v is { entry: CollectionEntry<'videos'>; info: VideoInfo } => v.info !== null);
}
