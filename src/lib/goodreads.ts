// Reads the "currently reading" shelf from Goodreads when the site is built.
// The site rebuilds every day (see .github/workflows/deploy.yml), so the list
// stays up to date. If Goodreads can't be reached, the section is simply hidden.
import { GOODREADS } from '../consts';

export interface ReadingBook { title: string; author: string; cover: string; url: string }

let cache: Promise<ReadingBook[]> | null = null;

function decodeEntities(s: string) {
  return s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

async function load(): Promise<ReadingBook[]> {
  const url = `https://www.goodreads.com/review/custom_widget/${GOODREADS.userId}.currently-reading?num_books=12&order=d&shelf=currently-reading&sort=date_added`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) return [];
    const js = await res.text();
    const m = js.match(/var widget_code = '([\s\S]*?)'\n/);
    if (!m) return [];
    const html = m[1].replace(/\\"/g, '"').replace(/\\\//g, '/').replace(/\\n/g, '\n').replace(/\\'/g, "'");
    return html.split('gr_custom_each_container_').slice(1).flatMap((b) => {
      const title = b.match(/title="([^"]*)"/)?.[1];
      const author = b.match(/author\/show\/[^"]*">([^<]*)/)?.[1] ?? '';
      const img = b.match(/<img alt="[^"]*" border="0" src="([^"]*)"/)?.[1] ?? '';
      const link = b.match(/href="([^"]*)"/)?.[1] ?? GOODREADS.profile;
      if (!title) return [];
      return [{
        title: decodeEntities(title).replace(/\s*\([^)]*\)\s*$/, ''),
        author: decodeEntities(author),
        // Ask Goodreads for the full-size cover instead of the tiny thumbnail.
        cover: img.replace(/\._S[XY]\d+_\./, '.'),
        url: decodeEntities(link).replace(/[?&]utm_[^&]*/g, '').replace(/\?$/, ''),
      }];
    });
  } catch {
    return [];
  }
}

export function getCurrentlyReading() {
  return (cache ??= load());
}
