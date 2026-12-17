// Рисует временные картинки-заглушки в images-src/placeholders (по одной на каждое фото из каталога).
// Они нужны только пока в images-src/photos нет настоящих фотографий: как только вы добавите
// фото с тем же именем и выполните `npm run images`, заглушка перестанет использоваться.
//
// Запуск: node scripts/make-placeholders.mjs
import fs from 'node:fs';

const OUT = 'images-src/placeholders';
fs.mkdirSync(OUT, { recursive: true });

// Цвета фона по категориям: [светлый, средний, цвет рисунка]
const PALETTE = {
  uniform: ['#e4e8f0', '#9fadc8', '#1f2f57'],
  arms: ['#e8e8e5', '#b1b5bd', '#2b3140'],
  kit: ['#e9e5d6', '#bcae88', '#4a3b1e'],
  services: ['#efe3dd', '#d3a99c', '#7a2a26'],
};
const PAPER = '#fbfaf5';

// Пиктограммы категорий в системе координат 0..100
const ICONS = {
  // треуголка с кокардой и тремя пуговицами
  uniform: (c) => `
    <path d="M4 54C20 22 80 22 96 54C80 40 64 38 50 40C36 38 20 40 4 54z" fill="${c}"/>
    <path d="M4 54C20 40 36 38 50 40C64 38 80 40 96 54" fill="none" stroke="#d6b469" stroke-width="2.4"/>
    <circle cx="50" cy="31" r="5.5" fill="${PAPER}"/><circle cx="50" cy="31" r="2.4" fill="#a83a34"/>
    <g fill="${c}" opacity=".85"><circle cx="30" cy="80" r="6"/><circle cx="50" cy="80" r="6"/><circle cx="70" cy="80" r="6"/></g>
    <g fill="${PAPER}"><circle cx="30" cy="80" r="2"/><circle cx="50" cy="80" r="2"/><circle cx="70" cy="80" r="2"/></g>`,
  // скрещённые сабли
  arms: (c) => `
    <g stroke="${c}" stroke-linecap="round" fill="none">
      <path d="M18 82L78 18" stroke-width="6"/><path d="M82 82L22 18" stroke-width="6"/>
      <path d="M14 64l14 14M86 64L72 78" stroke-width="5"/>
      <path d="M8 90l8-8M92 90l-8-8" stroke-width="8"/>
    </g>
    <circle cx="50" cy="50" r="7" fill="${c}"/><circle cx="50" cy="50" r="2.6" fill="${PAPER}"/>`,
  // деревянная фляга-бочонок на ремне
  kit: (c) => `
    <path d="M30 14C30 4 70 4 70 14" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="26" y="22" width="48" height="62" rx="22" fill="${c}"/>
    <rect x="42" y="14" width="16" height="10" rx="2" fill="${c}"/>
    <g stroke="${PAPER}" stroke-width="2.4" fill="none" opacity=".9"><path d="M27 42h46M27 66h46"/><path d="M50 26v54" opacity=".5"/></g>`,
  // свиток с печатью
  services: (c) => `
    <rect x="22" y="14" width="56" height="70" rx="3" fill="${c}"/>
    <g stroke="${PAPER}" stroke-width="3" stroke-linecap="round"><path d="M32 28h36M32 38h36M32 48h26"/></g>
    <circle cx="62" cy="70" r="11" fill="#a83a34"/><circle cx="62" cy="70" r="6" fill="none" stroke="${PAPER}" stroke-width="2"/>
    <path d="M56 80l-4 12 10-5 10 5-4-12" fill="#a83a34"/>`,
};

// имя файла -> [категория, вариант композиции]
const IMAGES = {
  'uniform-buttons': ['uniform', 0], 'uniform-buttons-2': ['uniform', 1], 'uniform-buttons-3': ['uniform', 2],
  'uniform-stock': ['uniform', 0], 'uniform-coat': ['uniform', 0],
  'arms-musket': ['arms', 0], 'arms-sabre': ['arms', 0], 'arms-cartridge': ['arms', 0],
  'kit-flask': ['kit', 0], 'kit-tent': ['kit', 0], 'kit-cookware': ['kit', 0],
  'service-consult': ['services', 0], 'service-school': ['services', 0], 'service-field': ['services', 0],
};

function card(name, [category, variant]) {
  const [bg1, bg2, ink] = PALETTE[category];
  // Небольшие отличия по имени файла, чтобы заглушки одной категории не были одинаковыми
  const h = [...name].reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const shift = variant * 18 + (h % 5) * 24;
  const tilt = (h % 13) - 6;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs>
  <rect width="800" height="600" fill="url(#g)"/>
  <circle cx="${660 - shift}" cy="110" r="150" fill="${PAPER}" opacity=".28"/>
  <circle cx="${90 + shift}" cy="560" r="190" fill="${PAPER}" opacity=".2"/>
  <rect x="24" y="24" width="752" height="552" fill="none" stroke="${ink}" stroke-width="2" opacity=".25"/>
  <ellipse cx="400" cy="508" rx="190" ry="20" fill="${ink}" opacity=".16"/>
  <g transform="translate(400 300) rotate(${tilt}) scale(4.2) translate(-50 -50)" color="${ink}">${ICONS[category](ink)}</g>
</svg>
`;
}

for (const [name, spec] of Object.entries(IMAGES)) fs.writeFileSync(`${OUT}/${name}.svg`, card(name, spec));

// Hero: три композиции для разных экранов (все 16:9)
const heroWrap = (w, h, inner, id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ecf2"/><stop offset="1" stop-color="#a9b6cf"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#${id})"/>
  <circle cx="${w * 0.84}" cy="${h * 0.2}" r="${h * 0.22}" fill="${PAPER}" opacity=".35"/>
  <circle cx="${w * 0.08}" cy="${h * 0.96}" r="${h * 0.3}" fill="${PAPER}" opacity=".25"/>${inner}
</svg>
`;
const hat = (x, y, s, ink = '#1f2f57') => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="60" cy="74" rx="70" ry="8" fill="${ink}" opacity=".16"/>
  <path d="M0 64C16 -6 104 -6 120 64C100 44 80 38 60 40C40 38 20 44 0 64z" fill="${ink}"/>
  <path d="M0 64C20 44 40 38 60 40C80 38 100 44 120 64" fill="none" stroke="#d6b469" stroke-width="3.5"/>
  <circle cx="60" cy="22" r="8" fill="${PAPER}"/><circle cx="60" cy="22" r="3.4" fill="#a83a34"/>
</g>`;
const sabres = (x, y, s, ink = '#2b3140') => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${ink}" stroke-linecap="round" fill="none">
  <path d="M10 110L110 10" stroke-width="8"/><path d="M110 110L10 10" stroke-width="8"/>
  <path d="M4 84l22 22M116 84L94 106" stroke-width="7"/><path d="M-4 124l12-12M124 124l-12-12" stroke-width="11" stroke="#a67c2e"/>
</g>`;
const drum = (x, y, s, ink = '#7a2a26') => `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="60" cy="118" rx="62" ry="8" fill="#1c2130" opacity=".16"/>
  <rect x="6" y="30" width="108" height="80" rx="6" fill="${ink}"/>
  <ellipse cx="60" cy="30" rx="54" ry="14" fill="#efe9d6" stroke="#8d7b4e" stroke-width="3"/>
  <path d="M6 48l18 24 18-24 18 24 18-24 18 24 18-24" fill="none" stroke="#efe9d6" stroke-width="3" opacity=".85"/>
  <path d="M30 6l42 30M96 4L58 36" stroke="#4a3b1e" stroke-width="5" stroke-linecap="round"/>
</g>`;

fs.writeFileSync(`${OUT}/hero-mobile.svg`, heroWrap(640, 360, hat(180, 96, 2) + drum(70, 180, 0.9) + sabres(440, 110, 1.1), 'hm'));
fs.writeFileSync(`${OUT}/hero-tablet.svg`, heroWrap(768, 432, hat(70, 100, 2.1) + sabres(470, 90, 1.5) + drum(330, 210, 1.1), 'ht'));
fs.writeFileSync(`${OUT}/hero-desktop.svg`, heroWrap(1040, 585, hat(100, 160, 3) + sabres(660, 130, 2) + drum(460, 300, 1.5), 'hd'));

console.log('Заглушки готовы:', fs.readdirSync(OUT).length, 'файлов в', OUT);
