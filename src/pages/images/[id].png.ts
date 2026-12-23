import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { picture } from '../../lib/art';

const COLORS: Record<string, string> = { butter: '#ffd02e', sky: '#a9dcf5', pink: '#ffb9cb', mint: '#b5e3c0', berry: '#c3c5f7', tomato: '#ff8b7b' };
const HOME = { kind: 'stack', toppings: ['syrup', 'butter'], batter: 'golden' };

/** The three shapes Google asks for in recipe results; 16x9 is also the share image. */
const SHAPES: Record<string, [box: string, width: number, height: number]> = {
  '1x1': ['0 -50 400 400', 1200, 1200], '4x3': ['0 0 400 300', 1200, 900], '16x9': ['-66.7 0 533.4 300', 1200, 675],
};

export async function getStaticPaths() {
  const pictures = [{ id: 'home', art: HOME, color: 'butter' }, ...(await getCollection('recipes')).map((r) => ({ id: r.id, art: r.data.art, color: r.data.color }))];
  return [
    { params: { id: 'logo' }, props: { art: HOME, color: 'butter', shape: SHAPES['1x1'] } },
    ...pictures.flatMap(({ id, ...props }) => Object.entries(SHAPES).map(([name, shape]) => ({ params: { id: `${id}-${name}` }, props: { ...props, shape } }))),
  ];
}
export const GET: APIRoute = async ({ props }) => {
  const [box, width, height] = props.shape;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${width}" height="${height}"><rect x="-100" y="-100" width="700" height="600" fill="${COLORS[props.color]}"/>${picture(props.art)}</svg>`;
  const png = await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
