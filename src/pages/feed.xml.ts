import rss from '@astrojs/rss';
import { getPosts } from '../data/posts';
import { site } from '../data/site';

export async function GET(ctx: { site: URL }) {
  const posts = await getPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: ctx.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/posts/${p.id}/` })),
  });
}
