// モック画像（SVG）を生成するスクリプト。 node scripts/gen-mock-images.mjs で実行。
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(__dirname, '../static/mock');
mkdirSync(outDir, { recursive: true });

const palettes = [
  ['#0f9b9b', '#14343a'],
  ['#2bb3b3', '#0a7878'],
  ['#f4a93c', '#d98324'],
  ['#4fb0c6', '#1f6f85'],
  ['#5bc0a5', '#1f7a66'],
  ['#8e7cc3', '#4b3d82']
];

function wave(seed) {
  // それっぽい波模様のパス
  const base = 300 + (seed % 3) * 30;
  const amp = 40 + (seed % 4) * 12;
  let d = `M0 ${base}`;
  for (let x = 0; x <= 1200; x += 150) {
    const y = base + Math.sin((x / 150 + seed) * 1.1) * amp;
    d += ` Q ${x + 75} ${y - amp} ${x + 150} ${base + Math.cos((x / 150 + seed) * 0.9) * amp}`;
  }
  d += ' V675 H0 Z';
  return d;
}

function svg({ w = 1200, h = 675, label, sub, index }) {
  const [c1, c2] = palettes[index % palettes.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g${index}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g${index})"/>
  <g opacity="0.18" fill="#ffffff">
    <path d="${wave(index + 1)}"/>
    <path d="${wave(index + 3)}" opacity="0.6"/>
  </g>
  <g opacity="0.9" fill="#ffffff" font-family="'Poppins','Noto Sans JP',sans-serif">
    <circle cx="${w / 2}" cy="${h / 2 - 48}" r="34" fill="none" stroke="#ffffff" stroke-width="3"/>
    <path d="M${w / 2 - 14} ${h / 2 - 48} h28 M${w / 2} ${h / 2 - 62} v28" stroke="#ffffff" stroke-width="3"/>
    <text x="50%" y="${h / 2 + 30}" text-anchor="middle" font-size="46" font-weight="700">${label}</text>
    ${sub ? `<text x="50%" y="${h / 2 + 74}" text-anchor="middle" font-size="22" opacity="0.85" letter-spacing="3">${sub}</text>` : ''}
  </g>
</svg>`;
}

const images = [
  ...[1, 2, 3].map((n) => ({ file: `hero-${n}.svg`, label: 'HAKOTRAVEL', sub: `OKINAWA 0${n}` })),
  ...[1, 2, 3, 4, 5, 6].map((n) => ({ file: `post-${n}.svg`, label: 'ARTICLE', sub: `POST 0${n}` })),
  ...[1, 2, 3, 4].map((n) => ({ file: `shop-${n}.svg`, label: 'SHOP', sub: `STORE 0${n}` })),
  ...[1, 2, 3].map((n) => ({ file: `feature-${n}.svg`, label: 'FEATURE', sub: `PICK 0${n}` })),
  { file: 'cta.svg', label: 'OKINAWA', sub: 'CONTACT US' },
  { file: 'about.svg', label: 'ABOUT', sub: 'HAKOTRAVEL' }
];

images.forEach((img, i) => {
  writeFileSync(resolve(outDir, img.file), svg({ label: img.label, sub: img.sub, index: i }));
});

// ロゴ & favicon
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="44" viewBox="0 0 180 44">
  <g fill="none" stroke="#0f9b9b" stroke-width="3" stroke-linecap="round">
    <path d="M10 30 q8 -22 16 0 q8 22 16 0" />
  </g>
  <circle cx="18" cy="14" r="4" fill="#f4a93c"/>
  <text x="54" y="29" font-family="'Poppins',sans-serif" font-size="22" font-weight="700" fill="#14343a">hako<tspan fill="#0f9b9b">travel</tspan></text>
</svg>`;
writeFileSync(resolve(outDir, '../logo.svg'), logo);

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0f9b9b"/>
  <path d="M12 40 q10 -26 20 0 q10 26 20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <circle cx="22" cy="20" r="4" fill="#f4a93c"/>
</svg>`;
writeFileSync(resolve(outDir, '../favicon.svg'), favicon);

console.log(`Generated ${images.length} mock images + logo + favicon in static/`);
