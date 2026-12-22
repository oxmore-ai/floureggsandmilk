import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { picture } from '../../lib/art';

const COLORS: Record<string, string> = { butter: '#ffd02e', sky: '#a9dcf5', pink: '#ffb9cb', mint: '#b5e3c0', berry: '#c3c5f7', tomato: '#ff8b7b' };
const HOME = { kind: 'stack', toppings: ['syrup', 'butter'], batter: 'golden' };

/** Share images: 1200 × 900 PNGs of each recipe's illustration. */
export async function getStaticPaths() {
  const all = await getCollection('recipes');
  return [
    { params: { id: 'home' }, props: { art: HOME, color: 'butter' } },
    ...all.map((r) => ({ params: { id: r.id }, props: { art: r.data.art, color: r.data.color } })),
  ];
}
export const GET: APIRoute = async ({ props }) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="1200" height="900"><rect width="400" height="300" fill="${COLORS[props.color]}"/>${picture(props.art)}</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
