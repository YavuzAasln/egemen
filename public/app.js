'use strict';

/* ============================== Yardımcılar ============================== */
const $ = (s, r = document) => r.querySelector(s);
const TL = (n) => '₺' + Math.round(n).toLocaleString('tr-TR');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ö/g, 'o').replace(/ü/g, 'u');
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
  if (n === 0) return 'Bugün';
  if (n === 1) return 'Yarın';
  return d.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' });
}
const whenLabel = (e) => `${dayLabel(e.start)} · ${fmtTime(e.start)}`;
function countdown(ms) {
  if (ms <= 0) return 'başladı';
  const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  return d ? `${d} gün ${h} sa` : h ? `${h} sa ${mm} dk` : `${mm} dk`;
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
const priceLabel = (e) => (e.price === 0 ? 'Ücretsiz' : e.price == null ? 'Fiyat bilgisi yok' : TL(e.price));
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
const legLabel = (l) => (l.mode === 'walk' ? `🚶 ${l.min} dk yürüyüş` : `🚕 ${l.min} dk araçla`);
const fmtKm = (km) => km.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' km';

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
    let t = addMin(e.start, -15), next = venue;
    items.unshift({ kind: 'venue', time: t, label: 'Salonda ol', note: '15 dk önce giriş' });
    for (let i = stops.length - 1; i >= 0; i--) {
      const p = stops[i], l = leg(p.coord, next);
      const end = addMin(t, -l.min), start = addMin(end, -p.dur);
      items.unshift({ kind: 'leg', leg: l });
      items.unshift({ kind: 'stop', place: p, start, end });
      t = start; next = p.coord;
    }
    const first = stops[0];
    const toFirst = leg(user, first ? first.coord : venue);
    const leave = addMin(first ? items[0].start : addMin(e.start, -15), -toFirst.min);
    return { mode, stops, items, leave, toFirst, total: Math.round((addMin(e.start, -15) - leave) / 60000) };
  }
  let t = addMin(e.start, e.dur + 10), prev = venue;
  items.push({ kind: 'venue', time: addMin(e.start, e.dur), label: 'Etkinlik biter', note: '10 dk çıkış payı' });
  stops.forEach((p) => {
    const l = leg(prev, p.coord);
    const start = addMin(t, l.min), end = addMin(start, p.dur);
    items.push({ kind: 'leg', leg: l });
    items.push({ kind: 'stop', place: p, start, end });
    t = end; prev = p.coord;
  });
  return { mode, stops, items, leave: addMin(e.start, e.dur), total: Math.round((t - addMin(e.start, e.dur)) / 60000) };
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
  return `<div class="map"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Rota haritası (şematik)"><rect width="${W}" height="${H}" fill="#e6ebf5"/>${park}${streets}<polyline points="${route}" fill="none" stroke="#5b3df5" stroke-width="3.2" stroke-dasharray="1 7" stroke-linecap="round" stroke-linejoin="round"/>${pins}</svg><span class="cap">Şematik harita · ★ etkinlik mekânı</span></div>`;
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
const srcChip = (e) => `<span class="src ${SRC[e.src].c}">${SRC[e.src].n}</span>`;
const priceHtml = (e) => `<span class="price ${e.price === 0 ? 'free' : ''}">${priceLabel(e)}</span>`;

function cardBig(e, ad) {
  const badges = (ad ? `<span class="pbadge ad">Sponsorlu · ${cityById(e.city).name}</span>` : e.sponsored ? '<span class="pbadge ad">Sponsorlu</span>' : '');
  return `<button class="card-big" data-act="event" data-id="${e.id}">
    ${poster(e, '', badges)}
    <div class="cb-body">
      <div class="cb-title">${esc(e.title)}</div>
      <div class="cb-meta">${ic('calendar', 13)}${whenLabel(e)}</div>
      <div class="cb-meta">${ic('pin', 13)}${esc(e.venue)}</div>
      <div class="cb-foot">${priceHtml(e)}${srcChip(e)}</div>
    </div></button>`;
}
function rowEv(e) {
  return `<button class="row-ev" data-act="event" data-id="${e.id}">
    ${poster(e)}
    <div class="re-body">
      <div class="re-title">${esc(e.title)}</div>
      <div class="re-meta">${whenLabel(e)} · ${esc(e.venue)}</div>
      <div class="re-foot">${priceHtml(e)}${srcChip(e)}${e.sponsored ? '<span class="src com">Sponsorlu</span>' : ''}</div>
    </div></button>`;
}
function guideCardHtml(c) {
  const ps = PLACES.filter((p) => p.city === c.id).slice(0, 3);
  return `<button class="guide-card" style="--g1:${c.g[0]};--g2:${c.g[1]}" data-act="guide" data-id="${c.id}">
    <div class="gt">Şehir rehberi</div>
    <h3>${c.name}'de ilk kez misin?</h3>
    <p>Nereye gideceğini bilmiyorsan etkinlikten önce ve sonra gezilecek yerleri biz önerelim.</p>
    <div class="gp">${ps.map((p) => `<span>${p.emoji} ${esc(p.name.split(':')[0])}</span>`).join('')}</div>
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
  return `<div class="scroll">
    <div class="home-head">
      <div class="brand-mark"><span class="bm-logo">K</span><span class="bm-name">Kultour</span></div>
      <div class="hh-right">
        <button class="city-btn" data-act="sheet" data-sheet="city">${ic('pin', 16, 2)}<span>${city.name}</span>${ic('chevD', 14, 2.4)}</button>
        <button class="icon-btn" data-act="bell">${ic('bell', 20)}<i class="dot"></i></button>
      </div>
    </div>
    <h1 class="hero-title">${city.loc} bu hafta<br><span>neler oluyor?</span></h1>
    <button class="fake-search" data-act="tab" data-tab="search">${ic('search', 18)}<span>Etkinlik, mekân veya şehir ara</span></button>
    <div class="chips scroll-x">
      <button class="chip ${state.interests.length ? '' : 'on'}" data-act="interest" data-id="all">✨ Hepsi</button>
      ${CATS.map((c) => `<button class="chip ${state.interests.includes(c.id) ? 'on' : ''}" data-act="interest" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}
    </div>

    <div class="sec"><h2>Sana özel</h2><span>${picks.length} etkinlik</span></div>
    ${picks.length || ads.length ? `<div class="hscroll scroll-x">${ads.slice(0, 1).map((e) => cardBig(e, true)).join('')}${picks.map((e) => cardBig(e)).join('')}</div>` : `<div class="empty"><div class="em">🔍</div><b>Bu ilgi alanında etkinlik yok</b>Başka bir kategori seç ya da şehrini değiştir.</div>`}

    <button class="banner" data-act="sheet" data-sheet="add">
      <span class="bi">📣</span>
      <span><b>Duyduğun bir etkinlik mi var?</b><small>Ekle, topluluğa duyur. Her etkinlik için +${JETON_PER_EVENT} jeton kazan.</small></span>
      <span class="go">${ic('plus', 18, 2.4)}</span>
    </button>

    <div class="sec"><h2>Bugün ve yarın</h2><span>${soon.length} etkinlik</span></div>
    <div class="list">${(soon.length ? soon : all.slice(0, 3)).map(rowEv).join('') || '<div class="empty">Yakın tarihte etkinlik yok.</div>'}</div>

    <button class="banner teal" data-act="guide" data-id="${city.id}">
      <span class="bi">🧭</span>
      <span><b>${city.name}'de ilk kez misin?</b><small>Etkinlikten önce ve sonra nereyi gezeceğini keşfet.</small></span>
      <span class="go">${ic('chevR', 18, 2.4)}</span>
    </button>

    ${gov.length ? `<div class="sec"><h2>Belediye etkinlikleri</h2><span>${gov.length} etkinlik</span></div><div class="list">${gov.map(rowEv).join('')}</div>` : ''}

    <div class="sec"><h2>Başka şehirler</h2></div>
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
    if (q && !norm(`${e.title} ${e.venue} ${cityById(e.city).name} ${catOf(e.cat).name} ${e.org}`).includes(q)) return false;
    return true;
  }).sort((a, b) => a.start - b.start);
}
function searchResults() {
  const list = searchEvents();
  const qn = norm(S.q.trim());
  const guideCity = S.city !== 'all' ? cityById(S.city) : CITIES.find((c) => qn && norm(c.name) === qn);
  const dl = S.date ? dayLabel(new Date(S.date + 'T12:00:00')) : 'Tüm tarihler';
  return `${guideCity ? guideCardHtml(guideCity) : ''}
    <div class="result-head"><b>${list.length} etkinlik</b><span>${dl}</span></div>
    ${list.length ? `<div class="list">${list.map(rowEv).join('')}</div>` : `<div class="empty"><div class="em">🗓️</div><b>Bu aramada etkinlik bulunamadı</b>Tarihi ya da şehri değiştirmeyi dene.<div style="margin-top:14px"><button class="btn soft sm" data-act="search-clear">Filtreleri temizle</button></div></div>`}`;
}
VIEWS.search = () => {
  const days = Array.from({ length: 10 }, (_, i) => addDays(startOfDay(new Date()), i));
  return `<div class="scroll">
    <h1 class="page-title">Ara</h1>
    <label class="searchbox">${ic('search', 18)}<input id="q" type="search" placeholder="Şehir, etkinlik veya mekân ara" value="${esc(S.q)}" autocomplete="off"></label>
    <div class="chips scroll-x">
      <button class="chip ${S.city === 'all' ? 'on' : ''}" data-act="search-city" data-id="all">🇹🇷 Tüm şehirler</button>
      ${CITIES.map((c) => `<button class="chip ${S.city === c.id ? 'on' : ''}" data-act="search-city" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}
    </div>
    <div class="datestrip scroll-x">
      <button class="dchip all ${S.date ? '' : 'on'}" data-act="search-date" data-id="">Tümü</button>
      ${days.map((d) => `<button class="dchip ${S.date === dkey(d) ? 'on' : ''}" data-act="search-date" data-id="${dkey(d)}"><small>${dayDiff(d) === 0 ? 'Bugün' : d.toLocaleDateString('tr-TR', { weekday: 'short' })}</small><b>${d.getDate()}</b></button>`).join('')}
    </div>
    <div class="chips scroll-x">
      <button class="chip ${S.cat === 'all' ? 'on' : ''}" data-act="search-cat" data-id="all">Tüm türler</button>
      ${CATS.map((c) => `<button class="chip ${S.cat === c.id ? 'on' : ''}" data-act="search-cat" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}
    </div>
    <div id="results">${searchResults()}</div>
  </div>`;
};

/* ---- Etkinlik detayı ---- */
VIEWS.event = (t) => {
  const e = evById(t.id);
  if (!e) return '<div class="scroll"><div class="empty">Etkinlik bulunamadı.</div></div>';
  const tab = t.tab || 'info';
  const mine = state.tickets.find((x) => x.eventId === e.id && (x.status === 'active' || x.status === 'listed'));
  const body = tab === 'explore' ? evExplore(e) : tab === 'tickets' ? evTickets(e) : evInfo(e);
  const city = cityById(e.city);
  return `<div class="scroll nopad">
    <div class="float-bar"><button class="fab" data-act="back" aria-label="Geri">${ic('chevL', 20, 2.2)}</button></div>
    ${poster(e, 'ev-hero', e.sponsored ? '<span class="pbadge ad">Sponsorlu</span>' : '')}
    <div class="ev-sheet">
      <div class="ev-tags"><span class="src org">${catOf(e.cat).emoji} ${catOf(e.cat).name}</span>${srcChip(e)}</div>
      <h1>${esc(e.title)}</h1>
      <div class="ev-meta">
        <div>${ic('calendar', 18)}<span>${dayLabel(e.start)}, ${fmtTime(e.start)} – ${fmtTime(addMin(e.start, e.dur))}</span></div>
        <div>${ic('pin', 18)}<span>${esc(e.venue)} · ${city.name}</span></div>
      </div>
      <div class="seg">
        <button class="${tab === 'info' ? 'on' : ''}" data-act="event-tab" data-tab="info">Detay</button>
        <button class="${tab === 'explore' ? 'on' : ''}" data-act="event-tab" data-tab="explore">Çevre &amp; Rota</button>
        <button class="${tab === 'tickets' ? 'on' : ''}" data-act="event-tab" data-tab="tickets">Biletler</button>
      </div>
      ${body}
    </div>
  </div>${ctaBar(e, mine, tab)}`;
};
function ctaBar(e, mine, tab) {
  if (tab === 'explore') return '';
  if (mine) {
    return `<div class="cta-bar"><button class="btn ghost grow" data-act="ticket" data-id="${mine.id}">${ic('ticket', 18)} Biletimi gör</button><button class="btn accent grow" data-act="sheet" data-sheet="sell" data-id="${mine.id}">${ic('swap', 18)} Bileti sat</button></div>`;
  }
  const free = e.price === 0;
  return `<div class="cta-bar"><div class="cta-price"><small>${free ? 'Katılım' : 'Resmî bilet'}</small><b>${priceLabel(e)}</b></div><button class="btn primary grow" data-act="buy" data-id="${e.id}">${free ? 'Yerimi ayır' : 'Bilet al'}</button></div>`;
}
function evInfo(e) {
  const city = cityById(e.city);
  const l = leg(city.coord, e.coord);
  const km = haversine(city.coord, e.coord) * 1.3;
  const resale = state.listings.filter((x) => x.eventId === e.id);
  return `
    <div class="box"><h4>Etkinlik hakkında</h4><p>${esc(e.desc)}</p></div>
    <div class="box">
      <div class="kv"><span>Düzenleyen</span><b>${esc(e.org)}</b></div>
      <div class="kv"><span>Kaynak</span><b>${SRC[e.src].n}</b></div>
      <div class="kv"><span>Süre</span><b>~${Math.round(e.dur / 6) / 10} saat</b></div>
      <div class="kv"><span>Fiyat</span><b>${priceLabel(e)}</b></div>
      ${e.seats ? `<div class="kv"><span>Kalan kontenjan</span><b>${e.seats}</b></div>` : ''}
    </div>
    <button class="banner teal" style="margin:0 0 12px;width:100%" data-act="event-tab" data-tab="explore">
      <span class="bi">🧭</span><span><b>Etkinlikten önce ve sonra ne yapılır?</b><small>Mekâna ${fmtKm(km)} · ${legLabel(l)}. Rota hazırla.</small></span><span class="go">${ic('chevR', 18, 2.4)}</span>
    </button>
    ${resale.length ? `<button class="box" style="width:100%;text-align:left" data-act="event-tab" data-tab="tickets"><h4>${ic('swap', 15)} ${resale.length} devredilen bilet var</h4><p>En düşük fiyat ${TL(Math.min(...resale.map((x) => x.price)))}. Biletler sekmesinden gör.</p></button>` : ''}`;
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
      return `<div class="tl-item"><div class="tl-time">${fmtTime(it.time)}<small>${before ? 'varış' : 'bitiş'}</small></div><div class="tl-dot v"><i></i></div>
        <div class="tl-card venue"><div class="tt"><span class="e">${catOf(e.cat).emoji}</span>${it.label}</div><p>${esc(e.venue)} · ${it.note}</p></div></div>`;
    }
    const p = it.place;
    return `<div class="tl-item"><div class="tl-time">${fmtTime(it.start)}<small>${p.dur} dk</small></div><div class="tl-dot"><i></i></div>
      <div class="tl-card"><div class="tt"><span class="e">${p.emoji}</span>${esc(p.name)}</div><p>${esc(p.desc)}</p>
      <div class="tm"><span>${fmtTime(it.start)} – ${fmtTime(it.end)}</span><a href="${gmapsPlace(p, city)}" target="_blank" rel="noopener">Haritada aç ${ic('external', 12, 2.2)}</a></div></div></div>`;
  }).join('');
  const stats = before
    ? `<div><small>Yola çık</small><b>${fmtTime(plan.leave)}</b></div><div><small>Salonda ol</small><b>${fmtTime(arrive)}</b></div><div class="hl"><small>Etkinlik</small><b>${fmtTime(e.start)}</b></div>`
    : `<div class="hl"><small>Etkinlik biter</small><b>${fmtTime(addMin(e.start, e.dur))}</b></div><div><small>Gezi süresi</small><b>${plan.total} dk</b></div><div><small>Rota biter</small><b>${fmtTime(addMin(addMin(e.start, e.dur), plan.total))}</b></div>`;
  return `
    <div class="loc-card"><div class="lp">${ic('pin', 20, 2)}</div><div><b>Konumundan etkinlik mekânına ${fmtKm(km)}</b><small>🚶 ${walk} dk yürüyüş · 🚕 ~${car} dk araçla. Uzaksa erken çıkıp çevreyi keşfetmeni öneririz.</small></div></div>
    <div class="mini-seg">
      <button class="${before ? 'on' : ''}" data-act="exp-mode" data-mode="before">Etkinlikten önce</button>
      <button class="${!before ? 'on' : ''}" data-act="exp-mode" data-mode="after">Etkinlikten sonra</button>
    </div>
    <div class="chips flush">${[1, 2, 3].map((h) => `<button class="chip ${exp.hours === h ? 'on' : ''}" data-act="exp-hours" data-h="${h}">${ic('clock', 14, 2)} ${h} saatim var</button>`).join('')}</div>
    <div class="plan-stats">${stats}</div>
    ${plan.stops.length ? mapSvg(e, plan) : ''}
    <div class="tl">${items}</div>
    ${plan.stops.length ? '' : `<div class="note warn">${ic('clock', 16)}<span>Bu saat aralığında açık ve yakın bir durak bulunamadı. Süreyi uzatmayı ya da önce/sonra seçimini değiştirmeyi dene.</span></div>`}
    <div class="btn-row">
      <a class="btn ghost" href="${gmapsRoute(e, plan)}" target="_blank" rel="noopener">${ic('map', 18)} Google Maps</a>
      <button class="btn primary" data-act="sheet" data-sheet="transport" data-id="${e.id}">${ic('nav', 18)} Yandex Go ile git</button>
    </div>
    <div class="note">${ic('info', 16)}<span>Duraklar etkinlik mekânına yakınlığa göre seçilir. Kultour rotayı planlar, ulaşım için Google Maps ve Yandex Go'ya yönlendirir.</span></div>`;
}
function evTickets(e) {
  const ls = state.listings.filter((l) => l.eventId === e.id).sort((a, b) => a.price - b.price);
  const off = `<div class="mk-row"><div class="avatar">🎟️</div><div class="mi"><b>Resmî satış</b><small>${esc(e.org)}${e.seats ? ` · ${e.seats} kontenjan` : ''}</small></div><div class="mk-price"><b>${priceLabel(e)}</b></div><button class="btn primary sm" data-act="buy" data-id="${e.id}">${e.price === 0 ? 'Ayır' : 'Al'}</button></div>`;
  const rows = ls.map((l) => {
    const cheaper = e.price > l.price;
    return `<div class="mk-row"><div class="avatar">${esc(l.seller[0])}</div><div class="mi"><b>${l.mine ? 'Senin ilanın' : esc(l.seller)}</b><small>${ic('shield', 13, 2)} Kultour doğrulamalı bilet</small></div>
      <div class="mk-price"><b>${TL(l.price)}</b>${cheaper ? `<s>${TL(e.price)}</s>` : ''}</div>
      ${l.mine ? '<span class="status lst">İlanda</span>' : `<button class="btn accent sm" data-act="buy" data-id="${e.id}" data-l="${l.id}">Al</button>`}</div>`;
  }).join('');
  return `${off}
    <div class="sec" style="margin:18px 0 10px"><h2 style="font-size:16px">Devredilen biletler</h2><span>${ls.length}</span></div>
    ${rows || '<div class="empty" style="padding:20px"><b>Şu an devredilen bilet yok</b>Resmî satıştan alabilirsin.</div>'}
    <div class="note">${ic('shield', 16)}<span>Gidemeyenlerin biletleri Kultour'da ikinci el olarak satılır. Her bilet organizatör sistemiyle doğrulanır; sahte bilet riski yoktur.</span></div>`;
}

/* ---- Şehir rehberi ---- */
VIEWS.guide = (t) => {
  const c = cityById(t.id);
  const ps = PLACES.filter((p) => p.city === c.id);
  const evs = eventsIn(c.id).slice(0, 4);
  const route = ps.slice(0, 4);
  const gm = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(route[route.length - 1].name + ', ' + c.name)}&waypoints=${route.slice(0, -1).map((p) => encodeURIComponent(p.name + ', ' + c.name)).join('%7C')}&travelmode=walking`;
  return `<div class="scroll nopad">
    <div class="float-bar"><button class="fab" data-act="back">${ic('chevL', 20, 2.2)}</button></div>
    <div class="poster guide-hero" style="--g1:${c.g[0]};--g2:${c.g[1]}"><span class="poster-emoji">${c.emoji}</span></div>
    <div class="ev-sheet" style="margin-top:-30px">
      <div class="ev-tags"><span class="src org">Şehir rehberi</span></div>
      <h1>${c.name}'de ilk kez misin?</h1>
      <p style="color:var(--ink2);font-size:14px;line-height:1.5;margin:8px 0 16px">${esc(c.blurb)} Etkinliğe gitmeden önce ya da sonra bu duraklara uğrayabilirsin.</p>
      <div class="sec" style="margin:0 0 10px"><h2 style="font-size:16px">Mutlaka gör</h2><span>${ps.length} yer</span></div>
      ${ps.map((p) => `<a class="place" href="${gmapsPlace(p, c)}" target="_blank" rel="noopener"><div class="pe">${p.emoji}</div><div class="pb"><b>${esc(p.name)}</b><small>${esc(p.desc)}</small><div class="pd">~${p.dur} dk</div></div><span class="go">${ic('external', 16, 2)}</span></a>`).join('')}
      <a class="btn primary block" style="margin:8px 0 18px" href="${gm}" target="_blank" rel="noopener">${ic('map', 18)} İlk 4 durak için yürüyüş rotası</a>
      ${evs.length ? `<div class="sec" style="margin:0 0 10px"><h2 style="font-size:16px">Yaklaşan etkinlikler</h2></div><div class="list" style="padding:0">${evs.map(rowEv).join('')}</div>` : ''}
    </div>
  </div>`;
};

/* ---- Profil ---- */
function tkCard(t) {
  const e = evById(t.eventId);
  let chip = '', actions = '';
  if (t.status === 'active') {
    chip = `<span class="status act">${ic('clock', 12, 2.2)} ${e.start > Date.now() ? 'Etkinliğe ' + countdown(e.start - Date.now()) : 'Etkinlik başladı'}</span>`;
    actions = `<button class="btn ghost sm" data-act="ticket" data-id="${t.id}">Detay</button><button class="btn accent sm" data-act="sheet" data-sheet="sell" data-id="${t.id}">Bileti sat</button>`;
  } else if (t.status === 'listed') {
    chip = `<span class="status lst">${ic('swap', 12, 2.2)} İlanda · ${TL(t.listPrice)}</span>`;
    actions = `<button class="btn ghost sm" data-act="ticket" data-id="${t.id}">Detay</button><button class="btn soft sm" data-act="unlist" data-id="${t.id}">İlanı kaldır</button>`;
  } else if (t.status === 'sold') {
    chip = `<span class="status sld">${ic('check', 12, 2.6)} Satıldı · ${TL(t.soldFor)} nakit</span>`;
    actions = `<button class="btn ghost sm" data-act="ticket" data-id="${t.id}">Detay</button>`;
  } else {
    chip = '<span class="status usd">Kullanıldı</span>';
    actions = `<button class="btn ghost sm" data-act="ticket" data-id="${t.id}">Detay</button>`;
  }
  return `<div class="tk"><div class="tk-top">${poster(e)}<div class="tk-body"><b>${esc(e.title)}</b><small>${dayLabel(e.start)} · ${fmtTime(e.start)} · ${esc(e.venue)}</small><small>${esc(t.seat)} · ${esc(t.gate)}</small>${chip}</div></div><div class="tk-actions">${actions}</div></div>`;
}
VIEWS.profile = () => {
  const tk = state.tickets;
  const groups = {
    up: tk.filter((t) => t.status === 'active'),
    on: tk.filter((t) => t.status === 'listed'),
    past: tk.filter((t) => t.status === 'sold' || t.status === 'used'),
  };
  const list = groups[P.seg];
  const emptyMsg = { up: ['🎟️', 'Yaklaşan biletin yok', 'Etkinliklere göz atıp bilet alabilirsin.'], on: ['🔁', 'Satışta biletin yok', 'Gidemediğin bir bileti buradan satışa çıkarabilirsin.'], past: ['🗂️', 'Geçmiş bilet yok', 'Kullanılan ve satılan biletlerin burada görünür.'] }[P.seg];
  const city = cityById(state.city);
  return `<div class="scroll">
    <div class="prof-head"><div class="av">DK</div><div><b>Deniz Kaya</b><small>${city.name} · ${state.userEvents.length} etkinlik ekledi</small></div></div>
    <div class="wallet">
      <div class="wcard cash"><small>${ic('wallet', 15, 2)} Nakit bakiye</small><b>${TL(state.cash)}</b><em>Bilet satışlarından; IBAN'a çekilebilir</em><button data-act="withdraw">Hesabıma aktar</button></div>
      <div class="wcard jeton"><small>${ic('coin', 15, 2)} Jeton</small><b>${state.jeton}</b><em>= ${TL(state.jeton)} uygulama içi harcama</em><button data-act="sheet" data-sheet="add">+ Jeton kazan</button></div>
    </div>
    <div class="sec" id="tk-anchor"><h2>Biletlerim</h2><span>${tk.filter((t) => t.status === 'active' || t.status === 'listed').length} aktif</span></div>
    <div style="padding:0 18px"><div class="seg">
      <button class="${P.seg === 'up' ? 'on' : ''}" data-act="seg" data-id="up">Yaklaşan ${groups.up.length}</button>
      <button class="${P.seg === 'on' ? 'on' : ''}" data-act="seg" data-id="on">Satışta ${groups.on.length}</button>
      <button class="${P.seg === 'past' ? 'on' : ''}" data-act="seg" data-id="past">Geçmiş ${groups.past.length}</button>
    </div>
    ${list.length ? list.map(tkCard).join('') : `<div class="empty"><div class="em">${emptyMsg[0]}</div><b>${emptyMsg[1]}</b>${emptyMsg[2]}</div>`}</div>
    <div class="sec"><h2>Hesap</h2></div>
    <div class="menu">
      <button data-act="sheet" data-sheet="add"><span class="mi-ic">${ic('plus', 18, 2.2)}</span>Etkinlik ekle<span class="chev">${ic('chevR', 18)}</span></button>
      <button data-act="sheet" data-sheet="city"><span class="mi-ic">${ic('pin', 18)}</span>Şehrim<small>${city.name}</small></button>
      <button data-act="bell"><span class="mi-ic">${ic('bell', 18)}</span>Bildirimler<span class="chev">${ic('chevR', 18)}</span></button>
      <button data-act="reset-app"><span class="mi-ic">${ic('swap', 18)}</span>Demo verisini sıfırla<span class="chev">${ic('chevR', 18)}</span></button>
    </div>
  </div>`;
};

/* ---- Bilet detayı ---- */
VIEWS.ticket = (t) => {
  const tk = ticket(t.id);
  if (!tk) return '<div class="scroll"><div class="empty">Bilet bulunamadı.</div></div>';
  const e = evById(tk.eventId);
  const live = tk.status === 'active' || tk.status === 'listed';
  const ms = e.start - Date.now();
  let below = '';
  if (tk.status === 'active') {
    below = `${ms > 0 ? `<div class="countdown">${ic('clock', 20)}<span>Etkinliğe <b>${countdown(ms)}</b> kaldı. Gidemeyeceksen biletin boşa gitmesin, şimdi sat.</span></div>` : ''}
      <button class="btn accent block" data-act="sheet" data-sheet="sell" data-id="${tk.id}">${ic('swap', 18)} Bileti sat</button>
      <div class="btn-row" style="margin:0"><button class="btn ghost" data-act="event-open" data-id="${e.id}" data-tab="explore">${ic('map', 18)} Çevreni keşfet</button><button class="btn ghost" data-act="sheet" data-sheet="transport" data-id="${e.id}">${ic('nav', 18)} Yol tarifi</button></div>`;
  } else if (tk.status === 'listed') {
    below = `<div class="note warn">${ic('swap', 16)}<span>Biletin <b>${TL(tk.listPrice)}</b> fiyatla ilanda. Alıcı bulununca <b>${TL(netOf(tk.listPrice))}</b> nakit olarak bakiyene geçer.</span></div>
      <button class="btn soft block" data-act="unlist" data-id="${tk.id}">İlanı kaldır</button>`;
  } else if (tk.status === 'sold') {
    below = `<div class="note ok">${ic('check', 16, 2.4)}<span>${tk.soldVia === 'guaranteed' ? "Kultour biletini garantili aldı" : 'Biletin bir alıcıya devredildi'}. <b>${TL(tk.soldFor)}</b> nakit bakiyene eklendi.</span></div>`;
  } else {
    below = `<div class="note">${ic('info', 16)}<span>Bu etkinlik tamamlandı.</span></div>`;
  }
  return `<div class="scroll nopad">
    <div class="float-bar"><button class="fab" data-act="back">${ic('chevL', 20, 2.2)}</button></div>
    ${poster(e, 'tk-hero')}
    <div class="tk-card">
      <div class="head"><h1>${esc(e.title)}</h1><p>${ic('pin', 15)}${esc(e.venue)}</p></div>
      <div class="perf"></div>
      <div class="qr ${live ? '' : 'dead'}">${qrSvg(tk.id + e.id)}${live ? '' : `<span class="dead-lbl">${tk.status === 'sold' ? 'Devredildi' : 'Kullanıldı'}</span>`}</div>
      <div class="qr-id">KLT-${hash(tk.id + e.id).toString(36).toUpperCase().slice(0, 8)}</div>
      <div class="perf"></div>
      <div class="tk-grid">
        <div><small>Tarih</small><b>${dayLabel(e.start)}</b></div><div><small>Saat</small><b>${fmtTime(e.start)}</b></div>
        <div><small>Koltuk / Yer</small><b>${esc(tk.seat)}</b></div><div><small>Giriş</small><b>${esc(tk.gate)}</b></div>
      </div>
    </div>
    <div class="tk-below">${below}</div>
  </div>`;
};

/* ============================== Alt sayfalar ============================== */
const SHEETS = {};

SHEETS.city = () => `<h2>Şehrini seç</h2><p class="lead">Etkinlikler ve rotalar seçtiğin şehre göre hazırlanır.</p>
  <button class="btn soft block" data-act="use-location" style="margin-bottom:6px">${ic('pin', 18, 2)} Konumumu kullan</button>
  ${CITIES.map((c) => `<button class="cityrow" data-act="set-city" data-id="${c.id}"><span class="ce">${c.emoji}</span><div><b>${c.name}</b><small>${eventsIn(c.id).length} etkinlik</small></div>${state.city === c.id ? `<span class="ck">${ic('check', 22, 2.6)}</span>` : ''}</button>`).join('')}`;

SHEETS.add = () => {
  const days = Array.from({ length: 14 }, (_, i) => addDays(startOfDay(new Date()), i));
  return `<h2>Etkinlik ekle</h2><p class="lead">Duyduğun bir etkinliği topluluğa ekle. Onaylanınca <b>+${JETON_PER_EVENT} jeton</b> kazanırsın.</p>
    <div class="reward">${ic('coin', 20, 2)}<span>Jeton uygulama içinde harcanır (1 jeton = ₺1). Bilet satışından kazandığın para ise nakit gelir.</span></div>
    <div class="field" id="fg-title"><label>Etkinlik adı</label><input id="f-title" placeholder="Örn. Sokak Festivali" autocomplete="off"></div>
    <div class="field"><label>Kategori</label><div class="chips" id="f-cats">${CATS.map((c) => `<button class="chip ${SH.cat === c.id ? 'on' : ''}" data-act="pick-cat" data-id="${c.id}">${c.emoji} ${c.name}</button>`).join('')}</div></div>
    <div class="two">
      <div class="field"><label>Şehir</label><select id="f-city">${CITIES.map((c) => `<option value="${c.id}" ${c.id === state.city ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
      <div class="field"><label>Tarih</label><select id="f-day">${days.map((d, i) => `<option value="${i}">${dayLabel(d)}</option>`).join('')}</select></div>
    </div>
    <div class="two">
      <div class="field"><label>Saat</label><input id="f-time" type="time" value="19:00"></div>
      <div class="field"><label>Fiyat (₺)</label><input id="f-price" type="number" min="0" inputmode="numeric" placeholder="Ücretsizse 0"></div>
    </div>
    <div class="field" id="fg-venue"><label>Mekân</label><input id="f-venue" placeholder="Örn. Kent Meydanı" autocomplete="off"></div>
    <button class="btn primary block" data-act="add-confirm">Ekle ve +${JETON_PER_EVENT} jeton kazan</button>`;
};

SHEETS.sell = () => {
  const tk = ticket(SH.id), e = evById(tk.eventId), F = tk.face;
  const step = F >= 1000 ? 50 : F >= 300 ? 10 : 5;
  const min = Math.max(step, Math.round((F * 0.5) / step) * step);
  const guar = guaranteed(F);
  const net = netOf(SH.price);
  const list = SH.opt === 'list';
  return `<h2>Bileti sat</h2><p class="lead">${esc(e.title)} · ${dayLabel(e.start)} ${fmtTime(e.start)}<br>Bilet bedeli ${TL(F)}</p>
    <div class="opt ${list ? 'sel' : ''}" data-act="sell-opt" data-opt="list" role="button">
      <div class="opt-h"><span class="rd">${list ? ic('check', 14, 3.2) : ''}</span><b>İlan ver, alıcı bul</b><span class="tagr">En yüksek kazanç</span></div>
      <p>Biletin Kultour'da ilana çıkar, etkinliği arayan biri satın alır.</p>
      ${list ? `<div class="opt-body">
        <div class="calc" style="display:flex;justify-content:space-between;font-weight:700;color:var(--ink)"><span>Satış fiyatı</span><span id="sp">${TL(SH.price)}</span></div>
        <input class="range" id="priceRange" type="range" min="${min}" max="${F}" step="${step}" value="${SH.price}">
        <div class="calc"><div><span>Kultour komisyonu (%${COMMISSION * 100})</span><span id="sc">−${TL(SH.price - net)}</span></div><div class="t"><span>Sana kalan</span><span id="sn">${TL(net)}</span></div></div></div>` : ''}
    </div>
    <div class="opt ${!list ? 'sel' : ''}" data-act="sell-opt" data-opt="now" role="button">
      <div class="opt-h"><span class="rd">${!list ? ic('check', 14, 3.2) : ''}</span><b>Kultour'a hemen sat</b><span class="tagr o">Garantili</span></div>
      <p>Alıcı beklemeden Kultour biletini satın alır. Etkinliğe 2 saat kalana kadar açıktır.</p>
      ${!list ? `<div class="opt-big">${TL(guar)}</div>` : ''}
    </div>
    <div class="note ok" style="margin:2px 0 14px">${ic('wallet', 16, 2)}<span>Satıştan kazandığın para jeton değil, <b>nakit</b> olarak bakiyene geçer.</span></div>
    <button class="btn ${list ? 'primary' : 'accent'} block" data-act="sell-confirm" id="sellBtn">${list ? `İlana çıkar · sana ${TL(net)} kalır` : `Kultour'a sat · ${TL(guar)} nakit`}</button>`;
};

SHEETS.buy = () => {
  const e = evById(SH.id);
  const L = SH.l ? state.listings.find((x) => x.id === SH.l) : null;
  if (SH.done) {
    return `<div class="success"><div class="big">🎉</div><h2>Biletin hazır</h2><p class="lead">${esc(e.title)} biletin Biletlerim'e eklendi.</p>
      <button class="btn primary block" data-act="go-ticket" data-id="${SH.done}">Biletimi göster</button></div>`;
  }
  const price = L ? L.price : e.price;
  const useJ = SH.jeton ? Math.min(state.jeton, price) : 0;
  return `<h2>${L ? 'Devredilen bileti al' : 'Bilet al'}</h2><p class="lead">${esc(e.title)} · ${dayLabel(e.start)} ${fmtTime(e.start)}${L ? `<br>Satıcı: ${esc(L.seller)} · Kultour doğrulamalı` : ''}</p>
    <div class="calc" style="font-size:14px"><div><span>Bilet</span><span>${TL(price)}</span></div>${useJ ? `<div><span>Jeton kullanımı</span><span style="color:var(--ok)">−${TL(useJ)}</span></div>` : ''}<div class="t"><span>Ödenecek</span><span>${TL(price - useJ)}</span></div></div>
    ${state.jeton > 0 ? `<button class="pay" style="width:100%;text-align:left" data-act="toggle-jeton"><span style="font-size:22px">🪙</span><span style="flex:1"><b>Jeton kullan</b><br><small style="color:var(--ink2)">${state.jeton} jeton bakiyen var</small></span><span class="toggle ${SH.jeton ? 'on' : ''}"></span></button>` : ''}
    <div class="pay"><span style="font-size:22px">💳</span><span><b>•••• 4242</b><br><small style="color:var(--ink2)">Kayıtlı kart</small></span></div>
    <button class="btn primary block" data-act="buy-confirm">${price - useJ > 0 ? `${TL(price - useJ)} öde ve bileti al` : 'Bileti al'}</button>`;
};

SHEETS.transport = () => {
  const e = evById(SH.id), city = cityById(e.city), q = encodeURIComponent(`${e.venue}, ${city.name}`);
  const g = (mode) => `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=${mode}`;
  const y = `https://yandex.com.tr/maps/?rtext=~${e.coord[0]},${e.coord[1]}&rtt=auto`;
  const row = (href, emo, title, sub) => `<a class="link-btn" href="${href}" target="_blank" rel="noopener"><span class="le">${emo}</span><div><b>${title}</b><small>${sub}</small></div>${ic('external', 18)}</a>`;
  return `<h2>Ulaşım seç</h2><p class="lead">${esc(e.venue)} için rotayı tercih ettiğin uygulamada aç.</p>
    ${row(y, '🚕', 'Yandex Go · taksi', 'Varış noktası hazır olarak açılır')}
    ${row(g('driving'), '🗺️', 'Google Maps · araç', 'Anlık trafikle en hızlı yol')}
    ${row(g('transit'), '🚌', 'Google Maps · toplu taşıma', 'Otobüs ve tramvay saatleriyle')}
    ${row(g('walking'), '🚶', 'Google Maps · yürüyüş', 'Yakınsa en keyifli seçenek')}
    <div class="note">${ic('info', 16)}<span>Mobil uygulamada bu seçimler Yandex Go ve Google Maps'e varış noktasıyla birlikte devredilir.</span></div>`;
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
  $('#tabbar').innerHTML = tb('home', 'home', 'Ana Sayfa') +
    `<button class="tab mid ${active === 'search' ? 'on' : ''}" data-act="tab" data-tab="search"><span class="orb">${ic('search', 24, 2.2)}</span><span>Ara</span></button>` +
    tb('profile', 'user', 'Profil');
}
function render(o = {}) {
  const t = cur();
  const key = t.screen + (t.id || '');
  const old = $('#view .scroll');
  const prev = old ? old.scrollTop : 0;
  const el = document.createElement('div');
  el.className = 'screen' + (o.anim ? ' anim-' + o.anim : '');
  el.innerHTML = VIEWS[t.screen](t);
  $('#view').replaceChildren(el);
  const sc = $('.scroll', el);
  if (sc && key === lastKey && !o.reset) sc.scrollTop = prev;
  lastKey = key;
  const isRoot = ROOTS.includes(t.screen);
  $('#tabbar').classList.toggle('hidden', !isRoot);
  if (isRoot) renderTabbar(t.screen);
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
  const t = ticket(id);
  if (!t || t.status !== 'listed') return;
  const net = netOf(t.listPrice);
  t.status = 'sold'; t.soldVia = 'market'; t.soldFor = net;
  state.cash += net;
  state.listings = state.listings.filter((l) => l.ticketId !== id);
  save();
  notify('Biletin satıldı 🎉', `${evById(t.eventId).title}: ${TL(net)} nakit bakiyene eklendi.`, '💸');
  render();
}
state.tickets.filter((t) => t.status === 'listed').forEach((t) => armSale(t.id, 4000));

/* ============================== Etkileşim ============================== */
function go(screen, params = {}, anim = 'push') {
  nav.push({ screen, ...params });
  render({ anim, reset: true });
}
function addTicketFor(e, via, paid) {
  const t = { id: 't' + Date.now().toString(36) + rand(99), eventId: e.id, seat: e.price === 0 ? 'Serbest giriş' : e.cat === 'workshop' ? `Masa ${1 + rand(8)}` : `${String.fromCharCode(65 + rand(8))}-${1 + rand(20)}`, gate: `Kapı ${1 + rand(3)}`, face: e.price || 0, paid, via, status: 'active' };
  state.tickets.unshift(t);
  return t;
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
  bell: () => notify('Bildirimler açık', 'Yakınında yeni etkinlik olunca haber veririz.', '🔔'),
  withdraw: () => {
    if (state.cash <= 0) { notify('Bakiye yok', 'Bir bilet sattığında nakit bakiyen burada görünür.', '💳'); return; }
    notify('Transfer talimatı alındı', `${TL(state.cash)} IBAN hesabına aktarılacak.`, '🏦');
    state.cash = 0; save(); render();
  },
  'use-location': () => { state.city = 'eskisehir'; save(); closeSheet(); render(); notify('Konumun bulundu', "Eskişehir'desin. Etkinlikleri buna göre getirdik.", '📍'); },
  'set-city': (d) => { state.city = d.id; save(); closeSheet(); render(); },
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
    notify(`+${JETON_PER_EVENT} jeton kazandın`, `"${title}" topluluk etkinliği olarak yayında.`, '🪙');
  },
  'sell-opt': (d) => { if (SH.opt !== d.opt) { SH.opt = d.opt; renderSheet(true); } },
  'sell-confirm': () => {
    const tk = ticket(SH.id), e = evById(tk.eventId);
    if (SH.opt === 'list') {
      tk.status = 'listed'; tk.listPrice = SH.price;
      state.listings.push({ id: 'u-' + tk.id, eventId: tk.eventId, seller: 'Sen', price: SH.price, ticketId: tk.id, mine: true });
      save(); closeSheet(); render();
      notify('İlanın yayında', `${e.title} için ${TL(SH.price)} fiyatla alıcı aranıyor.`, '🔁');
      armSale(tk.id);
    } else {
      const amt = guaranteed(tk.face);
      tk.status = 'sold'; tk.soldVia = 'guaranteed'; tk.soldFor = amt;
      state.cash += amt;
      save(); closeSheet(); render();
      notify('Biletin satıldı 🎉', `Kultour biletini aldı. ${TL(amt)} nakit bakiyene eklendi.`, '💸');
    }
  },
  unlist: (d) => {
    const tk = ticket(d.id);
    clearTimeout(saleTimers[d.id]);
    tk.status = 'active'; delete tk.listPrice;
    state.listings = state.listings.filter((l) => l.ticketId !== d.id);
    save(); render();
    notify('İlan kaldırıldı', 'Biletin yine sende, etkinliğe gidebilirsin.', '🎟️');
  },
  buy: (d) => {
    const e = evById(d.id);
    if (e.price === 0 && !d.l) {
      const t = addTicketFor(e, 'official', 0);
      save(); render(); notify('Yerin ayrıldı', `${e.title} bileti Biletlerim'e eklendi.`, '🎟️');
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
    const t = addTicketFor(e, L ? 'resale' : 'official', price - useJ);
    save();
    SH.done = t.id;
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
    $('#sellBtn').textContent = `İlana çıkar · sana ${TL(net)} kalır`;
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
  notify('Demo sıfırlandı', 'Tüm bilet ve bakiyeler başlangıç durumunda.', '↩️');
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
