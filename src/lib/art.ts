/** Every picture on the site is drawn here, so a new recipe gets artwork from its front matter. */
export interface Art { kind: string; toppings: string[]; batter: string }

const BATTER: Record<string, { side: string; rim: string; top: string; dark: string }> = {
  golden: { side: '#ffdf94', rim: '#f3b04a', top: '#d9822b', dark: '#b8611a' },
  chocolate: { side: '#8a5036', rim: '#6d3a26', top: '#4f2619', dark: '#35160e' },
  oat: { side: '#f2d6a2', rim: '#d9a35a', top: '#b97a3a', dark: '#93592a' },
};
type C = (typeof BATTER)[string];

const el = (cx: number, cy: number, rx: number, ry: number, fill: string, more = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;

const plate = (cx = 200, cy = 236, rx = 168) =>
  el(cx + 8, cy + 20, rx, rx * 0.25, '#1d1a4a', 'opacity=".16"') +
  el(cx, cy + 7, rx, rx * 0.25, '#b9cdea') + el(cx, cy, rx, rx * 0.25, '#fff') +
  el(cx, cy, rx * 0.93, rx * 0.22, 'none', 'stroke="#3f62d6" stroke-width="3"') +
  el(cx, cy + 2, rx * 0.72, rx * 0.165, '#e3ebf8');

function cake(cx: number, y: number, rx: number, h: number, c: C): string {
  const ry = rx * 0.25, t = y - h, sx = cx + rx * 0.42, sy = ry * 0.907;
  return `<path d="M${cx - rx} ${t}C${cx - rx - 7} ${t + h * 0.4} ${cx - rx - 5} ${y} ${cx - rx + 3} ${y}A${rx - 3} ${ry} 0 0 0 ${cx + rx - 3} ${y}C${cx + rx + 5} ${y} ${cx + rx + 7} ${t + h * 0.4} ${cx + rx} ${t}Z" fill="${c.side}"/>` +
    `<path d="M${sx} ${t + sy}V${y + sy}A${rx - 3} ${ry} 0 0 0 ${cx + rx - 3} ${y}C${cx + rx + 5} ${y} ${cx + rx + 7} ${t + h * 0.4} ${cx + rx} ${t}A${rx} ${ry} 0 0 1 ${sx} ${t + sy}Z" fill="${c.top}" opacity=".32"/>` +
    `<path d="M${cx - rx + 3} ${y}A${rx - 3} ${ry} 0 0 0 ${cx + rx - 3} ${y}" fill="none" stroke="${c.dark}" stroke-width="4" stroke-linecap="round"/>` +
    el(cx, t, rx, ry, c.rim) + el(cx, t, rx * 0.93, ry * 0.87, c.top) +
    `<path d="M${cx - rx * 0.78} ${t - ry * 0.25}A${rx * 0.82} ${ry * 0.74} 0 0 1 ${cx - rx * 0.05} ${t - ry * 0.72}" fill="none" stroke="${c.rim}" stroke-width="4" stroke-linecap="round"/>`;
}

function syrup(cx: number, y: number, rx: number, drips: [number, number][]): string {
  const ry = rx * 0.25, a = '#8c3a0c', hi = '#d8792c';
  const lines = drips.map(([f, len]) => {
    const x = cx + f * rx, top = y + ry * Math.sqrt(1 - f * f) - 9;
    return `<path d="M${x} ${top}v${len}" stroke="${a}" stroke-width="20" stroke-linecap="round"/><path d="M${x - 4} ${top + 8}v${len - 10}" stroke="${hi}" stroke-width="4" stroke-linecap="round"/>`;
  }).join('');
  return el(cx, y, rx, ry, a) + lines +
    `<path d="M${cx - rx * 0.76} ${y - 2}A${rx * 0.78} ${ry * 0.7} 0 0 1 ${cx - rx * 0.1} ${y - ry * 0.7}" fill="none" stroke="${hi}" stroke-width="5" stroke-linecap="round"/>`;
}

const butter = (x: number, y: number) =>
  el(x + 3, y + 13, 42, 11, '#5f2407', 'opacity=".35"') +
  `<path d="M${x - 34} ${y - 8}L${x + 2} ${y + 4}V${y + 20}L${x - 34} ${y + 7}Z" fill="#ffe98a"/><path d="M${x + 2} ${y + 4}L${x + 36} ${y - 9}V${y + 6}L${x + 2} ${y + 20}Z" fill="#efc13a"/><path d="M${x - 34} ${y - 8}L${x} ${y - 20}L${x + 36} ${y - 9}L${x + 2} ${y + 4}Z" fill="#fff6bf"/>`;

const berry = (x: number, y: number, r = 13) =>
  el(x + 2, y + r * 0.8, r, r * 0.4, '#1d1a4a', 'opacity=".3"') + el(x, y, r, r, '#3a3f9f') +
  `<path d="M${x + r * 0.5} ${y - r * 0.86}A${r} ${r} 0 1 1 ${x - r * 0.6} ${y + r * 0.8}A${r * 1.2} ${r * 1.2} 0 0 0 ${x + r * 0.5} ${y - r * 0.86}Z" fill="#282a78"/>` +
  el(x - r * 0.1, y - r * 0.4, r * 0.38, r * 0.24, '#1d1a4a') + el(x - r * 0.5, y - r * 0.1, r * 0.14, r * 0.26, '#8d95e8');

const cherry = (x: number, y: number, r = 15) =>
  `<path d="M${x} ${y - r + 3}q4 -26 22 -34" fill="none" stroke="#4d7a2c" stroke-width="4" stroke-linecap="round"/>` +
  el(x, y, r, r * 0.95, '#c4173a') +
  `<path d="M${x + r * 0.5} ${y - r * 0.8}A${r} ${r} 0 1 1 ${x - r * 0.6} ${y + r * 0.76}A${r * 1.2} ${r * 1.2} 0 0 0 ${x + r * 0.5} ${y - r * 0.8}Z" fill="#8f0d2b"/>` +
  el(x - r * 0.45, y - r * 0.3, 3, 5, '#ff9bb0');

const strawberry = (x: number, y: number) =>
  `<path d="M${x - 19} ${y - 8}C${x - 20} ${y + 10} ${x - 6} ${y + 22} ${x} ${y + 24}C${x + 6} ${y + 22} ${x + 20} ${y + 10} ${x + 19} ${y - 8}C${x + 10} ${y - 18} ${x - 10} ${y - 18} ${x - 19} ${y - 8}Z" fill="#ec2f4b"/><path d="M${x + 6} ${y - 14}C${x + 10} ${y + 4} ${x + 6} ${y + 18} ${x} ${y + 24}C${x + 6} ${y + 22} ${x + 20} ${y + 10} ${x + 19} ${y - 8}Z" fill="#b9153a"/>` +
  `<path d="M${x - 15} ${y - 12}L${x - 4} ${y - 5}L${x} ${y - 24}L${x + 4} ${y - 5}L${x + 15} ${y - 12}L${x} ${y - 17}Z" fill="#4d8a2c"/>` +
  [[-8, 2], [0, 10], [7, 1], [-1, 0]].map(([a, b]) => el(x + a, y + b, 1.6, 2.4, '#ffe08a')).join('');

const banana = (x: number, y: number) =>
  el(x, y + 6, 23, 10, '#d9a531') + el(x, y, 23, 10, '#fff3bd') + el(x, y, 9, 3.5, '#f0d67c') +
  [-4, 0, 4].map((d) => el(x + d, y, 1.2, 1.2, '#8a6420')).join('');

const lemon = (x: number, y: number) =>
  `<path d="M${x - 32} ${y}A32 30 0 0 0 ${x + 32} ${y}Z" fill="#f7c400"/><path d="M${x - 27} ${y}A27 25 0 0 0 ${x + 27} ${y}Z" fill="#fffbe0"/>` +
  `<path d="M${x - 23} ${y + 1}A23 21 0 0 0 ${x - 13} ${y + 17}L${x - 2} ${y + 1}Z" fill="#ffe14d"/><path d="M${x - 10} ${y + 19}A23 21 0 0 0 ${x + 10} ${y + 19}L${x} ${y + 3}Z" fill="#ffe14d"/><path d="M${x + 13} ${y + 17}A23 21 0 0 0 ${x + 23} ${y + 1}H${x + 2}Z" fill="#ffd21f"/>`;

const kernels = (cx: number, y: number) =>
  [[-70, 4], [-44, -10], [-30, 9], [-8, -13], [6, 12], [24, -6], [44, 8], [62, -5]].map(([a, b]) =>
    el(cx + a, y + b, 9, 6, '#ffcf1f') + el(cx + a - 2, y + b - 2, 3, 1.6, '#fff3a6')).join('') +
  [[-54, 8], [-14, 2], [14, 0], [36, -14], [54, 14]].map(([a, b]) =>
    `<circle cx="${cx + a}" cy="${y + b}" r="5" fill="none" stroke="#4f9a34" stroke-width="3.5"/>`).join('');

function sugar(cx: number, y: number, rx: number): string {
  let s = '';
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4, r = Math.sqrt(i / 26) * rx;
    s += el(+(cx + Math.cos(a) * r).toFixed(1), +(y + Math.sin(a) * r * 0.24).toFixed(1), 2.6, 1.8, '#fff');
  }
  return s;
}

function crown(cx: number, y: number, t: string[]): string {
  let s = '';
  if (t.includes('corn')) s += kernels(cx, y);
  if (t.includes('banana')) s += banana(cx - 34, y - 6) + banana(cx + 30, y - 9) + banana(cx - 2, y + 4);
  if (t.includes('butter')) s += butter(cx, y - 8);
  if (t.includes('blueberries')) s += berry(cx - 24, y - 12) + berry(cx + 26, y - 13) + berry(cx, y - 26, 14) + berry(cx + 3, y - 4) + berry(cx - 50, y);
  if (t.includes('cherries')) s += cherry(cx - 24, y - 10) + cherry(cx + 22, y - 12) + cherry(cx - 1, y - 2);
  if (t.includes('strawberries')) s += strawberry(cx - 22, y - 18) + strawberry(cx + 20, y - 16);
  return s;
}

const JITTER = [0, 7, -6, 4, -5, 6, -3, 3];
export function stack(cx: number, base: number, rx: number, n: number, art: Art, h = 24): string {
  const c = BATTER[art.batter], t = art.toppings;
  let s = el(cx + 12, base + 6, rx + 8, rx * 0.26, '#1d1a4a', 'opacity=".22"');
  for (let i = 0; i < n; i++) s += cake(cx + JITTER[i % 8], base - i * (h + 1), rx - (i % 3) * 2, h, c);
  const top = base - n * (h + 1) + 1, tx = cx + JITTER[(n - 1) % 8];
  if (t.includes('syrup')) s += syrup(tx, top, rx * 0.8, [[-0.78, 44], [-0.36, 78], [0.12, 40], [0.5, 92], [0.84, 50]]);
  return s + crown(tx, top, t);
}

function folded(art: Art): string {
  const fan = (x: number, y: number, r: number) =>
    `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0L-62 74Q0 104 62 74Z" fill="#7a3d10" opacity=".25" transform="translate(5 7)"/><path d="M0 0L-62 74Q0 104 62 74Z" fill="#f3b04a"/><path d="M0 0L-62 67Q0 96 62 67Z" fill="#ffd98a"/><path d="M0 0L18 86Q42 82 62 67Z" fill="#f0b355"/>` +
    [[-20, 45, 8, 5], [4, 66, 10, 5], [-34, 66, 6, 4], [26, 58, 7, 5], [2, 32, 5, 4]].map(([a, b, w, h]) => el(a, b, w, h, '#c9761f')).join('') + '</g>';
  return plate() + fan(126, 150, 12) + fan(196, 142, 0) + fan(262, 152, -12) + sugar(196, 205, 92) +
    (art.toppings.includes('lemon') ? lemon(298, 222) : '');
}

function skillet(art: Art): string {
  return el(200, 252, 158, 46, '#1d1a4a', 'opacity=".2"') +
    `<path d="M322 208L392 190Q402 200 394 210L328 232Z" fill="#2a2a3c"/><path d="M50 205C50 250 90 268 200 268S350 250 350 205Z" fill="#2a2a3c"/>` + el(200, 205, 150, 46, '#42425a') + el(200, 206, 141, 41, '#1c1c2b') +
    `<path d="M70 205C54 178 66 150 96 158C104 128 142 134 158 144C176 118 218 124 230 142C254 122 292 134 300 158C332 152 344 182 330 206C310 246 92 248 70 205Z" fill="#d9822b"/><path d="M80 200C68 180 76 162 100 168C110 142 142 146 158 155C178 132 214 136 228 153C252 136 284 146 294 167C320 164 330 184 320 200C296 232 104 232 80 200Z" fill="#f9bf57"/><path d="M106 194C106 176 150 168 202 168S296 176 296 194S250 220 200 220S106 212 106 194Z" fill="#ffe3a0"/>` +
    sugar(200, 192, 86) + (art.toppings.includes('strawberries') ? strawberry(164, 184) + strawberry(206, 192) + strawberry(244, 182) : '') +
    (art.toppings.includes('lemon') ? lemon(196, 186) : '');
}

const galette = () => plate(200, 226, 172) +
  `<path d="M200 150L334 208L206 266L68 210Z" fill="#1d1a4a" opacity=".18"/><path d="M200 142L332 200L204 258L70 202Z" fill="#8a5a32"/><path d="M200 160L292 200L204 240L108 201Z" fill="#ffd75e"/>` +
  `<path d="M124 200Q150 178 176 192T236 184T284 200L204 236Z" fill="#f58a95"/>` +
  `<path d="M200 142L252 165Q200 184 148 165ZM332 200L280 223Q250 200 280 177ZM204 258L152 236Q204 216 256 235ZM70 202L122 179Q150 202 120 224Z" fill="#a8713f"/><path d="M332 200L280 223Q258 208 268 190ZM204 258L152 236Q200 222 256 235Z" fill="#70431f"/>` +
  `<path d="M150 200C146 184 176 176 200 180C226 174 256 186 250 202C254 218 222 224 200 220C176 226 152 216 150 200Z" fill="#fff"/>` + el(202, 200, 25, 15, '#f59a0c') + el(202, 197, 24, 14, '#ffb81f') + el(194, 192, 7, 3, '#ffe9a6') +
  [[166, 194], [232, 208], [222, 188], [176, 212]].map(([x, y]) => el(x, y, 2, 1.5, '#1d1a4a')).join('');

function torn(art: Art): string {
  const chunk = (x: number, y: number, r: number, k = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-34 -6L-20 -24L18 -26L36 -8L30 18L-6 26L-32 14Z" fill="#ffdf94"/><path d="M-34 -6L-20 -24L18 -26L36 -8L4 4Z" fill="#d9822b"/><path d="M4 4L36 -8L30 18L-6 26Z" fill="#f0b355"/></g>`;
  return plate() + chunk(108, 214, -8) + chunk(292, 214, 10) + chunk(162, 226, 6, 1.1) + chunk(232, 228, -5, 1.1) + chunk(136, 184, 14) + chunk(262, 186, -14) + chunk(200, 190, 3, 1.15) + chunk(170, 156, -10) + chunk(230, 154, 12) + chunk(200, 130, -3, 0.95) +
    sugar(200, 160, 62) + sugar(200, 206, 116) + crown(200, 124, art.toppings);
}

function bites(art: Art): string {
  const b = (x: number, y: number) => el(x + 3, y + 8, 31, 18, '#7a3d10', 'opacity=".28"') + el(x, y + 5, 31, 18, '#ffdf94') + el(x, y - 1, 31, 17, '#f3b04a') + el(x, y - 2, 25, 13, '#d9822b') + el(x - 9, y - 7, 8, 3, '#f3b04a');
  const rows: [number, number[]][] = [[204, [116, 172, 230, 286]], [224, [92, 146, 202, 258, 310]], [244, [142, 200, 258]], [186, [148, 204, 258]], [170, [176, 230]]];
  return plate() + rows.map(([y, xs]) => xs.map((x) => b(x, y)).join('')).join('') + sugar(200, 204, 110) + crown(204, 160, art.toppings);
}

/** A dog bowl. Deliberately plain: no sugar or syrup. */
function bowl(): string {
  const c = BATTER.oat;
  const bone = '<path d="M168 218a10 10 0 1 0-13 11a10 10 0 1 0 13 11H232a10 10 0 1 0 13-11a10 10 0 1 0-13-11Z" fill="#fff"/>';
  return el(210, 268, 156, 24, '#1d1a4a', 'opacity=".2"') + el(200, 178, 124, 30, '#8f0d2b') +
    cake(142, 178, 46, 13, c) + cake(258, 178, 46, 13, c) + cake(200, 188, 48, 13, c) + cake(168, 160, 46, 13, c) + cake(234, 160, 46, 13, c) + cake(202, 141, 46, 13, c) +
    `<path d="M76 178A124 30 0 0 0 324 178L346 256Q346 276 200 276T54 256Z" fill="#ec2f4b"/><path d="M262 204Q306 197 324 178L346 256Q346 270 280 274Z" fill="#b9153a"/>` +
    '<path d="M76 178A124 30 0 0 0 324 178" fill="none" stroke="#ff8fa0" stroke-width="6" stroke-linecap="round"/>' + `<g transform="translate(0 10)">${bone}</g>`;
}

function souffle(art: Art): string {
  const c = { side: '#fff0bf', rim: '#f7c56a', top: '#e39a40', dark: '#e0a14a' };
  return plate() + el(212, 240, 124, 26, '#1d1a4a', 'opacity=".16"') + cake(136, 230, 70, 50, c) + cake(268, 232, 70, 50, c) + cake(202, 174, 72, 52, c) +
    sugar(202, 121, 56) + crown(202, 118, art.toppings);
}

/** Inner SVG for a 400 × 300 picture. */
export function picture(art: Art): string {
  switch (art.kind) {
    case 'folded': return folded(art);
    case 'skillet': return skillet(art);
    case 'galette': return galette();
    case 'torn': return torn(art);
    case 'bites': return bites(art);
    case 'bowl': return bowl();
    case 'souffle': return souffle(art);
    default: return plate() + stack(200, 234, 108, art.toppings.includes('corn') ? 4 : 5, art);
  }
}

const flour = (word: string) => `<g transform="translate(20 214)"><path d="M10 326L196 326L214 338L22 338Z" fill="#1d1a4a" opacity=".2"/><path d="M14 40C-2 120 0 250 8 326Q100 340 196 326C206 250 206 120 190 40Z" fill="#fff"/><path d="M150 38C166 130 164 250 152 332Q176 330 196 326C206 250 206 120 190 40Z" fill="#cfdcf3"/><path d="M14 40L4 4Q30 14 52 2Q78 14 102 2Q128 14 150 2Q174 14 200 4L190 40Q102 56 14 40Z" fill="#e6eefb"/><path d="M14 40Q102 56 190 40" fill="none" stroke="#ec2f4b" stroke-width="7"/><path d="M5 118Q102 134 199 118V244Q102 260 4 244Z" fill="#ec2f4b"/><path d="M158 124Q180 122 199 118V244Q180 249 158 251Z" fill="#b9153a"/><text x="88" y="203" text-anchor="middle" font-family="Caprasimo,Georgia,serif" font-size="${word.length > 5 ? 43 : 52}" fill="#fff">${word}</text></g>`;
const milk = (word: string) => `<g transform="translate(600 150)"><path d="M10 400H150L170 412H20Z" fill="#1d1a4a" opacity=".2"/><path d="M48 24V96C48 130 8 142 8 190V384Q8 402 26 402H126Q144 402 144 384V190C144 142 104 130 104 96V24Z" fill="#e4f1fb"/><path d="M54 82C54 138 16 146 16 192V382Q16 394 28 394H124Q136 394 136 382V192C136 146 98 138 98 82Q76 90 54 82Z" fill="#fff"/><path d="M98 82C98 138 136 146 136 192V382Q136 394 124 394H106V190C106 150 82 140 84 86Z" fill="#cfe0f5"/><rect x="40" y="0" width="72" height="30" rx="8" fill="#3f62d6"/><path d="M92 0H104Q112 0 112 8V22Q112 30 104 30H92Z" fill="#2a439f"/><path d="M28 200V340" stroke="#e4f1fb" stroke-width="8" stroke-linecap="round"/><text x="74" y="298" text-anchor="middle" font-family="Caprasimo,Georgia,serif" font-size="${word.length > 4 ? 37 : 46}" fill="#3f62d6">${word}</text></g>`;
const egg = (x: number, y: number, r: number, f: string, d: string) => el(x + 8, y + 44, 44, 10, '#1d1a4a', 'opacity=".2"') + `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -58C26 -58 42 -14 42 8C42 34 24 48 0 48S-42 34 -42 8C-42 -14 -26 -58 0 -58Z" fill="${f}"/><path d="M12 -54C32 -40 42 -10 42 8C42 34 24 48 0 48Q-14 48 -24 42C24 34 30 -10 12 -54Z" fill="${d}"/>` + el(-16, -18, 6, 13, '#fff', 'opacity=".75" transform="rotate(18 -16 -18)"') + '</g>';

/** The home page scene: 780 × 620, table edge at y = 470. */
export const hero = (flourWord: string, milkWord: string) => flour(flourWord) + milk(milkWord) + plate(404, 548, 208) +
  stack(404, 544, 142, 11, { kind: 'stack', batter: 'golden', toppings: ['syrup', 'butter'] }, 29) +
  egg(214, 560, -10, '#ffe2c4', '#efb98c') + egg(640, 566, 74, '#ffd9b0', '#e5a878') + egg(150, 574, 62, '#f3b98a', '#d58e5b');
