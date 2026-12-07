'use strict';

/* ============================== Yardımcılar ============================== */
const $ = (s, r = document) => r.querySelector(s);
const TL = (n) => '₺' + Math.round(n).toLocaleString(LOCALE());
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ä/g, 'a').replace(/ß/g, 'ss');
const pad2 = (n) => String(n).padStart(2, '0');
const rand = (n) => Math.floor(Math.random() * n);

function hash(s) {
  let h = 2166136261;
  for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.2V20h13V10.2"/><path d="M10 20v-5h4v5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-3.6 3.9-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',
  pin: '<path d="M12 21s7-5.8 7-11.2A7 7 0 0 0 5 9.8C5 15.2 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.4"/>',
  ticket: '<path d="M3 8.5V7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v1.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17v-3.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14 6.5v11" stroke-dasharray="2 2.4"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  nav: '<path d="m4 11 16-7-7 16-2.2-6.8z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chevL: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  chevR: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  chevD: '<path d="m6 9.5 6 6 6-6"/>',
  bell: '<path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8" opacity=".55"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="3.5" y="8" width="17" height="11.5" rx="2.5"/><circle cx="16.5" cy="13.8" r="1" fill="currentColor"/>',
  shield: '<path d="M12 3.5 19 6v5.5c0 4.2-3 7.5-7 9-4-1.5-7-4.8-7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  external: '<path d="M14 5h5v5M19 5l-8 8M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 18.5v-10A1.5 1.5 0 0 1 6.5 7H11"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  map: '<path d="m3.5 6.5 5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>',
};
const ic = (n, s = 20, sw = 1.8) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg>`;

/* ============================== Tarih ve saat ============================== */
const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const dayDiff = (d) => Math.round((startOfDay(d) - startOfDay(new Date())) / 864e5);
const dkey = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const fmtTime = (d) => `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
const addMin = (d, m) => new Date(d.getTime() + m * 60000);
function dayLabel(d) {
  const n = dayDiff(d);
  if (n === 0) return t('today');
  if (n === 1) return t('tomorrow');
  return d.toLocaleDateString(LOCALE(), { weekday: 'short', day: 'numeric', month: 'short' });
}
const whenLabel = (e) => `${dayLabel(e.start)} · ${fmtTime(e.start)}`;
function countdown(ms) {
  if (ms <= 0) return t('started');
  const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  return d ? t('cd.d', { d, h }) : h ? t('cd.h', { h, m: mm }) : t('min', { m: mm });
}

/* Bugüne ayarlı etkinlik saati geçmişse yakın bir saate kaydırılır; demo her saatte dolu görünür. */
function computeStart(ev) {
  const d = startOfDay(new Date());
  const [h, m] = ev.time.split(':').map(Number);
  d.setDate(d.getDate() + ev.day);
  d.setHours(h, m, 0, 0);
  if (ev.day === 0) {
    const now = Date.now();
    if (d.getTime() < now + 60 * 60000) {
      const r = new Date(now + 90 * 60000);
      r.setMinutes(Math.ceil(r.getMinutes() / 15) * 15, 0, 0);
      if (r.getDate() === new Date().getDate() && r.getHours() * 60 + r.getMinutes() <= 21 * 60) return r;
      d.setDate(d.getDate() + 1);
    }
  }
  return d;
}
EVENTS.forEach((e) => { e.start = computeStart(e); });

/* ============================== Durum ============================== */
const KEY = 'kultour-demo-v1';
const seedState = () => ({
  city: 'eskisehir',
  interests: [],
  jeton: 120,
  cash: 0,
  tickets: SEED_TICKETS.map((t) => ({ ...t })),
  userEvents: [],
  listings: SEED_LISTINGS.map((l) => ({ ...l })),
});
function hydrate(s) {
  s.userEvents.forEach((e) => { e.start = new Date(e.start); });
  return s;
}
function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return hydrate(JSON.parse(raw));
  } catch (e) { /* depolama kapalıysa tohum veriyle devam */ }
  return hydrate(seedState());
}
let state = loadState();
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* yoksay */ } }

let nav = [{ screen: 'home' }];
const S = { q: '', city: 'all', date: null, cat: 'all' }; // arama filtreleri
const P = { seg: 'up' }; // profil bilet sekmesi
let exp = { mode: 'before', hours: 2 }; // çevre & rota ayarları
let SH = null; // açık alt sayfa
const saleTimers = {};

const cur = () => nav[nav.length - 1];
const allEvents = () => EVENTS.concat(state.userEvents);
const evById = (id) => allEvents().find((e) => e.id === id);
const cityById = (id) => CITIES.find((c) => c.id === id) || CITIES[0];
const catOf = (id) => CATS.find((c) => c.id === id) || CATS[0];
const ticket = (id) => state.tickets.find((t) => t.id === id);
const eventsIn = (cityId) => allEvents().filter((e) => e.city === cityId && e.start.getTime() >= Date.now() - 30 * 60000).sort((a, b) => a.start - b.start);
const priceLabel = (e) => (e.price === 0 ? t('free') : e.price == null ? t('noPrice') : TL(e.price));

/* Görüntülenecek (çevrilmiş) metinler. Harita aramaları özgün Türkçe adları kullanmaya devam eder. */
const catName = (c) => dt('cats', c.id, null, c.name);
const srcName = (k) => dt('src', k, null, SRC[k].n);
const evTitle = (e) => dt('events', e.id, 'title', e.title);
const evDesc = (e) => (e.id.startsWith('u') && e.src === 'topluluk' ? t('ue.desc') : dt('events', e.id, 'desc', e.desc));
const evOrg = (e) => (e.id.startsWith('u') && e.src === 'topluluk' ? t('ue.org') : dt('orgs', e.org, null, e.org));
const plName = (p) => dt('places', p.id, 'name', p.name);
const plDesc = (p) => dt('places', p.id, 'desc', p.desc);
const cityBlurb = (c) => dt('cities', c.id, 'blurb', c.blurb);
const firstTime = (c) => t('guide.first', { loc: c.loc, name: c.name });
function seatLabel(s) {
  const str = String(s);
  if (str === 'Serbest giriş') return t('seat.free');
  if (str === 'Atölye girişi') return t('seat.workshop');
  let m = str.match(/^Masa (\d+)$/); if (m) return t('seat.table', { n: m[1] });
  m = str.match(/^Kapı (\d+)$/); if (m) return t('seat.gate', { n: m[1] });
  return str;
}
const guaranteed = (face) => Math.round((face * GUARANTEE_RATIO) / 10) * 10;
const netOf = (price) => Math.round(price * (1 - COMMISSION));

/* ============================== Mesafe ve rota planı ============================== */
function haversine(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
function leg(a, b) {
  const km = haversine(a, b) * 1.3; // kuş uçuşu → yol payı
  const walk = Math.max(2, Math.round((km / 4.8) * 60));
  if (walk <= 20) return { mode: 'walk', min: walk, km };
  return { mode: 'car', min: Math.max(6, Math.round((km / 28) * 60) + 3), km };
}
const legLabel = (l) => t(l.mode === 'walk' ? 'leg.walk' : 'leg.car', { m: l.min });
const fmtKm = (km) => km.toLocaleString(LOCALE(), { maximumFractionDigits: 1 }) + ' km';

function orderStops(list, venue, mode) {
  const far = [...list].sort((a, b) => haversine(b.coord, venue) - haversine(a.coord, venue)); // uzaktan yakına
  return mode === 'before' ? far : far.reverse();
}
function chainCost(list, venue, mode) {
  const o = orderStops(list, venue, mode);
  let t = 0, prev = mode === 'after' ? venue : null;
  o.forEach((p) => { if (prev) t += leg(prev, p.coord).min; t += p.dur; prev = p.coord; });
  if (mode === 'before' && o.length) t += leg(o[o.length - 1].coord, venue).min;
  return t;
}
/* Duraklar yalnızca açık oldukları saatlerde önerilir: gündüz mekânları 09:00–18:00, akşam da gezilebilenler 23:30'a kadar. */
const OPEN_FROM = 9 * 60, DAY_TO = 18 * 60, NIGHT_TO = 23 * 60 + 30;
const minOfDay = (d) => d.getHours() * 60 + d.getMinutes();
function stopsOpen(plan) {
  if (plan.mode === 'before' && plan.leave.getTime() < Date.now()) return false; // yola çıkış saati geçmişte kalmasın
  return plan.items.every((it) => {
    if (it.kind !== 'stop') return true;
    const sameDay = it.start.getDate() === it.end.getDate();
    return sameDay && minOfDay(it.start) >= OPEN_FROM && minOfDay(it.end) <= (it.place.night ? NIGHT_TO : DAY_TO);
  });
}
function schedule(e, mode, stops) {
  const venue = e.coord;
  const items = [];
  const user = cityById(e.city).coord;
  if (mode === 'before') {
    let cur_t = addMin(e.start, -15), next = venue;
    items.unshift({ kind: 'venue', time: cur_t, label: t('plan.beThere'), note: t('plan.entry') });
    for (let i = stops.length - 1; i >= 0; i--) {
      const p = stops[i], l = leg(p.coord, next);
      const end = addMin(cur_t, -l.min), start = addMin(end, -p.dur);
      items.unshift({ kind: 'leg', leg: l });
      items.unshift({ kind: 'stop', place: p, start, end });
      cur_t = start; next = p.coord;
    }
    const first = stops[0];
    const toFirst = leg(user, first ? first.coord : venue);
    const leave = addMin(first ? items[0].start : addMin(e.start, -15), -toFirst.min);
    return { mode, stops, items, leave, toFirst, total: Math.round((addMin(e.start, -15) - leave) / 60000) };
  }
  let cur_t = addMin(e.start, e.dur + 10), prev = venue;
  items.push({ kind: 'venue', time: addMin(e.start, e.dur), label: t('plan.ends'), note: t('plan.exit') });
  stops.forEach((p) => {
    const l = leg(prev, p.coord);
    const start = addMin(cur_t, l.min), end = addMin(start, p.dur);
    items.push({ kind: 'leg', leg: l });
    items.push({ kind: 'stop', place: p, start, end });
    cur_t = end; prev = p.coord;
  });
  return { mode, stops, items, leave: addMin(e.start, e.dur), total: Math.round((cur_t - addMin(e.start, e.dur)) / 60000) };
}
function buildPlan(e, mode, budget) {
  const venue = e.coord;
  const cands = PLACES.filter((p) => p.city === e.city).sort((a, b) => haversine(a.coord, venue) - haversine(b.coord, venue));
  const chosen = [];
  for (const p of cands) {
    if (chosen.length >= 3) break;
    const trial = [...chosen, p];
    if (chainCost(trial, venue, mode) <= budget && stopsOpen(schedule(e, mode, orderStops(trial, venue, mode)))) chosen.push(p);
  }
  return schedule(e, mode, orderStops(chosen, venue, mode));
}

function mapSvg(e, plan) {
  const W = 342, H = 160, padv = 28;
  const pts = [];
  const venue = { coord: e.coord, kind: 'venue' };
  if (plan.mode === 'before') { plan.stops.forEach((p, i) => pts.push({ coord: p.coord, n: i + 1 })); pts.push(venue); }
  else { pts.push(venue); plan.stops.forEach((p, i) => pts.push({ coord: p.coord, n: i + 1 })); }
  const lat0 = pts.reduce((a, p) => a + p.coord[0], 0) / pts.length;
  const kx = Math.cos((lat0 * Math.PI) / 180);
  const xs = pts.map((p) => p.coord[1] * kx), ys = pts.map((p) => -p.coord[0]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const spanX = Math.max(maxX - minX, 1e-4), spanY = Math.max(maxY - minY, 1e-4);
  const sc = Math.min((W - 2 * padv) / spanX, (H - 2 * padv) / spanY);
  const ox = (W - spanX * sc) / 2, oy = (H - spanY * sc) / 2;
  const P2 = pts.map((p, i) => [ox + (xs[i] - minX) * sc, oy + (ys[i] - minY) * sc]);

  // dekoratif "sokaklar"
  let seed = hash(e.id) | 1;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
  let streets = '';
  for (let i = 0; i < 7; i++) {
    const y1 = rnd() * H, y2 = rnd() * H;
    streets += `<path d="M-10 ${y1.toFixed(0)} Q ${(W / 2).toFixed(0)} ${(rnd() * H).toFixed(0)} ${W + 10} ${y2.toFixed(0)}" stroke="#fff" stroke-width="${(2 + rnd() * 3).toFixed(1)}" fill="none" opacity=".8"/>`;
  }
  for (let i = 0; i < 4; i++) {
    const x1 = rnd() * W, x2 = rnd() * W;
    streets += `<path d="M${x1.toFixed(0)} -10 Q ${(rnd() * W).toFixed(0)} ${(H / 2).toFixed(0)} ${x2.toFixed(0)} ${H + 10}" stroke="#fff" stroke-width="${(2 + rnd() * 2.5).toFixed(1)}" fill="none" opacity=".75"/>`;
  }
  const park = `<rect x="${(rnd() * 200 + 10).toFixed(0)}" y="${(rnd() * 70 + 8).toFixed(0)}" width="70" height="40" rx="14" fill="#d3ecd9"/>`;
  const route = P2.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  const pins = pts.map((p, i) => {
    const [x, y] = P2[i].map((v) => v.toFixed(1));
    if (p.kind === 'venue') return `<g transform="translate(${x} ${y})"><circle r="15" fill="#ff6a4d" opacity=".22"/><circle r="10" fill="#ff6a4d" stroke="#fff" stroke-width="3"/><text y="4" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">★</text></g>`;
    return `<g transform="translate(${x} ${y})"><circle r="11" fill="#5b3df5" stroke="#fff" stroke-width="3"/><text y="4.2" text-anchor="middle" font-size="11.5" fill="#fff" font-weight="800">${p.n}</text></g>`;
  }).join('');
  return `<div class="map"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('map.aria')}"><rect width="${W}" height="${H}" fill="#e6ebf5"/>${park}${streets}<polyline points="${route}" fill="none" stroke="#5b3df5" stroke-width="3.2" stroke-dasharray="1 7" stroke-linecap="round" stroke-linejoin="round"/>${pins}</svg><span class="cap">${t('map.cap')}</span></div>`;
}

function gmapsRoute(e, plan) {
  const city = cityById(e.city);
  const q = (s) => encodeURIComponent(`${s}, ${city.name}`);
  const st = plan.stops;
  let origin = '', dest, wps;
  if (plan.mode === 'before' || !st.length) { dest = q(e.venue); wps = st.map((p) => q(p.name)); }
  else { origin = q(e.venue); dest = q(st[st.length - 1].name); wps = st.slice(0, -1).map((p) => q(p.name)); }
  return `https://www.google.com/maps/dir/?api=1${origin ? '&origin=' + origin : ''}&destination=${dest}${wps.length ? '&waypoints=' + wps.join('%7C') : ''}&travelmode=walking`;
}
const gmapsPlace = (p, city) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ', ' + city.name)}`;

/* ============================== Parçalar ============================== */
function poster(e, cls = '', badges = '') {
  const c = catOf(e.cat), h = hash(e.id);
  return `<div class="poster ${cls}" style="--g1:${c.g[0]};--g2:${c.g[1]};--x:${40 + (h % 40)}%;--y:${-40 + ((h >> 3) % 30)}%">${badges ? `<div class="pbadges">${badges}</div>` : ''}<span class="poster-emoji">${c.emoji}</span></div>`;
}
const srcChip = (e) => `<span class="src ${SRC[e.src].c}">${srcName(e.src)}</span>`;
const priceHtml = (e) => `<span class="price ${e.price === 0 ? 'free' : ''}">${priceLabel(e)}</span>`;

function cardBig(e, ad) {
  const badges = (ad ? `<span class="pbadge ad">${t('sponsored')} · ${cityById(e.city).name}</span>` : e.sponsored ? `<span class="pbadge ad">${t('sponsored')}</span>` : '');
  return `<button class="card-big" data-act="event" data-id="${e.id}">
    ${poster(e, '', badges)}
    <div class="cb-body">
      <div class="cb-title">${esc(evTitle(e))}</div>
      <div class="cb-meta">${ic('calendar', 13)}${whenLabel(e)}</div>
      <div class="cb-meta">${ic('pin', 13)}${esc(e.venue)}</div>
      <div class="cb-foot">${priceHtml(e)}${srcChip(e)}</div>
    </div></button>`;
}
function rowEv(e) {
  return `<button class="row-ev" data-act="event" data-id="${e.id}">
    ${poster(e)}
    <div class="re-body">
      <div class="re-title">${esc(evTitle(e))}</div>
      <div class="re-meta">${whenLabel(e)} · ${esc(e.venue)}</div>
      <div class="re-foot">${priceHtml(e)}${srcChip(e)}${e.sponsored ? `<span class="src com">${t('sponsored')}</span>` : ''}</div>
    </div></button>`;
}
function guideCardHtml(c) {
  const ps = PLACES.filter((p) => p.city === c.id).slice(0, 3);
  return `<button class="guide-card" style="--g1:${c.g[0]};--g2:${c.g[1]}" data-act="guide" data-id="${c.id}">
    <div class="gt">${t('guide.tag')}</div>
    <h3>${esc(firstTime(c))}</h3>
    <p>${t('guide.cardP')}</p>
    <div class="gp">${ps.map((p) => `<span>${p.emoji} ${esc(plName(p).split(':')[0])}</span>`).join('')}</div>
    <span class="ge">${c.emoji}</span></button>`;
}

function qrSvg(seedStr, size = 172) {
  const N = 25;
  let seed = hash(seedStr) | 1;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return (seed >>> 0) / 4294967296; };
  const finder = (x, y) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
  let d = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (finder(x, y)) continue;
    if (rnd() > 0.52) d += `M${x} ${y}h1v1h-1z`;
  }
  const f = (ox, oy) => `<path fill-rule="evenodd" d="M${ox} ${oy}h7v7h-7zM${ox + 1} ${oy + 1}v5h5v-5z"/><rect x="${ox + 2}" y="${oy + 2}" width="3" height="3"/>`;
  return `<svg width="${size}" height="${size}" viewBox="-1 -1 ${N + 2} ${N + 2}" shape-rendering="crispEdges" fill="#15132a"><rect x="-1" y="-1" width="${N + 2}" height="${N + 2}" fill="#fff"/><path d="${d}"/>${f(0, 0)}${f(N - 7, 0)}${f(0, N - 7)}</svg>`;
}

/* ============================== Ekranlar ============================== */
const VIEWS = {};

VIEWS.home = () => {
  const city = cityById(state.city);
  const all = eventsIn(city.id);
  const picks = state.interests.length ? all.filter((e) => state.interests.includes(e.cat)) : all;
  const ads = allEvents().filter((e) => e.sponsored && e.city !== city.id && e.start.getTime() > Date.now());
  const soon = all.filter((e) => dayDiff(e.start) <= 1);
  const gov = all.filter((e) => e.src === 'belediye');
  const others = CITIES.filter((c) => c.id !== city.id);
  const lang = LANGS.find((l) => l.id === LANG);
  return `<div class="scroll">
    <div class="home-head">
      <div class="brand-mark"><span class="bm-logo">K</span><span class="bm-name">Kultour</span></div>
      <div class="hh-right">
        <button class="city-btn" data-act="sheet" data-sheet="city">${ic('pin', 16, 2)}<span>${city.name}</span>${ic('chevD', 14, 2.4)}</button>
        <button class="icon-btn lang-btn" data-act="sheet" data-sheet="lang" aria-label="${t('home.lang')}">${lang.id.toUpperCase()}</button>
        <button class="icon-btn" data-act="bell">${ic('bell', 20)}<i class="dot"></i></button>
      </div>
    </div>
    <h1 class="hero-title">${esc(t('home.heroA', { loc: city.loc, name: city.name }))}<br><span>${esc(t('home.heroB', { loc: city.loc, name: city.name }))}</span></h1>
    <button class="fake-search" data-act="tab" data-tab="search">${ic('search', 18)}<span>${t('home.search')}</span></button>
    <div class="chips scroll-x">
      <button class="chip ${state.interests.length ? '' : 'on'}" data-act="interest" data-id="all">${t('home.all')}</button>
      ${CATS.map((c) => `<button class="chip ${state.interests.includes(c.id) ? 'on' : ''}" data-act="interest" data-id="${c.id}">${c.emoji} ${catName(c)}</button>`).join('')}
    </div>

    <div class="sec"><h2>${t('home.forYou')}</h2><span>${t('nEvents', { n: picks.length })}</span></div>
    ${picks.length || ads.length ? `<div class="hscroll scroll-x">${ads.slice(0, 1).map((e) => cardBig(e, true)).join('')}${picks.map((e) => cardBig(e)).join('')}</div>` : `<div class="empty"><div class="em">🔍</div><b>${t('home.emptyB')}</b>${t('home.emptyT')}</div>`}

    <button class="banner" data-act="sheet" data-sheet="add">
      <span class="bi">📣</span>
      <span><b>${t('home.addB')}</b><small>${t('home.addS', { n: JETON_PER_EVENT })}</small></span>
      <span class="go">${ic('plus', 18, 2.4)}</span>
    </button>

    <div class="sec"><h2>${t('home.soon')}</h2><span>${t('nEvents', { n: soon.length })}</span></div>
    <div class="list">${(soon.length ? soon : all.slice(0, 3)).map(rowEv).join('') || `<div class="empty">${t('home.noSoon')}</div>`}</div>

    <button class="banner teal" data-act="guide" data-id="${city.id}">
      <span class="bi">🧭</span>
      <span><b>${esc(firstTime(city))}</b><small>${t('home.guideS')}</small></span>
      <span class="go">${ic('chevR', 18, 2.4)}</span>
    </button>

    ${gov.length ? `<div class="sec"><h2>${t('home.gov')}</h2><span>${t('nEvents', { n: gov.length })}</span></div><div class="list">${gov.map(rowEv).join('')}</div>` : ''}

    <div class="sec"><h2>${t('home.others')}</h2></div>
    <div class="chips scroll-x" style="margin-top:0">${others.map((c) => `<button class="chip" data-act="search-city" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}</div>
  </div>`;
};

function searchEvents() {
  const q = norm(S.q.trim());
  return allEvents().filter((e) => {
    if (e.start.getTime() < Date.now() - 30 * 60000) return false;
    if (S.city !== 'all' && e.city !== S.city) return false;
    if (S.cat !== 'all' && e.cat !== S.cat) return false;
    if (S.date && dkey(e.start) !== S.date) return false;
    // Hem özgün Türkçe hem çevrilmiş metinde arar.
    if (q && !norm(`${e.title} ${evTitle(e)} ${e.venue} ${cityById(e.city).name} ${catOf(e.cat).name} ${catName(catOf(e.cat))} ${e.org} ${evOrg(e)}`).includes(q)) return false;
    return true;
  }).sort((a, b) => a.start - b.start);
}
function searchResults() {
  const list = searchEvents();
  const qn = norm(S.q.trim());
  const guideCity = S.city !== 'all' ? cityById(S.city) : CITIES.find((c) => qn && norm(c.name) === qn);
  const dl = S.date ? dayLabel(new Date(S.date + 'T12:00:00')) : t('search.allDates');
  return `${guideCity ? guideCardHtml(guideCity) : ''}
    <div class="result-head"><b>${t('nEvents', { n: list.length })}</b><span>${dl}</span></div>
    ${list.length ? `<div class="list">${list.map(rowEv).join('')}</div>` : `<div class="empty"><div class="em">🗓️</div><b>${t('search.emptyB')}</b>${t('search.emptyT')}<div style="margin-top:14px"><button class="btn soft sm" data-act="search-clear">${t('search.clear')}</button></div></div>`}`;
}
VIEWS.search = () => {
  const days = Array.from({ length: 10 }, (_, i) => addDays(startOfDay(new Date()), i));
  return `<div class="scroll">
    <h1 class="page-title">${t('search.title')}</h1>
    <label class="searchbox">${ic('search', 18)}<input id="q" type="search" placeholder="${esc(t('search.ph'))}" value="${esc(S.q)}" autocomplete="off"></label>
    <div class="chips scroll-x">
      <button class="chip ${S.city === 'all' ? 'on' : ''}" data-act="search-city" data-id="all">${t('search.allCities')}</button>
      ${CITIES.map((c) => `<button class="chip ${S.city === c.id ? 'on' : ''}" data-act="search-city" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}
    </div>
    <div class="datestrip scroll-x">
      <button class="dchip all ${S.date ? '' : 'on'}" data-act="search-date" data-id="">${t('search.allDays')}</button>
      ${days.map((d) => `<button class="dchip ${S.date === dkey(d) ? 'on' : ''}" data-act="search-date" data-id="${dkey(d)}"><small>${dayDiff(d) === 0 ? t('today') : d.toLocaleDateString(LOCALE(), { weekday: 'short' })}</small><b>${d.getDate()}</b></button>`).join('')}
    </div>
    <div class="chips scroll-x">
      <button class="chip ${S.cat === 'all' ? 'on' : ''}" data-act="search-cat" data-id="all">${t('search.allCats')}</button>
      ${CATS.map((c) => `<button class="chip ${S.cat === c.id ? 'on' : ''}" data-act="search-cat" data-id="${c.id}">${c.emoji} ${catName(c)}</button>`).join('')}
    </div>
    <div id="results">${searchResults()}</div>
  </div>`;
};

/* ---- Etkinlik detayı ---- */
VIEWS.event = (tt) => {
  const e = evById(tt.id);
  if (!e) return `<div class="scroll"><div class="empty">${t('ev.notFound')}</div></div>`;
  const tab = tt.tab || 'info';
  const mine = state.tickets.find((x) => x.eventId === e.id && (x.status === 'active' || x.status === 'listed'));
  const body = tab === 'explore' ? evExplore(e) : tab === 'tickets' ? evTickets(e) : evInfo(e);
  const city = cityById(e.city);
  return `<div class="scroll nopad">
    <div class="float-bar"><button class="fab" data-act="back" aria-label="${t('back')}">${ic('chevL', 20, 2.2)}</button></div>
    ${poster(e, 'ev-hero', e.sponsored ? `<span class="pbadge ad">${t('sponsored')}</span>` : '')}
    <div class="ev-sheet">
      <div class="ev-tags"><span class="src org">${catOf(e.cat).emoji} ${catName(catOf(e.cat))}</span>${srcChip(e)}</div>
      <h1>${esc(evTitle(e))}</h1>
      <div class="ev-meta">
        <div>${ic('calendar', 18)}<span>${dayLabel(e.start)}, ${fmtTime(e.start)} – ${fmtTime(addMin(e.start, e.dur))}</span></div>
        <div>${ic('pin', 18)}<span>${esc(e.venue)} · ${city.name}</span></div>
      </div>
      <div class="seg">
        <button class="${tab === 'info' ? 'on' : ''}" data-act="event-tab" data-tab="info">${t('ev.tabInfo')}</button>
        <button class="${tab === 'explore' ? 'on' : ''}" data-act="event-tab" data-tab="explore">${t('ev.tabExplore')}</button>
        <button class="${tab === 'tickets' ? 'on' : ''}" data-act="event-tab" data-tab="tickets">${t('ev.tabTickets')}</button>
      </div>
      ${body}
    </div>
  </div>${ctaBar(e, mine, tab)}`;
};
function ctaBar(e, mine, tab) {
  if (tab === 'explore') return '';
  if (mine) {
    return `<div class="cta-bar"><button class="btn ghost grow" data-act="ticket" data-id="${mine.id}">${ic('ticket', 18)} ${t('cta.myTicket')}</button><button class="btn accent grow" data-act="sheet" data-sheet="sell" data-id="${mine.id}">${ic('swap', 18)} ${t('cta.sell')}</button></div>`;
  }
  const free = e.price === 0;
  return `<div class="cta-bar"><div class="cta-price"><small>${free ? t('cta.entry') : t('cta.official')}</small><b>${priceLabel(e)}</b></div><button class="btn primary grow" data-act="buy" data-id="${e.id}">${free ? t('cta.reserve') : t('cta.buy')}</button></div>`;
}
function evInfo(e) {
  const city = cityById(e.city);
  const l = leg(city.coord, e.coord);
  const km = haversine(city.coord, e.coord) * 1.3;
  const resale = state.listings.filter((x) => x.eventId === e.id);
  const hrs = (Math.round(e.dur / 6) / 10).toLocaleString(LOCALE());
  return `
    <div class="box"><h4>${t('info.about')}</h4><p>${esc(evDesc(e))}</p></div>
    <div class="box">
      <div class="kv"><span>${t('info.org')}</span><b>${esc(evOrg(e))}</b></div>
      <div class="kv"><span>${t('info.src')}</span><b>${srcName(e.src)}</b></div>
      <div class="kv"><span>${t('info.dur')}</span><b>${t('info.hours', { h: hrs })}</b></div>
      <div class="kv"><span>${t('info.price')}</span><b>${priceLabel(e)}</b></div>
      ${e.seats ? `<div class="kv"><span>${t('info.seats')}</span><b>${e.seats}</b></div>` : ''}
    </div>
    <button class="banner teal" style="margin:0 0 12px;width:100%" data-act="event-tab" data-tab="explore">
      <span class="bi">🧭</span><span><b>${t('info.exploreB')}</b><small>${t('info.exploreS', { km: fmtKm(km), leg: legLabel(l) })}</small></span><span class="go">${ic('chevR', 18, 2.4)}</span>
    </button>
    ${resale.length ? `<button class="box" style="width:100%;text-align:left" data-act="event-tab" data-tab="tickets"><h4>${ic('swap', 15)} ${t('info.resaleB', { n: resale.length })}</h4><p>${t('info.resaleT', { p: TL(Math.min(...resale.map((x) => x.price))) })}</p></button>` : ''}`;
}
function evExplore(e) {
  const city = cityById(e.city);
  const plan = buildPlan(e, exp.mode, exp.hours * 60);
  const km = haversine(city.coord, e.coord) * 1.3;
  const walk = Math.round((km / 4.8) * 60), car = Math.max(5, Math.round((km / 28) * 60) + 3);
  const before = exp.mode === 'before';
  const arrive = addMin(e.start, -15);
  const items = plan.items.map((it) => {
    if (it.kind === 'leg') return `<div class="tl-item"><div></div><div class="tl-dot"></div><div class="tl-leg">${legLabel(it.leg)}</div></div>`;
    if (it.kind === 'venue') {
      return `<div class="tl-item"><div class="tl-time">${fmtTime(it.time)}<small>${before ? t('exp.arrive') : t('exp.end')}</small></div><div class="tl-dot v"><i></i></div>
        <div class="tl-card venue"><div class="tt"><span class="e">${catOf(e.cat).emoji}</span>${it.label}</div><p>${esc(e.venue)} · ${it.note}</p></div></div>`;
    }
    const p = it.place;
    return `<div class="tl-item"><div class="tl-time">${fmtTime(it.start)}<small>${t('min', { m: p.dur })}</small></div><div class="tl-dot"><i></i></div>
      <div class="tl-card"><div class="tt"><span class="e">${p.emoji}</span>${esc(plName(p))}</div><p>${esc(plDesc(p))}</p>
      <div class="tm"><span>${fmtTime(it.start)} – ${fmtTime(it.end)}</span><a href="${gmapsPlace(p, city)}" target="_blank" rel="noopener">${t('exp.openMap')} ${ic('external', 12, 2.2)}</a></div></div></div>`;
  }).join('');
  const stats = before
    ? `<div><small>${t('exp.leave')}</small><b>${fmtTime(plan.leave)}</b></div><div><small>${t('plan.beThere')}</small><b>${fmtTime(arrive)}</b></div><div class="hl"><small>${t('exp.event')}</small><b>${fmtTime(e.start)}</b></div>`
    : `<div class="hl"><small>${t('plan.ends')}</small><b>${fmtTime(addMin(e.start, e.dur))}</b></div><div><small>${t('exp.tourDur')}</small><b>${t('min', { m: plan.total })}</b></div><div><small>${t('exp.routeEnds')}</small><b>${fmtTime(addMin(addMin(e.start, e.dur), plan.total))}</b></div>`;
  return `
    <div class="loc-card"><div class="lp">${ic('pin', 20, 2)}</div><div><b>${t('exp.locB', { km: fmtKm(km) })}</b><small>${t('exp.locS', { w: walk, c: car })}</small></div></div>
    <div class="mini-seg">
      <button class="${before ? 'on' : ''}" data-act="exp-mode" data-mode="before">${t('exp.before')}</button>
      <button class="${!before ? 'on' : ''}" data-act="exp-mode" data-mode="after">${t('exp.after')}</button>
    </div>
    <div class="chips flush">${[1, 2, 3].map((h) => `<button class="chip ${exp.hours === h ? 'on' : ''}" data-act="exp-hours" data-h="${h}">${ic('clock', 14, 2)} ${t('exp.hours', { h })}</button>`).join('')}</div>
    <div class="plan-stats">${stats}</div>
    ${plan.stops.length ? mapSvg(e, plan) : ''}
    <div class="tl">${items}</div>
    ${plan.stops.length ? '' : `<div class="note warn">${ic('clock', 16)}<span>${t('exp.noStops')}</span></div>`}
    <div class="btn-row">
      <a class="btn ghost" href="${gmapsRoute(e, plan)}" target="_blank" rel="noopener">${ic('map', 18)} Google Maps</a>
      <button class="btn primary" data-act="sheet" data-sheet="transport" data-id="${e.id}">${ic('nav', 18)} ${t('exp.yandex')}</button>
    </div>
    <div class="note">${ic('info', 16)}<span>${t('exp.note')}</span></div>`;
}
function evTickets(e) {
  const ls = state.listings.filter((l) => l.eventId === e.id).sort((a, b) => a.price - b.price);
  const off = `<div class="mk-row"><div class="avatar">🎟️</div><div class="mi"><b>${t('tk.official')}</b><small>${esc(evOrg(e))}${e.seats ? ` · ${t('tk.quota', { n: e.seats })}` : ''}</small></div><div class="mk-price"><b>${priceLabel(e)}</b></div><button class="btn primary sm" data-act="buy" data-id="${e.id}">${e.price === 0 ? t('tk.reserve') : t('tk.buy')}</button></div>`;
  const rows = ls.map((l) => {
    const cheaper = e.price > l.price;
    return `<div class="mk-row"><div class="avatar">${esc(l.seller[0])}</div><div class="mi"><b>${l.mine ? t('tk.yours') : esc(l.seller)}</b><small>${ic('shield', 13, 2)} ${t('tk.verified')}</small></div>
      <div class="mk-price"><b>${TL(l.price)}</b>${cheaper ? `<s>${TL(e.price)}</s>` : ''}</div>
      ${l.mine ? `<span class="status lst">${t('tk.listed')}</span>` : `<button class="btn accent sm" data-act="buy" data-id="${e.id}" data-l="${l.id}">${t('tk.buy')}</button>`}</div>`;
  }).join('');
  return `${off}
    <div class="sec" style="margin:18px 0 10px"><h2 style="font-size:16px">${t('tk.resaleH')}</h2><span>${ls.length}</span></div>
    ${rows || `<div class="empty" style="padding:20px"><b>${t('tk.noResaleB')}</b>${t('tk.noResaleT')}</div>`}
    <div class="note">${ic('shield', 16)}<span>${t('tk.note')}</span></div>`;
}

/* ---- Şehir rehberi ---- */
VIEWS.guide = (tt) => {
  const c = cityById(tt.id);
  const ps = PLACES.filter((p) => p.city === c.id);
  const evs = eventsIn(c.id).slice(0, 4);
  const route = ps.slice(0, 4);
  const gm = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(route[route.length - 1].name + ', ' + c.name)}&waypoints=${route.slice(0, -1).map((p) => encodeURIComponent(p.name + ', ' + c.name)).join('%7C')}&travelmode=walking`;
  return `<div class="scroll nopad">
    <div class="float-bar"><button class="fab" data-act="back" aria-label="${t('back')}">${ic('chevL', 20, 2.2)}</button></div>
    <div class="poster guide-hero" style="--g1:${c.g[0]};--g2:${c.g[1]}"><span class="poster-emoji">${c.emoji}</span></div>
    <div class="ev-sheet" style="margin-top:-30px">
      <div class="ev-tags"><span class="src org">${t('guide.tag')}</span></div>
      <h1>${esc(firstTime(c))}</h1>
      <p style="color:var(--ink2);font-size:14px;line-height:1.5;margin:8px 0 16px">${esc(t('guide.p', { blurb: cityBlurb(c) }))}</p>
      <div class="sec" style="margin:0 0 10px"><h2 style="font-size:16px">${t('guide.mustSee')}</h2><span>${t('guide.nPlaces', { n: ps.length })}</span></div>
      ${ps.map((p) => `<a class="place" href="${gmapsPlace(p, c)}" target="_blank" rel="noopener"><div class="pe">${p.emoji}</div><div class="pb"><b>${esc(plName(p))}</b><small>${esc(plDesc(p))}</small><div class="pd">~${t('min', { m: p.dur })}</div></div><span class="go">${ic('external', 16, 2)}</span></a>`).join('')}
      <a class="btn primary block" style="margin:8px 0 18px" href="${gm}" target="_blank" rel="noopener">${ic('map', 18)} ${t('guide.walk')}</a>
      ${evs.length ? `<div class="sec" style="margin:0 0 10px"><h2 style="font-size:16px">${t('guide.upcoming')}</h2></div><div class="list" style="padding:0">${evs.map(rowEv).join('')}</div>` : ''}
    </div>
  </div>`;
};

/* ---- Profil ---- */
function tkCard(tk) {
  const e = evById(tk.eventId);
  let chip = '', actions = '';
  const detail = `<button class="btn ghost sm" data-act="ticket" data-id="${tk.id}">${t('prof.detail')}</button>`;
  if (tk.status === 'active') {
    chip = `<span class="status act">${ic('clock', 12, 2.2)} ${e.start > Date.now() ? t('prof.toEvent', { cd: countdown(e.start - Date.now()) }) : t('prof.started')}</span>`;
    actions = `${detail}<button class="btn accent sm" data-act="sheet" data-sheet="sell" data-id="${tk.id}">${t('cta.sell')}</button>`;
  } else if (tk.status === 'listed') {
    chip = `<span class="status lst">${ic('swap', 12, 2.2)} ${t('prof.listedAt', { p: TL(tk.listPrice) })}</span>`;
    actions = `${detail}<button class="btn soft sm" data-act="unlist" data-id="${tk.id}">${t('prof.unlist')}</button>`;
  } else if (tk.status === 'sold') {
    chip = `<span class="status sld">${ic('check', 12, 2.6)} ${t('prof.soldFor', { p: TL(tk.soldFor) })}</span>`;
    actions = detail;
  } else {
    chip = `<span class="status usd">${t('prof.used')}</span>`;
    actions = detail;
  }
  return `<div class="tk"><div class="tk-top">${poster(e)}<div class="tk-body"><b>${esc(evTitle(e))}</b><small>${dayLabel(e.start)} · ${fmtTime(e.start)} · ${esc(e.venue)}</small><small>${esc(seatLabel(tk.seat))} · ${esc(seatLabel(tk.gate))}</small>${chip}</div></div><div class="tk-actions">${actions}</div></div>`;
}
VIEWS.profile = () => {
  const tk = state.tickets;
  const groups = {
    up: tk.filter((x) => x.status === 'active'),
    on: tk.filter((x) => x.status === 'listed'),
    past: tk.filter((x) => x.status === 'sold' || x.status === 'used'),
  };
  const list = groups[P.seg];
  const emptyMsg = { up: ['🎟️', ...t('prof.emptyUp')], on: ['🔁', ...t('prof.emptyOn')], past: ['🗂️', ...t('prof.emptyPast')] }[P.seg];
  const city = cityById(state.city);
  const lang = LANGS.find((l) => l.id === LANG);
  return `<div class="scroll">
    <div class="prof-head"><div class="av">DK</div><div><b>Deniz Kaya</b><small>${t('prof.added', { city: city.name, n: state.userEvents.length })}</small></div></div>
    <div class="wallet">
      <div class="wcard cash"><small>${ic('wallet', 15, 2)} ${t('prof.cash')}</small><b>${TL(state.cash)}</b><em>${t('prof.cashNote')}</em><button data-act="withdraw">${t('prof.withdraw')}</button></div>
      <div class="wcard jeton"><small>${ic('coin', 15, 2)} ${t('prof.jeton')}</small><b>${state.jeton}</b><em>${t('prof.jetonNote', { p: TL(state.jeton) })}</em><button data-act="sheet" data-sheet="add">${t('prof.earn')}</button></div>
    </div>
    <div class="sec" id="tk-anchor"><h2>${t('prof.myTickets')}</h2><span>${t('prof.active', { n: tk.filter((x) => x.status === 'active' || x.status === 'listed').length })}</span></div>
    <div style="padding:0 18px"><div class="seg">
      <button class="${P.seg === 'up' ? 'on' : ''}" data-act="seg" data-id="up">${t('prof.segUp')} ${groups.up.length}</button>
      <button class="${P.seg === 'on' ? 'on' : ''}" data-act="seg" data-id="on">${t('prof.segOn')} ${groups.on.length}</button>
      <button class="${P.seg === 'past' ? 'on' : ''}" data-act="seg" data-id="past">${t('prof.segPast')} ${groups.past.length}</button>
    </div>
    ${list.length ? list.map(tkCard).join('') : `<div class="empty"><div class="em">${emptyMsg[0]}</div><b>${emptyMsg[1]}</b>${emptyMsg[2]}</div>`}</div>
    <div class="sec"><h2>${t('prof.account')}</h2></div>
    <div class="menu">
      <button data-act="sheet" data-sheet="add"><span class="mi-ic">${ic('plus', 18, 2.2)}</span>${t('prof.addEvent')}<span class="chev">${ic('chevR', 18)}</span></button>
      <button data-act="sheet" data-sheet="city"><span class="mi-ic">${ic('pin', 18)}</span>${t('prof.myCity')}<small>${city.name}</small></button>
      <button data-act="sheet" data-sheet="lang"><span class="mi-ic">🌐</span>${t('prof.lang')}<small>${lang.flag} ${lang.name}</small></button>
      <button data-act="bell"><span class="mi-ic">${ic('bell', 18)}</span>${t('prof.notifs')}<span class="chev">${ic('chevR', 18)}</span></button>
      <button data-act="reset-app"><span class="mi-ic">${ic('swap', 18)}</span>${t('prof.reset')}<span class="chev">${ic('chevR', 18)}</span></button>
    </div>
  </div>`;
};

/* ---- Bilet detayı ---- */
VIEWS.ticket = (tt) => {
  const tk = ticket(tt.id);
  if (!tk) return `<div class="scroll"><div class="empty">${t('tkd.notFound')}</div></div>`;
  const e = evById(tk.eventId);
  const live = tk.status === 'active' || tk.status === 'listed';
  const ms = e.start - Date.now();
  let below = '';
  if (tk.status === 'active') {
    below = `${ms > 0 ? `<div class="countdown">${ic('clock', 20)}<span>${t('tkd.countdown', { cd: countdown(ms) })}</span></div>` : ''}
      <button class="btn accent block" data-act="sheet" data-sheet="sell" data-id="${tk.id}">${ic('swap', 18)} ${t('cta.sell')}</button>
      <div class="btn-row" style="margin:0"><button class="btn ghost" data-act="event-open" data-id="${e.id}" data-tab="explore">${ic('map', 18)} ${t('tkd.explore')}</button><button class="btn ghost" data-act="sheet" data-sheet="transport" data-id="${e.id}">${ic('nav', 18)} ${t('tkd.directions')}</button></div>`;
  } else if (tk.status === 'listed') {
    below = `<div class="note warn">${ic('swap', 16)}<span>${t('tkd.listed', { p: TL(tk.listPrice), n: TL(netOf(tk.listPrice)) })}</span></div>
      <button class="btn soft block" data-act="unlist" data-id="${tk.id}">${t('prof.unlist')}</button>`;
  } else if (tk.status === 'sold') {
    below = `<div class="note ok">${ic('check', 16, 2.4)}<span>${tk.soldVia === 'guaranteed' ? t('tkd.soldG') : t('tkd.soldM')}. ${t('tkd.added', { p: TL(tk.soldFor) })}</span></div>`;
  } else {
    below = `<div class="note">${ic('info', 16)}<span>${t('tkd.done')}</span></div>`;
  }
  return `<div class="scroll nopad">
    <div class="float-bar"><button class="fab" data-act="back" aria-label="${t('back')}">${ic('chevL', 20, 2.2)}</button></div>
    ${poster(e, 'tk-hero')}
    <div class="tk-card">
      <div class="head"><h1>${esc(evTitle(e))}</h1><p>${ic('pin', 15)}${esc(e.venue)}</p></div>
      <div class="perf"></div>
      <div class="qr ${live ? '' : 'dead'}">${qrSvg(tk.id + e.id)}${live ? '' : `<span class="dead-lbl">${tk.status === 'sold' ? t('tkd.transferred') : t('prof.used')}</span>`}</div>
      <div class="qr-id">KLT-${hash(tk.id + e.id).toString(36).toUpperCase().slice(0, 8)}</div>
      <div class="perf"></div>
      <div class="tk-grid">
        <div><small>${t('tkd.date')}</small><b>${dayLabel(e.start)}</b></div><div><small>${t('tkd.time')}</small><b>${fmtTime(e.start)}</b></div>
        <div><small>${t('tkd.seat')}</small><b>${esc(seatLabel(tk.seat))}</b></div><div><small>${t('tkd.gate')}</small><b>${esc(seatLabel(tk.gate))}</b></div>
      </div>
    </div>
    <div class="tk-below">${below}</div>
  </div>`;
};

/* ============================== Alt sayfalar ============================== */
const SHEETS = {};

SHEETS.city = () => `<h2>${t('city.h')}</h2><p class="lead">${t('city.lead')}</p>
  <button class="btn soft block" data-act="use-location" style="margin-bottom:6px">${ic('pin', 18, 2)} ${t('city.loc')}</button>
  ${CITIES.map((c) => `<button class="cityrow" data-act="set-city" data-id="${c.id}"><span class="ce">${c.emoji}</span><div><b>${c.name}</b><small>${t('nEvents', { n: eventsIn(c.id).length })}</small></div>${state.city === c.id ? `<span class="ck">${ic('check', 22, 2.6)}</span>` : ''}</button>`).join('')}`;

SHEETS.lang = () => `<h2>${t('lang.h')}</h2><p class="lead">${t('lang.lead')}</p>
  ${LANGS.map((l) => `<button class="cityrow" data-act="set-lang" data-id="${l.id}"><span class="ce">${l.flag}</span><div><b>${l.name}</b><small>${l.id.toUpperCase()}</small></div>${LANG === l.id ? `<span class="ck">${ic('check', 22, 2.6)}</span>` : ''}</button>`).join('')}`;

SHEETS.add = () => {
  const days = Array.from({ length: 14 }, (_, i) => addDays(startOfDay(new Date()), i));
  return `<h2>${t('add.h')}</h2><p class="lead">${t('add.lead', { n: JETON_PER_EVENT })}</p>
    <div class="reward">${ic('coin', 20, 2)}<span>${t('add.reward')}</span></div>
    <div class="field" id="fg-title"><label>${t('add.title')}</label><input id="f-title" placeholder="${esc(t('add.titlePh'))}" autocomplete="off"></div>
    <div class="field"><label>${t('add.cat')}</label><div class="chips" id="f-cats">${CATS.map((c) => `<button class="chip ${SH.cat === c.id ? 'on' : ''}" data-act="pick-cat" data-id="${c.id}">${c.emoji} ${catName(c)}</button>`).join('')}</div></div>
    <div class="two">
      <div class="field"><label>${t('add.city')}</label><select id="f-city">${CITIES.map((c) => `<option value="${c.id}" ${c.id === state.city ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
      <div class="field"><label>${t('add.date')}</label><select id="f-day">${days.map((d, i) => `<option value="${i}">${dayLabel(d)}</option>`).join('')}</select></div>
    </div>
    <div class="two">
      <div class="field"><label>${t('add.time')}</label><input id="f-time" type="time" value="19:00"></div>
      <div class="field"><label>${t('add.price')}</label><input id="f-price" type="number" min="0" inputmode="numeric" placeholder="${esc(t('add.pricePh'))}"></div>
    </div>
    <div class="field" id="fg-venue"><label>${t('add.venue')}</label><input id="f-venue" placeholder="${esc(t('add.venuePh'))}" autocomplete="off"></div>
    <button class="btn primary block" data-act="add-confirm">${t('add.btn', { n: JETON_PER_EVENT })}</button>`;
};

SHEETS.sell = () => {
  const tk = ticket(SH.id), e = evById(tk.eventId), F = tk.face;
  const step = F >= 1000 ? 50 : F >= 300 ? 10 : 5;
  const min = Math.max(step, Math.round((F * 0.5) / step) * step);
  const guar = guaranteed(F);
  const net = netOf(SH.price);
  const list = SH.opt === 'list';
  return `<h2>${t('sell.h')}</h2><p class="lead">${esc(evTitle(e))} · ${dayLabel(e.start)} ${fmtTime(e.start)}<br>${t('sell.face', { p: TL(F) })}</p>
    <div class="opt ${list ? 'sel' : ''}" data-act="sell-opt" data-opt="list" role="button">
      <div class="opt-h"><span class="rd">${list ? ic('check', 14, 3.2) : ''}</span><b>${t('sell.listB')}</b><span class="tagr">${t('sell.listTag')}</span></div>
      <p>${t('sell.listP')}</p>
      ${list ? `<div class="opt-body">
        <div class="calc" style="display:flex;justify-content:space-between;font-weight:700;color:var(--ink)"><span>${t('sell.price')}</span><span id="sp">${TL(SH.price)}</span></div>
        <input class="range" id="priceRange" type="range" min="${min}" max="${F}" step="${step}" value="${SH.price}">
        <div class="calc"><div><span>${t('sell.comm', { n: COMMISSION * 100 })}</span><span id="sc">−${TL(SH.price - net)}</span></div><div class="t"><span>${t('sell.net')}</span><span id="sn">${TL(net)}</span></div></div></div>` : ''}
    </div>
    <div class="opt ${!list ? 'sel' : ''}" data-act="sell-opt" data-opt="now" role="button">
      <div class="opt-h"><span class="rd">${!list ? ic('check', 14, 3.2) : ''}</span><b>${t('sell.nowB')}</b><span class="tagr o">${t('sell.nowTag')}</span></div>
      <p>${t('sell.nowP')}</p>
      ${!list ? `<div class="opt-big">${TL(guar)}</div>` : ''}
    </div>
    <div class="note ok" style="margin:2px 0 14px">${ic('wallet', 16, 2)}<span>${t('sell.cashNote')}</span></div>
    <button class="btn ${list ? 'primary' : 'accent'} block" data-act="sell-confirm" id="sellBtn">${list ? t('sell.listBtn', { p: TL(net) }) : t('sell.nowBtn', { p: TL(guar) })}</button>`;
};

SHEETS.buy = () => {
  const e = evById(SH.id);
  const L = SH.l ? state.listings.find((x) => x.id === SH.l) : null;
  if (SH.done) {
    return `<div class="success"><div class="big">🎉</div><h2>${t('buy.readyH')}</h2><p class="lead">${esc(t('buy.readyP', { t: evTitle(e) }))}</p>
      <button class="btn primary block" data-act="go-ticket" data-id="${SH.done}">${t('buy.show')}</button></div>`;
  }
  const price = L ? L.price : e.price;
  const useJ = SH.jeton ? Math.min(state.jeton, price) : 0;
  return `<h2>${L ? t('buy.resaleH') : t('buy.h')}</h2><p class="lead">${esc(evTitle(e))} · ${dayLabel(e.start)} ${fmtTime(e.start)}${L ? `<br>${esc(t('buy.seller', { s: L.seller }))}` : ''}</p>
    <div class="calc" style="font-size:14px"><div><span>${t('buy.ticket')}</span><span>${TL(price)}</span></div>${useJ ? `<div><span>${t('buy.jetonUse')}</span><span style="color:var(--ok)">−${TL(useJ)}</span></div>` : ''}<div class="t"><span>${t('buy.toPay')}</span><span>${TL(price - useJ)}</span></div></div>
    ${state.jeton > 0 ? `<button class="pay" style="width:100%;text-align:left" data-act="toggle-jeton"><span style="font-size:22px">🪙</span><span style="flex:1"><b>${t('buy.useJ')}</b><br><small style="color:var(--ink2)">${t('buy.balJ', { n: state.jeton })}</small></span><span class="toggle ${SH.jeton ? 'on' : ''}"></span></button>` : ''}
    <div class="pay"><span style="font-size:22px">💳</span><span><b>•••• 4242</b><br><small style="color:var(--ink2)">${t('buy.card')}</small></span></div>
    <button class="btn primary block" data-act="buy-confirm">${price - useJ > 0 ? t('buy.pay', { p: TL(price - useJ) }) : t('buy.get')}</button>`;
};

SHEETS.transport = () => {
  const e = evById(SH.id), city = cityById(e.city), q = encodeURIComponent(`${e.venue}, ${city.name}`);
  const g = (mode) => `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=${mode}`;
  const y = `https://yandex.com.tr/maps/?rtext=~${e.coord[0]},${e.coord[1]}&rtt=auto`;
  const row = (href, emo, title, sub) => `<a class="link-btn" href="${href}" target="_blank" rel="noopener"><span class="le">${emo}</span><div><b>${title}</b><small>${sub}</small></div>${ic('external', 18)}</a>`;
  return `<h2>${t('tr.h')}</h2><p class="lead">${esc(t('tr.lead', { v: e.venue }))}</p>
    ${row(y, '🚕', t('tr.yandex'), t('tr.yandexS'))}
    ${row(g('driving'), '🗺️', t('tr.car'), t('tr.carS'))}
    ${row(g('transit'), '🚌', t('tr.transit'), t('tr.transitS'))}
    ${row(g('walking'), '🚶', t('tr.walk'), t('tr.walkS'))}
    <div class="note">${ic('info', 16)}<span>${t('tr.note')}</span></div>`;
};

function sheetHtml() { return SHEETS[SH.type](); }
function renderSheet(still) {
  const el = $('#sheet');
  if (!SH) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="sheet-wrap"><div class="backdrop" data-act="close-sheet"${still ? ' style="animation:none"' : ''}></div><div class="sheet"${still ? ' style="animation:none"' : ''}><div class="grab"></div>${sheetHtml()}</div></div>`;
}
function openSheet(type, data = {}) {
  SH = { type, ...data };
  if (type === 'sell') { SH.opt = 'list'; SH.price = ticket(data.id).face; }
  if (type === 'buy') SH.jeton = state.jeton > 0;
  if (type === 'add') SH.cat = 'konser';
  renderSheet();
}
function closeSheet(now) {
  if (!SH) return;
  const tok = SH, wrap = $('.sheet-wrap');
  const done = () => { if (SH === tok) { SH = null; $('#sheet').innerHTML = ''; } };
  if (now || !wrap) { SH = null; $('#sheet').innerHTML = ''; return; }
  $('.sheet', wrap).classList.add('closing');
  $('.backdrop', wrap).classList.add('closing');
  setTimeout(done, 200);
}

/* ============================== Bildirim ============================== */
let toastT;
function notify(title, body, icon = '🎟️') {
  const el = $('#toast');
  el.innerHTML = `<div class="toast-in"><div class="t-ic">${icon}</div><div><b>${esc(title)}</b><p>${esc(body)}</p></div></div>`;
  el.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('show'), 4600);
}

/* ============================== Çizim ============================== */
const ROOTS = ['home', 'search', 'profile'];
let lastKey = '';
function renderTabbar(active) {
  const tb = (id, icon, label) => `<button class="tab ${active === id ? 'on' : ''}" data-act="tab" data-tab="${id}">${ic(icon, 24, active === id ? 2.1 : 1.8)}<span>${label}</span></button>`;
  $('#tabbar').innerHTML = tb('home', 'home', t('tab.home')) +
    `<button class="tab mid ${active === 'search' ? 'on' : ''}" data-act="tab" data-tab="search"><span class="orb">${ic('search', 24, 2.2)}</span><span>${t('tab.search')}</span></button>` +
    tb('profile', 'user', t('tab.profile'));
}
function render(o = {}) {
  const top = cur();
  const key = top.screen + (top.id || '');
  const old = $('#view .scroll');
  const prev = old ? old.scrollTop : 0;
  const el = document.createElement('div');
  el.className = 'screen' + (o.anim ? ' anim-' + o.anim : '');
  el.innerHTML = VIEWS[top.screen](top);
  $('#view').replaceChildren(el);
  const sc = $('.scroll', el);
  if (sc && key === lastKey && !o.reset) sc.scrollTop = prev;
  lastKey = key;
  const isRoot = ROOTS.includes(top.screen);
  $('#tabbar').classList.toggle('hidden', !isRoot);
  if (isRoot) renderTabbar(top.screen);
  const hasPoster = !isRoot; // posterle başlayan ekranlarda durum çubuğu önce beyaz
  const phone = $('#phone');
  const sync = () => {
    const y = sc ? sc.scrollTop : 0;
    phone.dataset.sb = hasPoster && y < 170 ? 'light' : 'dark';
    phone.dataset.sbbg = (hasPoster ? y >= 170 : y > 4) ? '1' : '0';
  };
  sync();
  if (sc) sc.addEventListener('scroll', sync, { passive: true });
}

/* ============================== Satış simülasyonu ============================== */
function armSale(id, delay = 7000) {
  clearTimeout(saleTimers[id]);
  saleTimers[id] = setTimeout(() => completeMarketSale(id), delay);
}
function completeMarketSale(id) {
  const tk = ticket(id);
  if (!tk || tk.status !== 'listed') return;
  const net = netOf(tk.listPrice);
  tk.status = 'sold'; tk.soldVia = 'market'; tk.soldFor = net;
  state.cash += net;
  state.listings = state.listings.filter((l) => l.ticketId !== id);
  save();
  notify(t('n.soldH'), t('n.soldMarket', { t: evTitle(evById(tk.eventId)), p: TL(net) }), '💸');
  render();
}
state.tickets.filter((x) => x.status === 'listed').forEach((x) => armSale(x.id, 4000));

/* ============================== Etkileşim ============================== */
function go(screen, params = {}, anim = 'push') {
  nav.push({ screen, ...params });
  render({ anim, reset: true });
}
function addTicketFor(e, via, paid) {
  // Koltuk ve kapı Türkçe saklanır, gösterilirken seatLabel ile çevrilir.
  const tk = { id: 't' + Date.now().toString(36) + rand(99), eventId: e.id, seat: e.price === 0 ? 'Serbest giriş' : e.cat === 'workshop' ? `Masa ${1 + rand(8)}` : `${String.fromCharCode(65 + rand(8))}-${1 + rand(20)}`, gate: `Kapı ${1 + rand(3)}`, face: e.price || 0, paid, via, status: 'active' };
  state.tickets.unshift(tk);
  return tk;
}

const ACTIONS = {
  tab: (d) => { nav = [{ screen: d.tab }]; render({ anim: 'fade', reset: true }); },
  back: () => { if (nav.length > 1) { nav.pop(); render({ anim: 'back', reset: true }); } },
  event: (d) => { exp = { mode: 'before', hours: 2 }; go('event', { id: d.id, tab: 'info' }); },
  'event-open': (d) => { exp = { mode: 'before', hours: 2 }; go('event', { id: d.id, tab: d.tab || 'info' }); },
  'event-tab': (d) => { cur().tab = d.tab; render(); },
  ticket: (d) => go('ticket', { id: d.id }),
  guide: (d) => go('guide', { id: d.id }),
  seg: (d) => { P.seg = d.id; render(); },
  interest: (d) => {
    if (d.id === 'all') state.interests = [];
    else state.interests = state.interests.includes(d.id) ? state.interests.filter((x) => x !== d.id) : [...state.interests, d.id];
    save(); render();
  },
  'search-city': (d) => { S.city = d.id; if (cur().screen !== 'search') { nav = [{ screen: 'search' }]; render({ anim: 'fade', reset: true }); } else render(); },
  'search-date': (d) => { S.date = d.id || null; render(); },
  'search-cat': (d) => { S.cat = d.id; render(); },
  'search-clear': () => { Object.assign(S, { q: '', city: 'all', date: null, cat: 'all' }); render(); },
  'exp-mode': (d) => { exp.mode = d.mode; render(); },
  'exp-hours': (d) => { exp.hours = Number(d.h); render(); },
  sheet: (d) => openSheet(d.sheet, { id: d.id }),
  'close-sheet': () => closeSheet(),
  bell: () => notify(t('n.bellH'), t('n.bellB'), '🔔'),
  withdraw: () => {
    if (state.cash <= 0) { notify(t('n.noBalH'), t('n.noBalB'), '💳'); return; }
    notify(t('n.wdH'), t('n.wdB', { p: TL(state.cash) }), '🏦');
    state.cash = 0; save(); render();
  },
  'use-location': () => { state.city = 'eskisehir'; save(); closeSheet(); render(); notify(t('n.locH'), t('n.locB'), '📍'); },
  'set-city': (d) => { state.city = d.id; save(); closeSheet(); render(); },
  'set-lang': (d) => {
    if (d.id === LANG) { closeSheet(); return; }
    setLang(d.id); closeSheet(); render();
    notify(t('n.langH'), t('n.langB'), LANGS.find((l) => l.id === LANG).flag);
  },
  'pick-cat': (d, el) => { SH.cat = d.id; $('#f-cats').querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === el)); },
  'add-confirm': () => {
    const title = $('#f-title').value.trim(), venue = $('#f-venue').value.trim();
    $('#fg-title').classList.toggle('err', !title);
    $('#fg-venue').classList.toggle('err', !venue);
    if (!title || !venue) return;
    const city = cityById($('#f-city').value);
    const [h, m] = ($('#f-time').value || '19:00').split(':').map(Number);
    const start = addDays(startOfDay(new Date()), Number($('#f-day').value));
    start.setHours(h, m, 0, 0);
    const pr = $('#f-price').value;
    const ev = {
      id: 'u' + Date.now().toString(36), cat: SH.cat, city: city.id, title, venue,
      coord: [city.coord[0] + (Math.random() - 0.5) * 0.016, city.coord[1] + (Math.random() - 0.5) * 0.016],
      day: 0, time: `${pad2(h)}:${pad2(m)}`, dur: 120, price: pr === '' ? null : Number(pr),
      src: 'topluluk', org: 'Deniz K. (topluluk)', seats: 0, desc: 'Topluluk üyesi tarafından eklendi. Detaylar organizatörden doğrulanıyor.', start,
    };
    state.userEvents.push(ev);
    state.jeton += JETON_PER_EVENT;
    state.city = city.id;
    save(); closeSheet(); render();
    notify(t('n.addH', { n: JETON_PER_EVENT }), t('n.addB', { t: title }), '🪙');
  },
  'sell-opt': (d) => { if (SH.opt !== d.opt) { SH.opt = d.opt; renderSheet(true); } },
  'sell-confirm': () => {
    const tk = ticket(SH.id), e = evById(tk.eventId);
    if (SH.opt === 'list') {
      tk.status = 'listed'; tk.listPrice = SH.price;
      state.listings.push({ id: 'u-' + tk.id, eventId: tk.eventId, seller: 'Sen', price: SH.price, ticketId: tk.id, mine: true });
      save(); closeSheet(); render();
      notify(t('n.listH'), t('n.listB', { t: evTitle(e), p: TL(SH.price) }), '🔁');
      armSale(tk.id);
    } else {
      const amt = guaranteed(tk.face);
      tk.status = 'sold'; tk.soldVia = 'guaranteed'; tk.soldFor = amt;
      state.cash += amt;
      save(); closeSheet(); render();
      notify(t('n.soldH'), t('n.soldG', { p: TL(amt) }), '💸');
    }
  },
  unlist: (d) => {
    const tk = ticket(d.id);
    clearTimeout(saleTimers[d.id]);
    tk.status = 'active'; delete tk.listPrice;
    state.listings = state.listings.filter((l) => l.ticketId !== d.id);
    save(); render();
    notify(t('n.unlistH'), t('n.unlistB'), '🎟️');
  },
  buy: (d) => {
    const e = evById(d.id);
    if (e.price === 0 && !d.l) {
      addTicketFor(e, 'official', 0);
      save(); render(); notify(t('n.reservedH'), t('n.reservedB', { t: evTitle(e) }), '🎟️');
      return;
    }
    openSheet('buy', { id: d.id, l: d.l || '' });
  },
  'toggle-jeton': () => { SH.jeton = !SH.jeton; renderSheet(true); },
  'buy-confirm': () => {
    const e = evById(SH.id);
    const L = SH.l ? state.listings.find((x) => x.id === SH.l) : null;
    const price = L ? L.price : e.price;
    const useJ = SH.jeton ? Math.min(state.jeton, price) : 0;
    state.jeton -= useJ;
    if (L) state.listings = state.listings.filter((x) => x.id !== L.id);
    const tk = addTicketFor(e, L ? 'resale' : 'official', price - useJ);
    save();
    SH.done = tk.id;
    renderSheet(true);
    render();
  },
  'go-ticket': (d) => { closeSheet(true); nav = [{ screen: 'profile' }]; go('ticket', { id: d.id }); },
  'reset-app': () => resetDemo(),
};

/* tek tıklama dinleyicisi */
$('#phone').addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.act];
  if (fn) fn(el.dataset, el, e);
});
$('#phone').addEventListener('input', (e) => {
  if (e.target.id === 'q') { S.q = e.target.value; const r = $('#results'); if (r) r.innerHTML = searchResults(); }
  if (e.target.id === 'priceRange' && SH && SH.type === 'sell') {
    SH.price = Number(e.target.value);
    const net = netOf(SH.price);
    $('#sp').textContent = TL(SH.price);
    $('#sc').textContent = '−' + TL(SH.price - net);
    $('#sn').textContent = TL(net);
    $('#sellBtn').textContent = t('sell.listBtn', { p: TL(net) });
  }
});

/* fare ile yatay kaydırma (masaüstü sunumu için) */
let drag = null, dragged = false;
$('#phone').addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') return;
  const x = e.target.closest('.scroll-x');
  if (x) drag = { x, sx: e.clientX, sl: x.scrollLeft, moved: false };
});
window.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.sx;
  if (Math.abs(dx) > 4) drag.moved = true;
  drag.x.scrollLeft = drag.sl - dx / curScale;
});
window.addEventListener('pointerup', () => {
  if (drag && drag.moved) { dragged = true; setTimeout(() => { dragged = false; }, 60); }
  drag = null;
});
window.addEventListener('click', (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true);

/* ============================== Demo sıfırlama ============================== */
function resetDemo() {
  try { localStorage.removeItem(KEY); } catch (e) { /* yoksay */ }
  Object.values(saleTimers).forEach(clearTimeout);
  state = hydrate(seedState());
  Object.assign(S, { q: '', city: 'all', date: null, cat: 'all' });
  P.seg = 'up';
  closeSheet(true); nav = [{ screen: 'home' }];
  render({ anim: 'fade', reset: true });
  notify(t('n.resetH'), t('n.resetB'), '↩️');
}

/* ============================== Başlatma ============================== */
const SB_RIGHT = '<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M1.5 4.2a9.5 9.5 0 0 1 13 0"/><path d="M4 7a6 6 0 0 1 8 0"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/></svg><svg width="26" height="12" viewBox="0 0 26 12" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/><rect x="23" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".45"/></svg>';
$('#sbr').innerHTML = SB_RIGHT;
function tick() { $('#clock').textContent = fmtTime(new Date()); }
tick(); setInterval(tick, 20000);

let curScale = 1;
function fit() {
  const native = window.innerWidth <= 640;
  document.body.classList.toggle('native', native);
  curScale = native ? 1 : Math.min(1.25, (window.innerHeight - 28) / 868, (window.innerWidth - 28) / 414);
  document.documentElement.style.setProperty('--s', curScale.toFixed(4));
}
window.addEventListener('resize', fit);
fit();
render({ anim: 'fade' });
