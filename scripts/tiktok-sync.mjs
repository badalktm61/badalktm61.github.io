// Adds new TikTok videos to src/content/videos automatically.
// Reads TikTok's public creator embed for the account, skips photo (carousel)
// posts, and writes one entry per video that isn't on the site yet. Entries can
// then be edited in Pages CMS like any other video. To hide one, tick Draft
// rather than deleting it, or it will be added again on the next run.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const USER = 'badalbabubhattarai';
const DIR = 'src/content/videos';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';

const res = await fetch(`https://www.tiktok.com/embed/@${USER}`, { headers: { 'user-agent': UA } });
if (!res.ok) throw new Error(`TikTok embed HTTP ${res.status}`);
const page = await res.text();
const json = page.match(/<script id="__FRONTITY_CONNECT_STATE__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
if (!json) throw new Error('TikTok embed: video list not found');

const findList = (o) => {
  if (!o || typeof o !== 'object') return null;
  if (Array.isArray(o.videoList)) return o.videoList;
  for (const v of Object.values(o)) { const r = findList(v); if (r) return r; }
  return null;
};
const items = findList(JSON.parse(json)) ?? [];
// Photo posts come through without a playable video.
const videos = items.filter((v) => v.playAddr && v.width > 0 && !v.privateItem);

const files = (await readdir(DIR)).filter((f) => f.endsWith('.md'));
const known = new Set();
const names = new Set(files);
for (const f of files) {
  const id = (await readFile(join(DIR, f), 'utf8')).match(/\/video\/(\d+)/)?.[1];
  if (id) known.add(id);
}

const titleFrom = (desc) => {
  // First line or sentence of the caption, stopping at an emoji; hashtags removed.
  const text = desc.replace(/#\S+/g, '').trim();
  let t = text.split(/\n|[\p{Extended_Pictographic}]/u)[0].trim();
  const sentence = t.match(/^.+?[.?!](\s|$)/)?.[0].trim();
  if (sentence && sentence.length >= 20) t = sentence;
  t = t.replace(/\s+/g, ' ');
  if (t.length > 90) t = t.slice(0, 90).replace(/\s+\S*$/, '') + '…';
  return t || 'New video';
};
const slug = (t) => t.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') || 'video';

let added = 0;
for (const v of videos) {
  if (known.has(v.id)) continue;
  const title = titleFrom(v.desc ?? '');
  const date = new Date(Number(BigInt(v.id) >> 32n) * 1000).toISOString().slice(0, 10);
  let name = `${slug(title)}.md`;
  if (names.has(name)) name = `${slug(title)}-${v.id.slice(-6)}.md`;
  names.add(name);
  await writeFile(join(DIR, name), `---
# Added automatically from TikTok. Edit the title or level in Pages CMS if you like.
title: ${JSON.stringify(title)}
url: https://www.tiktok.com/@${USER}/video/${v.id}
date: ${date}
---
`);
  console.log(`added ${name}`);
  added++;
}
console.log(`${videos.length} videos in feed (${items.length - videos.length} photo posts skipped), ${added} new`);
