import { getCollection } from 'astro:content';

// drafts show up in `npm run dev` only. SHOW_DRAFTS=1 forces them into a build
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getPosts() {
  const all = await getCollection('posts', (p) => showDrafts || !p.data.draft);
  return all.sort((a, b) => +b.data.date - +a.data.date);
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readingTime = (body = '') =>
  Math.max(1, Math.round(body.split(/\s+/).length / 220));
