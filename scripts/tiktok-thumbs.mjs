// Downloads the cover image of every TikTok video listed in src/content/videos
// and records its view count in src/data/tiktok-views.json (used to show the
// most-watched TikToks)
// into public/images/videos/, so the site can show the original thumbnails.
// TikTok's own image links expire after a day or two, which is why the site
// keeps its own copy. Runs before each build; any failure just leaves the
// branded poster in place.
import { readdir, readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { join } from 'node:path';

const VIDEOS = 'src/content/videos';
const OUT = 'public/images/videos';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';

await mkdir(OUT, { recursive: true });
await mkdir('src/data', { recursive: true });
const views = {};
const files = (await readdir(VIDEOS)).filter((f) => /\.(md|ya?ml)$/.test(f));

for (const file of files) {
  const text = await readFile(join(VIDEOS, file), 'utf8');
  const url = text.match(/^url:\s*(\S+)/m)?.[1];
  const id = url?.match(/tiktok\.com\/.*\/video\/(\d+)/)?.[1];
  if (!id) continue;
  const dest = join(OUT, `tiktok-${id}.jpg`);
  // The video page carries the view count (and a cover, as a fallback).
  let page = '';
  try {
    page = await (await fetch(url, { headers: { 'user-agent': UA } })).text();
    const plays = page.match(/"stats":\{[^}]*"playCount":(\d+)/)?.[1];
    if (plays) views[id] = Number(plays);
  } catch {}
  try {
    // TikTok's oEmbed gives the cover directly; the video page is the fallback.
    let cover = null;
    try {
      const o = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`, { headers: { 'user-agent': UA } });
      if (o.ok) cover = (await o.json()).thumbnail_url ?? null;
    } catch {}
    if (!cover) {
      const raw = page.match(/"originCover":"([^"]+)"/)?.[1] ?? page.match(/"cover":"([^"]+)"/)?.[1];
      if (raw) cover = JSON.parse(`"${raw}"`);
    }
    if (!cover) throw new Error('no cover found');
    const img = await fetch(cover, { headers: { 'user-agent': UA, referer: 'https://www.tiktok.com/' } });
    if (!img.ok) throw new Error(`image HTTP ${img.status}`);
    await writeFile(dest, Buffer.from(await img.arrayBuffer()));
    console.log(`thumbnail saved: ${dest}`);
  } catch (e) {
    try { await access(dest); console.log(`kept existing thumbnail for ${id}`); }
    catch { console.warn(`no thumbnail for ${id}: ${e.message}`); }
  }
}

await writeFile('src/data/tiktok-views.json', JSON.stringify(views, null, 2));
console.log(`view counts saved for ${Object.keys(views).length} TikToks`);
