// link preview card for every post, made at build time
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';
import { getPosts } from '../../data/posts';
import { site } from '../../data/site';

const font = fs.readFileSync('src/assets/og-bold.ttf');

export async function getStaticPaths() {
  const posts = await getPosts();
  return [
    { params: { slug: 'home' }, props: { title: 'I train small models and debug large operating systems.' } },
    ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title } })),
  ];
}

const el = (style: object, children?: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
export async function GET({ props }: { props: { title: string } }) {
  const card = el({ width: 1200, height: 630, boxSizing: 'border-box', background: '#fbf0f0', color: '#211518', justifyContent: 'space-between', padding: '64px 72px 60px', flexDirection: 'column', fontFamily: 'Anek', position: 'relative', overflow: 'hidden' }, [
    el({ fontSize: props.title.length > 60 ? 82 : 98, lineHeight: 1.02, letterSpacing: -1, maxWidth: 1050 }, props.title),
    el({ fontSize: 36, color: '#a01c2b' }, site.name),
  ]);
  const svg = await satori(card as never, { width: 1200, height: 630, fonts: [{ name: 'Anek', data: font, weight: 700 }] });
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
}
