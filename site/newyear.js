// Silvester (31. Dezember): Countdown bis Mitternacht. Neujahr (nur am 1. Januar): Glückwunsch.
// Gilt jedes Jahr, nach der Uhr des Handys. Texte stehen unter NEW_YEAR in content.js.
import { NEW_YEAR } from './content.js';

const pad = (n) => String(n).padStart(2, '0');

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

let timer = null;

/** onMidnight wird gerufen, sobald das neue Jahr beginnt, damit die App alles neu aufbaut. */
export function renderNewYear(onMidnight) {
  clearInterval(timer);
  const box = document.querySelector('#newyear');
  const now = new Date();
  const eve = now.getMonth() === 11 && now.getDate() === 31;
  const newYear = now.getMonth() === 0 && now.getDate() === 1;
  box.hidden = !eve && !newYear;
  if (eve) renderCountdown(box, now.getFullYear() + 1, onMidnight);
  else if (newYear) renderWish(box, now.getFullYear());
  else box.replaceChildren();
}

function renderCountdown(box, year, onMidnight) {
  const target = new Date(year, 0, 1).getTime();
  const clock = el('div', 'ny-clock');
  clock.setAttribute('role', 'timer');
  const [hours, minutes, seconds] = ['Stunden', 'Minuten', 'Sekunden'].map((label) => {
    const cell = el('span', 'ny-cell');
    const value = el('strong');
    cell.append(value, el('small', '', label));
    clock.append(cell);
    return value;
  });
  const tick = () => {
    const left = Math.ceil((target - Date.now()) / 1000);
    if (left <= 0) {
      clearInterval(timer);
      onMidnight();
      return;
    }
    hours.textContent = pad(Math.floor(left / 3600));
    minutes.textContent = pad(Math.floor(left / 60) % 60);
    seconds.textContent = pad(left % 60);
  };
  box.replaceChildren(
    el('span', 'eyebrow', 'Silvester'),
    el('h2', 'bday-title', `Bald beginnt ${year}`),
    clock,
    el('p', 'bday-text', NEW_YEAR.eve),
    el('p', 'bday-sign', NEW_YEAR.eveSign),
  );
  timer = setInterval(tick, 1000);
  tick();
}

function renderWish(box, year) {
  const button = el('button', 'wish-btn', 'Auf das neue Jahr anstoßen 🍾');
  button.type = 'button';
  button.addEventListener('click', () => {
    button.textContent = 'Zum Wohl, liebe Annett 🥂';
    button.disabled = true;
    launchFireworks(9);
  });
  const quote = el('blockquote', 'ny-quote');
  quote.append(el('p', '', `„${NEW_YEAR.quote.text}“`), el('cite', '', `— ${NEW_YEAR.quote.author}`));
  box.replaceChildren(
    el('span', 'eyebrow', 'Neujahr'),
    el('h2', 'bday-title', `Ein gutes neues Jahr ${year}, liebe Annett!`),
    ...NEW_YEAR.wish.map((p) => el('p', 'bday-text ny-text', p)),
    quote,
    el('p', 'bday-sign', NEW_YEAR.question),
    button,
  );
  launchFireworks(7);
}

/** Kurzes, stilles Feuerwerk – nicht bei „Bewegung reduzieren“. */
function launchFireworks(bursts) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#e0a94f', '#cf9a80', '#7fae8d', '#f0d08a', '#d9826b'];
  const layer = el('div', 'fireworks');
  layer.setAttribute('aria-hidden', 'true');
  for (let b = 0; b < bursts; b++) {
    const burst = el('div');
    burst.style.cssText = `left:${12 + Math.random() * 76}%;top:${10 + Math.random() * 45}%;color:${colors[b % colors.length]}`;
    const radius = 60 + Math.random() * 50;
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * 2 * Math.PI;
      const r = radius * (i % 2 ? 1 : 0.6);
      const spark = el('i');
      spark.style.cssText = `--x:${(Math.cos(angle) * r).toFixed(0)}px;--y:${(Math.sin(angle) * r).toFixed(0)}px;animation-delay:${(b * 0.55).toFixed(2)}s`;
      burst.append(spark);
    }
    layer.append(burst);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), bursts * 550 + 2500);
}
