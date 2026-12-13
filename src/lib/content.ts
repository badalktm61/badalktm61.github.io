import { getCollection, type CollectionEntry } from 'astro:content';

// Drafts show while running `npm run dev`, never on the live site.
const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getArticles() {
  return (await getCollection('articles', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getBooks() {
  return (await getCollection('books', visible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(entry: CollectionEntry<'articles'>) {
  const words = (entry.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
