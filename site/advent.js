// Adventskalender (1.–24. Dezember), Heilige Nacht und die zwölf Rauhnächte mit dem Ritual der 13 Wünsche.
// Was geöffnet, versammelt und übergeben wurde, merkt sich die App nur auf dem Handy (localStorage).
import { ADVENT, CHRISTMAS, RAUHNAECHTE } from './content.js';

const $ = (sel) => document.querySelector(sel);

function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'html') el.innerHTML = v; // nur für eigene, feste SVG-Bilder
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

const svg = (inner, box = '0 0 24 24') => `<svg viewBox="${box}" aria-hidden="true">${inner}</svg>`;
const dayNumber = (d) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* privater Modus: dann eben nur für diese Sitzung */ }
}

// ---------- Kalender ----------

export const isAdvent = (d = new Date()) => d.getMonth() === 11 && d.getDate() <= 24;
// Über die Weihnachtstage bleibt der Kalender stehen, damit Fenster und Weihnachtsbrief nachzulesen sind
const showCalendar = (d = new Date()) => d.getMonth() === 11 && d.getDate() <= 26;
export const isChristmasEve = (d = new Date()) => d.getMonth() === 11 && d.getDate() === 24;

/** Die vier Adventssonntage: Der 4. Advent ist der letzte Sonntag vor dem 25. Dezember. */
function adventSundays(year) {
  const fourth = 25 - (new Date(year, 11, 25).getDay() || 7);
  return [3, 2, 1, 0].map((w) => new Date(year, 11, fourth - 7 * w));
}

/** Wie viele Adventskerzen brennen heute – und ist heute ein Adventssonntag? */
export function adventInfo(d = new Date()) {
  const sundays = adventSundays(d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear());
  const today = dayNumber(d);
  const lit = d.getMonth() >= 10 ? sundays.filter((s) => dayNumber(s) <= today).length : 0;
  const sunday = sundays.findIndex((s) => dayNumber(s) === today) + 1;
  return { lit, sunday };
}

/** Besondere Tage für die Kopfzeile (oder null). */
export function seasonLabel(d = new Date()) {
  const m = d.getMonth(), day = d.getDate();
  if (m === 11 && day === 24) return { date: 'Heiliger Abend', hello: 'Frohe Weihnacht' };
  if (m === 11 && day === 25) return { date: '1. Weihnachtstag', hello: 'Gesegnete Weihnachten' };
  if (m === 11 && day === 26) return { date: '2. Weihnachtstag', hello: 'Gesegnete Weihnachten' };
  if (m === 11 && day === 31) return { date: 'Silvester', hello: null };
  if (m === 0 && day === 1) return { date: 'Neujahr', hello: 'Frohes neues Jahr' };
  const { sunday } = adventInfo(d);
  if (sunday && m >= 10) return { date: `${sunday}. Advent`, hello: null };
  return null;
}

// ---------- Bilder ----------

const STAR = 'M12 3.500l2.500 5.300 5.800.700-4.300 4 1.100 5.700L12 16.400l-5.100 2.800L8 13.500l-4.300-4 5.800-.700z';
const ICONS = {
  candle: '<path d="M9 10h6v10.500H9z"/><path d="M12 10V8.300"/><path d="M12 2.500c1.600 1.900 2.200 3 2.200 4a2.200 2.200 0 0 1-4.400 0c0-1 .600-2.100 2.200-4z"/>',
  snow: '<path d="M12 3v18M4.200 7.500l15.600 9M4.200 16.500l15.600-9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500"/>',
  moon: '<path d="M20 14.300A8 8 0 1 1 9.700 4a6.400 6.400 0 0 0 10.300 10.300z"/><path d="M17 4.500h.010M20 8h.010"/>',
  branch: '<path d="M5 20C9 15 13 10 19 4"/><path d="M9 15.500c-2-.500-3.500-2-3.800-4 2 .200 3.500 1.500 4 3.300M13 11c2.300.300 4 1.800 4.300 4-2.300-.200-4-1.600-4.400-3.600"/><circle cx="17.500" cy="7.800" r="1.400"/><circle cx="14.300" cy="5" r="1.400"/><circle cx="20" cy="10.500" r="1.200"/>',
  cup: '<path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11.500h1.500a2 2 0 0 1 0 4H16M9 3.500c-.800 1 .800 2 0 3.500M12.500 3.500c-.800 1 .800 2 0 3.500"/>',
  boot: '<path d="M8 3.500h6v9l4.500 2a2 2 0 0 1 1.200 1.800V19.500H5.500V8z"/><path d="M7.200 7.500H14M5.500 17h14"/>',
  heart: '<path d="M12 20s-7.500-4.600-7.500-10.200A4.200 4.200 0 0 1 12 7.300a4.200 4.200 0 0 1 7.500 2.500C19.500 15.400 12 20 12 20z"/>',
  fir: '<path d="M12 2.500 7 9h3l-4 5h4l-4.500 5h13L14 14h4l-4-5h3z"/><path d="M12 19v2.500"/>',
  feather: '<path d="M19 4.500C12 5 7 10 6.500 17.500L5 20"/><path d="M19 4.500c.500 7-4 12.500-12.200 12.800M11 9.500l3 3M9 13l2.500 2"/>',
  star: `<path d="${STAR}"/>`,
  bell: '<path d="M6.500 16.500V11a5.500 5.500 0 0 1 11 0v5.500l1.500 1.500H5z"/><path d="M10 20.500a2 2 0 0 0 4 0M12 3.500v2"/>',
  gift: '<path d="M4.500 10h15v10h-15zM3.500 7h17v3h-17zM12 7v13"/><path d="M12 7c-1.500-3.500-5-3.500-5-1.500S10 7 12 7c1.500-3.500 5-3.500 5-1.500S14 7 12 7z"/>',
  crown: '<path d="M4.500 15.500c2 2.200 13 2.200 15 0M4.500 15.500c1.500-1.300 13.500-1.300 15 0"/><path d="M7.500 14.500V10.500M12 14.200V9M16.500 14.500V10.500"/><path d="M7.500 6.500c.900 1.100.900 2.200 0 2.700-.900-.500-.900-1.600 0-2.700zM12 5c.900 1.100.900 2.200 0 2.700-.900-.500-.900-1.600 0-2.700zM16.500 6.500c.900 1.100.900 2.200 0 2.700-.900-.500-.900-1.600 0-2.700z"/>',
  apple: '<path d="M12 8c-2-1.500-6.500-1.200-6.500 4 0 4 2.700 8 5 8 .700 0 1-.400 1.500-.400s.800.400 1.500.400c2.300 0 5-4 5-8 0-5.200-4.500-5.500-6.500-4z"/><path d="M12 8c0-2 .500-3.500 2-4.500M12 6.300c-1.200-1.600-3.200-1.800-4-.800"/>',
  house: '<path d="M4 11 12 4l8 7M6 9.500V20h12V9.500"/><path d="M10 20v-5h4v5"/><path d="M12 11.200h.010"/>',
  stone: '<path d="M4 17.200c0-3.500 2.500-7 6-7.500 4-.500 7 1 9 3.500 1.500 2 .500 4-2 4.500-4 .800-9 .800-11 .200-1.300-.300-2-.300-2-.700z"/><path d="M8 7c1-1.500 3-2.500 5-2M15.500 5.500l.800.400"/>',
  letter: '<path d="M3.500 6.500h17v11h-17z"/><path d="M3.500 7 12 13l8.500-6"/>',
  spiral: '<path d="M12 12a1.500 1.500 0 0 1 3 0 3 3 0 0 1-3 3 4.500 4.500 0 0 1-4.500-4.500A6 6 0 0 1 13.500 4.500 7.500 7.500 0 0 1 21 12"/>',
  wings: '<ellipse cx="12" cy="2.900" rx="2.400" ry=".800"/><circle cx="12" cy="6.300" r="2"/><path d="M12 9.500 8.300 20h7.400z"/><path d="M10.300 11C8 9 5 8.800 3.300 9.800c.900 3 3.400 4.600 6.300 4.400M13.700 11c2.300-2 5.300-2.200 7-1.200-.900 3-3.400 4.600-6.300 4.400"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800"/>',
  cookie: `<path d="${STAR}"/><path d="M10.500 11.300h.010M13.500 11.300h.010M12 13.600h.010"/>`,
  door: '<path d="M5 21V3.500h14V21M3 21h18"/><path d="M5 3.500l7 2.500V21L5 21"/><path d="M10 13.500h.010"/>',
};

/** Stern von Bethlehem: acht Strahlen, einer davon lang nach unten. */
const BETHLEHEM =
  '<path fill="currentColor" stroke="none" d="M50 2 54 40 78 22 60 46 98 50 60 54 74 72 54 60 50 118 46 60 26 72 40 54 2 50 40 46 22 22 46 40z"/>' +
  '<circle cx="50" cy="50" r="7" fill="#fffdf6" stroke="none"/>';

function wreathSvg(lit) {
  const xs = [24, 46, 74, 96];
  const candles = xs.map((x, i) => {
    const y = i === 1 || i === 2 ? 14 : 18;
    const on = i < lit;
    return `<rect x="${x - 5}" y="${y}" width="10" height="${44 - y}" rx="2.500" class="wr-candle"/>` +
      `<path d="M${x} ${y} v-3" class="wr-wick"/>` +
      (on ? `<path class="wr-flame" d="M${x} ${y - 13}c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z"/>` : '');
  }).join('');
  return `<svg viewBox="0 0 120 60" aria-hidden="true" class="wreath">` +
    `<ellipse cx="60" cy="46" rx="52" ry="10" class="wr-ring"/>` +
    `<path d="M14 44c6-6 12 2 18-3s10 4 16-1 10 4 16-1 10 4 16-1 10 4 18 1" class="wr-twig"/>` +
    candles +
    `<path d="M20 52c8 6 72 6 80 0" class="wr-twig"/>` +
    `<circle cx="34" cy="53" r="2" class="wr-berry"/><circle cx="61" cy="56" r="2" class="wr-berry"/><circle cx="88" cy="53" r="2" class="wr-berry"/>` +
    `</svg>`;
}

// ---------- Schnee ----------

export function launchSnow(count) {
  if (calm()) return;
  const layer = h('div', { class: 'petals snow', 'aria-hidden': 'true' });
  for (let i = 0; i < count; i++) {
    const size = 3 + Math.random() * 6;
    layer.append(h('i', { style:
      `left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:${0.5 + Math.random() * 0.5};` +
      `animation-duration:${7 + Math.random() * 6}s;animation-delay:${Math.random() * 3}s;--sway:${(Math.random() * 80 - 40).toFixed(0)}px;--spin:0deg` }));
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 17000);
}

// ---------- Adventskalender ----------

// Die Türchen liegen bunt verteilt wie bei einem echten Kalender; die 24 ist doppelt so breit.
const DOOR_ORDER = [17, 4, 22, 9, 1, 13, 20, 6, 11, 2, 15, 8, 24, 19, 3, 10, 5, 14, 21, 7, 12, 23, 16, 18];
const adventKey = (year) => `spiritual-light:advent-${year}`;

export function renderAdvent() {
  const box = $('#advent');
  const now = new Date();
  const on = showCalendar(now);
  box.hidden = !on;
  document.body.classList.toggle('is-christmas', isChristmasEve(now));
  if (!on) return box.replaceChildren();

  const year = now.getFullYear();
  const date = now.getDate();
  const today = Math.min(date, 24); // am 25./26. sind alle Fenster offen
  const raw = load(adventKey(year), null);
  // gespeicherten Stand prüfen – beschädigte Daten führen einfach zu einem frischen Kalender
  const state = {
    days: Array.isArray(raw?.days) ? raw.days.filter((n) => Number.isInteger(n) && n >= 1 && n <= 24) : [],
    star: raw?.star === true,
  };
  const opened = new Set(state.days);
  const persist = () => save(adventKey(year), { ...state, days: [...opened] });
  const { lit } = adventInfo(now);

  const panel = h('div', { class: 'advent-panel', 'aria-live': 'polite' });
  const doors = new Map();

  function select(n) {
    for (const [d, el] of doors) el.classList.toggle('is-selected', d === n);
    panel.replaceChildren(n === 24 ? christmasPanel(opened, state, persist, date === 24) : windowPanel(ADVENT[n - 1]));
  }

  function hint(text) {
    for (const el of doors.values()) el.classList.remove('is-selected');
    panel.replaceChildren(h('p', { class: 'advent-hint' }, text));
  }

  for (const n of DOOR_ORDER) {
    const btn = h('button', {
      type: 'button',
      class: `door t${n % 4}${n === 24 ? ' is-big' : ''}${n === date ? ' is-today' : ''}${n > today ? ' is-locked' : ''}${opened.has(n) && n <= today ? ' is-open' : ''}`,
      'aria-label': n > today ? `Fenster ${n}, öffnet sich am ${n}. Dezember` : `Fenster ${n}${opened.has(n) ? ', geöffnet' : ''}`,
    },
      h('span', { class: 'door-back', html: n === 24 ? svg(BETHLEHEM, '0 0 100 120') : svg(ICONS[ADVENT[n - 1].icon]) }),
      h('span', { class: 'door-leaf' }, h('span', { class: 'door-num' }, n), n === 24 && h('span', { class: 'door-star', html: svg(`<path d="${STAR}"/>`) })));
    btn.addEventListener('click', () => {
      if (n > today) {
        btn.classList.remove('is-wiggle');
        void btn.offsetWidth; // Animation neu starten
        btn.classList.add('is-wiggle');
        const wait = n - today;
        return hint(wait === 1 ? `Nur noch einmal schlafen – morgen öffnet sich Fenster ${n}.` : `Noch ${wait} Tage Geduld. Das Warten gehört zum Advent dazu.`);
      }
      if (!opened.has(n)) {
        opened.add(n);
        persist();
        btn.classList.add('is-open');
        btn.setAttribute('aria-label', `Fenster ${n}, geöffnet`);
        count();
        launchSnow(n === 24 ? 50 : 16);
        setTimeout(() => select(n), calm() ? 0 : 650);
        return;
      }
      select(n);
    });
    doors.set(n, btn);
  }

  const counter = h('p', { class: 'advent-sub' });
  const count = () => {
    const done = [...opened].filter((n) => n <= today).length;
    counter.textContent = done === today ? (today === 1 ? 'Das erste Fenster ist offen' : today === 24 ? 'Alle 24 Fenster sind offen ✦' : `Alle ${today} Fenster geöffnet`) : `${done} von ${today} Fenstern geöffnet`;
  };
  count();
  box.replaceChildren(
    h('div', { class: 'advent-head' },
      h('div', {},
        h('span', { class: 'eyebrow' }, 'Adventskalender'),
        h('h2', { class: 'advent-title' }, date > 24 ? 'Frohe Weihnachten' : today === 24 ? 'Heilige Nacht' : 'Dein Weg zum Licht'),
        counter),
      h('span', { class: `wreath-wrap${lit ? ' is-lit' : ''}`, title: lit ? `${lit}. Advent` : 'Adventskranz', html: wreathSvg(lit) })),
    h('div', { class: 'doors' }, [...doors.values()]),
    panel,
  );

  if (opened.has(today)) select(today);
  else if (date > 24) hint('Alle Fenster stehen dir offen – auch das große mit dem Stern. Lies in Ruhe nach, was dich berührt hat.');
  else hint(today === 24 ? 'Das letzte, große Fenster wartet auf dich. Nimm dir einen ruhigen Moment, bevor du es öffnest.' : `Dein ${today}. Fenster wartet auf dich – tipp es an.`);
  if (date === 24) launchSnow(36);
}

function windowPanel(w) {
  return h('div', { class: 'window' },
    h('div', { class: 'window-head' },
      h('span', { class: 'window-day' }, w.day),
      h('div', {}, h('span', { class: 'tag' }, w.topic), h('h3', {}, w.title))),
    h('p', { class: 'window-text' }, w.text),
    h('div', { class: 'window-impulse' }, h('strong', {}, 'Dein Impuls'), h('p', {}, w.impulse)),
    h('blockquote', { class: 'window-quote' }, h('p', {}, `„${w.quote.text}“`), h('cite', {}, `— ${w.quote.author}`)));
}

/** Pseudozufällige, aber feste Sternpositionen – jedes Jahr derselbe Himmel. */
function starPos(n) {
  const r = (k) => { const x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { x: 6 + r(1) * 88, y: 6 + r(2) * 56 };
}

function christmasPanel(opened, state, persist, eve) {
  const count = [...opened].filter((n) => n < 24).length;
  const sky = h('div', { class: `sky${state.star ? ' is-gathered is-born' : ''}`, 'aria-hidden': 'true' });
  for (let i = 0; i < 46; i++) {
    const p = starPos(i + 100);
    sky.append(h('i', { class: 'sky-dust', style: `left:${p.x}%;top:${p.y * 1.3}%;animation-delay:${(i % 7) * 0.6}s` }));
  }
  for (let n = 1; n <= 23; n++) {
    const p = starPos(n);
    sky.append(h('span', { class: `sky-star${opened.has(n) ? ' is-bright' : ''}`,
      style: `left:${p.x}%;top:${p.y}%;--d:${(n * 0.07).toFixed(2)}s;--t:${(n % 5) * 0.7}s` }));
  }
  sky.append(
    h('span', { class: 'sky-glow' }),
    h('span', { class: 'sky-beam' }),
    h('span', { class: 'sky-bethlehem', html: svg(BETHLEHEM, '0 0 100 120') }),
    h('span', { class: 'sky-land', html: svg(
      '<path d="M0 62C40 44 80 50 120 56s80-14 120-8 60 12 80 10V80H0z" fill="currentColor" stroke="none"/>' +
      '<path d="M146 50l16-13 16 13v12h-32z" fill="currentColor" stroke="none"/><rect x="157" y="51" width="10" height="11" rx="1.500" fill="#f3cf8a" stroke="none" class="stable-light"/>' +
      '<path d="M40 52l-5 9h10zM52 54l-4 7h8zM268 52l-5 9h10zM280 55l-4 7h8z" fill="currentColor" stroke="none"/>', '0 0 320 80') }),
  );

  const letter = h('div', { class: 'xmas-letter' },
    h('p', { class: 'xmas-greet' }, CHRISTMAS.greeting),
    CHRISTMAS.letter(count).map((p) => h('p', {}, p)),
    h('p', { class: 'xmas-sign' }, CHRISTMAS.sign),
    h('blockquote', { class: 'window-quote' }, h('p', {}, `„${CHRISTMAS.quote.text}“`), h('cite', {}, `— ${CHRISTMAS.quote.author}`)),
    eve && h('p', { class: 'xmas-next' }, 'Und heute Nacht beginnt etwas Neues: die erste Rauhnacht. Dein Ritual der dreizehn Wünsche wartet gleich hier unten.'));
  letter.hidden = !state.star;

  const intro = h('p', { class: 'xmas-intro' }, CHRISTMAS.intro); // die Zahl der Sterne greift der Brief auf

  const button = h('button', { class: 'wish-btn xmas-btn', type: 'button', onclick: () => {
    button.disabled = true;
    button.textContent = 'Sieh hin …';
    sky.classList.add('is-gathered');
    const slow = calm() ? 0 : 1;
    setTimeout(() => sky.classList.add('is-born'), 2900 * slow);
    setTimeout(() => {
      state.star = true;
      persist();
      button.remove();
      intro.remove();
      letter.hidden = false;
      launchSnow(60);
      letter.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
    }, 4600 * slow);
  } }, CHRISTMAS.button);

  return h('div', { class: 'window xmas' },
    h('div', { class: 'window-head' },
      h('span', { class: 'window-day' }, 24),
      h('div', {}, h('span', { class: 'tag' }, CHRISTMAS.topic), h('h3', {}, CHRISTMAS.title))),
    sky,
    !state.star && intro,
    !state.star && h('div', { class: 'xmas-action' }, button),
    letter);
}

// ---------- Rauhnächte: das Ritual der 13 Wünsche ----------

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const rauhKey = (year) => `spiritual-light:rauhnaechte-${year}`;

/** 1–12 = Rauhnacht (24. Dez. bis 4. Jan.), 13–14 = 5./6. Januar (der dreizehnte Wunsch), sonst null. */
export function rauhNight(d = new Date()) {
  const year = d.getMonth() === 11 ? d.getFullYear() : d.getMonth() === 0 ? d.getFullYear() - 1 : null;
  if (year == null) return null;
  const n = dayNumber(d) - dayNumber(new Date(year, 11, 24)) + 1;
  return n >= 1 && n <= 14 ? { n, year } : null;
}

export function renderRauh() {
  const box = $('#rauh');
  const night = rauhNight();
  box.hidden = !night;
  if (!night) return box.replaceChildren();

  const { n, year } = night;
  const key = rauhKey(year);
  const raw = load(key, null);
  const valid = Array.isArray(raw?.wishes) && raw.wishes.length === 13 && raw.wishes.every((w) => typeof w === 'string');
  const state = {
    wishes: valid ? raw.wishes : null,
    burned: valid && Array.isArray(raw.burned) ? [...new Set(raw.burned.filter((i) => Number.isInteger(i) && i >= 0 && i < 13))].slice(0, 12) : [],
    revealed: valid && raw.revealed === true,
  };
  const final = n > 12;
  const info = RAUHNAECHTE.nights[Math.min(n, 12) - 1];
  const rerender = () => renderRauh();

  const head = h('div', { class: 'rauh-head' },
    h('span', { class: 'eyebrow' }, 'Rauhnächte'),
    h('span', { class: 'tag' }, final ? 'Ausklang' : `Nacht ${n} von 12`),
    h('h2', { class: 'rauh-title' }, final ? 'Der dreizehnte Wunsch' : info.theme),
    !final && h('p', { class: 'rauh-sub' }, `Diese Nacht steht für den ${MONTHS[n - 1]}. ${info.question}`));

  // Noch keine Wünsche: aufschreiben und versiegeln
  if (!state.wishes) {
    if (final) {
      return box.replaceChildren(head, h('p', { class: 'rauh-text' },
        'Die Rauhnächte sind vorüber. Ab dem nächsten Heiligabend kannst du hier wieder deine dreizehn Wünsche aussäen.'));
    }
    // Entwurf sichern: Die App kann jederzeit geschlossen oder nach einem Update neu geladen werden
    const draftKey = `${key}-entwurf`;
    const saved = load(draftKey, []);
    const draft = Array.isArray(saved) ? saved : [];
    const inputs = Array.from({ length: 13 }, (_, i) =>
      h('label', { class: 'wish-field' }, h('span', { 'aria-hidden': 'true' }, i + 1),
        h('input', { type: 'text', maxlength: '160', autocomplete: 'off', enterkeyhint: i < 12 ? 'next' : 'done', 'aria-label': `Wunsch ${i + 1}`,
          placeholder: i === 0 ? 'z. B. Ich gehe leicht und gesund durchs Jahr' : 'Dein Wunsch …' })));
    const fields = inputs.map((l) => l.querySelector('input'));
    fields.forEach((f, i) => {
      f.value = typeof draft[i] === 'string' ? draft[i] : '';
      f.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        if (i < 12) fields[i + 1].focus(); else f.blur();
      });
    });
    const seal = h('button', { class: 'wish-btn', type: 'button', disabled: true, onclick: () => {
      state.wishes = fields.map((f) => f.value.trim());
      state.burned = [];
      save(key, state);
      try { localStorage.removeItem(draftKey); } catch { /* egal */ }
      if (!calm()) box.classList.add('is-sealing');
      setTimeout(() => { box.classList.remove('is-sealing'); rerender(); }, calm() ? 0 : 900);
    } }, 'Wünsche versiegeln');
    const left = h('p', { class: 'rauh-note' }, 'Noch 13 Wünsche');
    const update = () => {
      const missing = fields.filter((f) => !f.value.trim()).length;
      seal.disabled = missing > 0;
      left.textContent = missing ? `Noch ${missing} ${missing === 1 ? 'Wunsch' : 'Wünsche'}` : 'Bereit zum Versiegeln ✦';
    };
    for (const f of fields) f.addEventListener('input', () => { update(); save(draftKey, fields.map((x) => x.value)); });
    update();
    return box.replaceChildren(head,
      h('p', { class: 'rauh-text' }, RAUHNAECHTE.intro),
      h('p', { class: 'rauh-text rauh-soft' }, 'Formuliere jeden Wunsch so, als wäre er schon erfüllt. Deine Wünsche bleiben nur auf diesem Handy – und nach dem Versiegeln liest sie niemand mehr, auch du nicht.'),
      h('div', { class: 'wish-fields' }, inputs),
      left,
      h('div', { class: 'rauh-action' }, seal));
  }

  // Versiegelt: jede Nacht einen Wunsch ungelesen übergeben
  const burned = new Set(state.burned);
  const scrolls = state.wishes.map((_, i) =>
    h('span', { class: `scroll${burned.has(i) ? ' is-burned' : ''}`, 'data-i': i, html: svg(
      '<path d="M7 4h10a2 2 0 0 1 2 2v14H9a2 2 0 0 1-2-2z" class="sc-paper"/><path d="M7 18a2 2 0 1 0 2 2M10 8h6M10 11h6M10 14h4" class="sc-lines"/>' +
      '<circle cx="17" cy="17.500" r="2.300" class="sc-seal"/>' +
      '<path class="sc-flame" d="M13 1c3 3.500 4.500 6 4.500 8.500a4.500 4.500 0 0 1-9 0C8.500 7 10 4.500 13 1z"/>') }));
  const due = Math.min(n, 12) - burned.size; // so viele Wünsche dürfen jetzt (nach-)übergeben werden
  const parts = [head, h('div', { class: 'scrolls', 'aria-label': `${13 - burned.size} von 13 Wünschen noch versiegelt` }, scrolls)];

  if (due > 0) {
    const note = h('p', { class: 'rauh-text' }, due > 1
      ? `Ein paar Rauhnächte sind ohne Übergabe vergangen – das ist in Ordnung. Du kannst heute ${due} Wünsche nachholen.`
      : 'Zünde eine Kerze an, wenn du magst, und denk an all deine Wünsche zugleich. Dann übergib einen davon – welcher es ist, entscheidet nicht dein Kopf.');
    const btn = h('button', { class: 'wish-btn', type: 'button', onclick: () => {
      btn.disabled = true;
      const rest = state.wishes.map((_, i) => i).filter((i) => !burned.has(i));
      const pick = rest[Math.floor(Math.random() * rest.length)];
      const el = scrolls[pick];
      el.classList.add('is-burning');
      sparks(el);
      setTimeout(() => {
        state.burned = [...burned, pick];
        save(key, state);
        rerender();
      }, calm() ? 0 : 2200);
    } }, 'Einen Wunsch übergeben');
    parts.push(note, h('div', { class: 'rauh-action' }, btn));
  } else if (!final) {
    parts.push(h('p', { class: 'rauh-text' }, burned.size === 12
      ? 'Alle zwölf Wünsche sind übergeben. Morgen öffnest du den dreizehnten – den, um den du dich selbst kümmern darfst.'
      : `Dein Wunsch für diese Nacht ist auf dem Weg. Du musst nicht wissen, welcher es war – das Universum weiß es. Achte heute Nacht auf deine Träume; man sagt, sie erzählen vom ${MONTHS[n - 1]}.`),
      h('p', { class: 'rauh-note' }, `${13 - burned.size} Wünsche ruhen noch versiegelt.`));
  } else {
    const last = state.wishes.find((_, i) => !burned.has(i));
    if (state.revealed) {
      parts.push(
        h('p', { class: 'rauh-reveal' }, `„${last}“`),
        h('p', { class: 'rauh-text' }, 'Diesen Wunsch legt das Leben in deine eigenen Hände. Du hast alles, was es braucht, um ihn wahr werden zu lassen. Schreib ihn ab und häng ihn dort auf, wo du ihn jeden Tag siehst.'));
    } else {
      const btn = h('button', { class: 'wish-btn', type: 'button', onclick: () => {
        state.revealed = true;
        save(key, state);
        launchSnow(40);
        rerender();
      } }, 'Den dreizehnten Wunsch öffnen');
      parts.push(h('p', { class: 'rauh-text' }, 'Zwölf Wünsche hat das Universum übernommen. Einer ist geblieben.'), h('div', { class: 'rauh-action' }, btn));
    }
  }
  box.replaceChildren(...parts);
}

/** Kleine Funken, die beim Übergeben eines Wunsches aufsteigen. */
function sparks(el) {
  if (calm()) return;
  const r = el.getBoundingClientRect();
  const layer = h('div', { class: 'sparks', 'aria-hidden': 'true', style: `left:${r.left + r.width / 2}px;top:${r.top + 6}px` });
  for (let i = 0; i < 16; i++) {
    layer.append(h('i', { style: `--x:${(Math.random() * 90 - 45).toFixed(0)}px;--y:${(-60 - Math.random() * 110).toFixed(0)}px;animation-delay:${(Math.random() * 0.9).toFixed(2)}s` }));
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 3200);
}
