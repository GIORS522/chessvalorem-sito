/* ChessValorem – motore scacchistico.
   Scritto da zero il 19 dicembre 2026 per chessvalorem.com.
   Non contiene codice di altri progetti o motori.
   Funziona nella pagina (oggetto CV), in un Web Worker e in Node. */
(function (root) {
'use strict';
// Scacchiera "0x88": casella = traversa*16 + colonna. Bianco positivo, Nero negativo.
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LET = '.PNBRQK', ITA = ['', '', 'C', 'A', 'T', 'D', 'R'];
const DN = [33, 31, 18, 14, -33, -31, -18, -14], DB = [17, 15, -17, -15], DR = [16, 1, -16, -1], DK = DB.concat(DR);
const DIRS = [null, null, DN, DB, DR, DK, DK];
const EP = 1, CASTLE = 2, DOUBLE = 3;
const mk = (f, t, pr, fl) => f | t << 7 | (pr || 0) << 14 | (fl || 0) << 17;
const from = m => m & 127, to = m => m >> 7 & 127, promo = m => m >> 14 & 7, flag = m => m >> 17 & 3;
const name = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1), sq = n => n.charCodeAt(0) - 97 + (+n[1] - 1) * 16;
const uci = m => name(from(m)) + name(to(m)) + (promo(m) ? LET[promo(m)].toLowerCase() : '');
// Diritti di arrocco: 1 = bianco corto, 2 = bianco lungo, 4 = nero corto, 8 = nero lungo.
const RIGHTS = new Uint8Array(128).fill(15);
RIGHTS[4] = 12; RIGHTS[7] = 14; RIGHTS[0] = 13; RIGHTS[116] = 3; RIGHTS[119] = 11; RIGHTS[112] = 7;

// Numeri casuali ripetibili per riconoscere le posizioni già viste.
let seed = 19122026;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return (x ^ x >>> 14) | 0; };
const Z1 = new Int32Array(13 * 128), Z2 = new Int32Array(13 * 128), C1 = [], C2 = [], E1 = [], E2 = [];
for (let i = 0; i < Z1.length; i++) { Z1[i] = rnd(); Z2[i] = rnd(); }
for (let i = 0; i < 16; i++) { C1.push(rnd()); C2.push(rnd()); }
for (let i = 0; i < 128; i++) { E1.push(rnd()); E2.push(rnd()); }
const T1 = rnd(), T2 = rnd();

class Position {
  constructor(fen) { this.load(fen || START); }
  load(fen) {
    const [bd, t, c, e, h, n] = fen.trim().split(/\s+/);
    this.b = new Int8Array(128); this.king = [0, 0]; this.h1 = this.h2 = 0; this.stack = [];
    let r = 7, f = 0;
    for (const x of bd) {
      if (x === '/') { r--; f = 0; } else if (x > '0' && x < '9') f += +x;
      else { const k = LET.indexOf(x.toUpperCase()); this.put(r * 16 + f++, x < 'a' ? k : -k); }
    }
    this.turn = t === 'b' ? -1 : 1;
    this.castle = 0; [...'KQkq'].forEach((x, i) => { if (c && c.includes(x)) this.castle |= 1 << i; });
    this.ep = e && e !== '-' ? sq(e) : -1; this.half = +h || 0; this.full = +n || 1;
  }
  put(s, p) { this.b[s] = p; if (p) { this.h1 ^= Z1[(p + 6) * 128 + s]; this.h2 ^= Z2[(p + 6) * 128 + s]; if (p === K) this.king[0] = s; else if (p === -K) this.king[1] = s; } }
  take(s) { const p = this.b[s]; this.b[s] = 0; if (p) { this.h1 ^= Z1[(p + 6) * 128 + s]; this.h2 ^= Z2[(p + 6) * 128 + s]; } return p; }
  // La presa al varco conta nella posizione solo se un pedone può davvero farla.
  epReal() {
    if (this.ep < 0) return -1; const c = this.turn;
    for (const d of [15, 17]) { const s = this.ep - c * d; if (!(s & 0x88) && this.b[s] === c * P) {
      for (const m of this.legal()) if (flag(m) === EP) return this.ep; return -1; } }
    return -1;
  }
  k1(e) { return this.h1 ^ C1[this.castle] ^ (e < 0 ? 0 : E1[e]) ^ (this.turn < 0 ? T1 : 0); }
  k2(e) { return this.h2 ^ C2[this.castle] ^ (e < 0 ? 0 : E2[e]) ^ (this.turn < 0 ? T2 : 0); }
  attacked(s, by) {
    const b = this.b; let t;
    for (const d of [15, 17]) { t = s - by * d; if (!(t & 0x88) && b[t] === by * P) return true; }
    for (let i = 0; i < 8; i++) { t = s + DN[i]; if (!(t & 0x88) && b[t] === by * N) return true; }
    for (let i = 0; i < 8; i++) {
      const d = DK[i], line = i < 4 ? B : R; t = s + d;
      if (!(t & 0x88) && b[t] === by * K) return true;
      while (!(t & 0x88)) { const p = b[t] * by; if (p) { if (p === line || p === Q) return true; break; } if (b[t]) break; t += d; }
    }
    return false;
  }
  inCheck(c) { c = c || this.turn; return this.attacked(this.king[c > 0 ? 0 : 1], -c); }
  gen(capsOnly) {
    const out = [], b = this.b, c = this.turn;
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = b[s] * c; if (p <= 0) continue;
      if (p === P) {
        const last = c > 0 ? 7 : 0, home = c > 0 ? 1 : 6; let t = s + 16 * c;
        const add = (t, fl) => { if (t >> 4 === last) for (const k of capsOnly ? [Q] : [Q, R, B, N]) out.push(mk(s, t, k)); else out.push(mk(s, t, 0, fl)); };
        if (!b[t] && (!capsOnly || t >> 4 === last)) { add(t); if (!capsOnly && s >> 4 === home && !b[t + 16 * c]) add(t + 16 * c, DOUBLE); }
        for (const d of [15, 17]) { t = s + d * c; if (t & 0x88) continue; if (b[t] * c < 0) add(t); else if (t === this.ep && !b[t]) add(t, EP); }
        continue;
      }
      const D = DIRS[p], slide = p === B || p === R || p === Q;
      for (let i = 0; i < D.length; i++) { let t = s + D[i]; while (!(t & 0x88)) { if (b[t]) { if (b[t] * c < 0) out.push(mk(s, t)); break; } if (!capsOnly) out.push(mk(s, t)); if (!slide) break; t += D[i]; } }
      if (p === K && !capsOnly) {
        const r = c > 0 ? this.castle & 3 : this.castle >> 2;
        if (r && !this.attacked(s, -c)) {
          if (r & 1 && !b[s + 1] && !b[s + 2] && !this.attacked(s + 1, -c)) out.push(mk(s, s + 2, 0, CASTLE));
          if (r & 2 && !b[s - 1] && !b[s - 2] && !b[s - 3] && !this.attacked(s - 1, -c)) out.push(mk(s, s - 2, 0, CASTLE));
        }
      }
    }
    return out;
  }
  // Esegue la mossa; se lascia il proprio Re sotto scacco la annulla e risponde false.
  make(m) {
    const f = from(m), t = to(m), fl = flag(m), c = this.turn, u = { m, cap: 0, castle: this.castle, ep: this.ep, half: this.half };
    const p = this.take(f), cs = fl === EP ? t - 16 * c : t;
    u.cap = this.take(cs); this.put(t, promo(m) ? promo(m) * c : p);
    if (fl === CASTLE) { const k = t > f; this.put(k ? t - 1 : t + 1, this.take(k ? t + 1 : t - 2)); }
    this.castle &= RIGHTS[f] & RIGHTS[t]; this.ep = fl === DOUBLE ? f + 16 * c : -1;
    this.half = u.cap || p * c === P ? 0 : this.half + 1; if (c < 0) this.full++;
    this.turn = -c; this.stack.push(u);
    if (this.inCheck(c)) { this.undo(); return false; }
    return true;
  }
  undo() {
    const u = this.stack.pop(); if (!u) return 0;
    this.turn = -this.turn; const c = this.turn, f = from(u.m), t = to(u.m), fl = flag(u.m); if (c < 0) this.full--;
    const p = this.take(t); this.put(f, promo(u.m) ? c * P : p);
    if (u.cap) this.put(fl === EP ? t - 16 * c : t, u.cap);
    if (fl === CASTLE) { const k = t > f; this.put(k ? t + 1 : t - 2, this.take(k ? t - 1 : t + 1)); }
    this.castle = u.castle; this.ep = u.ep; this.half = u.half; return u.m;
  }
  legal() { return this.gen().filter(m => this.make(m) && (this.undo(), true)); }
  find(u) { return this.legal().find(m => uci(m) === u) || 0; }
  fen() {
    let o = ''; for (let r = 7; r >= 0; r--) { let e = 0; for (let f = 0; f < 8; f++) { const p = this.b[r * 16 + f]; if (!p) { e++; continue; } if (e) o += e; e = 0; const l = LET[Math.abs(p)]; o += p > 0 ? l : l.toLowerCase(); } if (e) o += e; if (r) o += '/'; }
    const c = [...'KQkq'].filter((x, i) => this.castle >> i & 1).join('') || '-';
    return `${o} ${this.turn > 0 ? 'w' : 'b'} ${c} ${this.ep < 0 ? '-' : name(this.ep)} ${this.half} ${this.full}`;
  }
  // Notazione italiana: R Re, D Donna, T Torre, A Alfiere, C Cavallo.
  text(m, letters) {
    const L = letters || ITA, f = from(m), t = to(m), p = Math.abs(this.b[f]), cap = this.b[t] || flag(m) === EP; let s;
    if (flag(m) === CASTLE) s = t > f ? 'O-O' : 'O-O-O';
    else if (p === P) s = (cap ? name(f)[0] + 'x' : '') + name(t) + (promo(m) ? '=' + L[promo(m)] : '');
    else {
      const twins = this.legal().filter(x => x !== m && to(x) === t && Math.abs(this.b[from(x)]) === p).map(from); let d = '';
      if (twins.length) d = twins.every(x => (x & 7) !== (f & 7)) ? name(f)[0] : twins.every(x => x >> 4 !== f >> 4) ? name(f)[1] : name(f);
      s = L[p] + d + (cap ? 'x' : '') + name(t);
    }
    this.make(m); if (this.inCheck()) s += this.legal().length ? '+' : '#'; this.undo(); return s;
  }
  poor() { // materiale insufficiente per dare matto
    const minor = []; for (let s = 0; s < 120; s++) { if (s & 0x88) continue; const p = Math.abs(this.b[s]); if (p === P || p === R || p === Q) return false; if (p === N) minor.push(2); if (p === B) minor.push(((s >> 4) + (s & 7)) % 2); }
    return minor.length < 2 || minor.every(x => x === 0) || minor.every(x => x === 1);
  }
  repeats() { // quante volte è comparsa la posizione attuale
    const a = this.epReal(), x = this.k1(a), y = this.k2(a), back = []; let n = 1;
    while (this.stack.length && this.half) { back.push(this.undo()); const e = this.epReal(); if (this.k1(e) === x && this.k2(e) === y) n++; }
    while (back.length) this.make(back.pop()); return n;
  }
  result() {
    if (!this.legal().length) return this.inCheck() ? 'matto' : 'stallo';
    if (this.poor()) return 'materiale'; if (this.half >= 100) return 'cinquanta'; if (this.repeats() >= 3) return 'ripetizione'; return '';
  }
}

/* ---- Valutazione: materiale e principi che si insegnano a lezione ---- */
const VAL = [0, 100, 320, 332, 500, 940, 0], PST = [];
for (let p = 1; p <= 6; p++) for (const end of [0, 1]) {
  const T = new Int16Array(128);
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) continue; const r = s >> 4, f = s & 7, c = 7 - Math.abs(2 * f - 7) / 1 , cr = 7 - Math.abs(2 * r - 7), mid = c + cr; // mid: 0 angolo, 12 centro
    T[s] = p === P ? (end ? r * r * 3 : r * 3 + (f > 1 && f < 6 && r > 1 ? c * 2 + r * 2 : 0) - (r === 1 && (f === 3 || f === 4) ? 18 : 0))
      : p === N ? mid * 5 - 34 - (r === 0 ? 10 : 0) : p === B ? mid * 2 - 10 - (r === 0 ? 10 : 0)
      : p === R ? (r === 6 ? 18 : 0) + (end ? 0 : c) : p === Q ? (end ? mid * 2 : mid - 5)
      : end ? mid * 5 - 30 : (r === 0 ? (f === 6 || f === 2 ? 32 : f === 4 || f === 3 ? 0 : 14) : -22 * r);
  }
  PST[p * 2 + end] = T;
}
function evaluate(g) {
  const b = g.b; let mg = 0, eg = 0, ph = 0; const bis = [0, 0], col = [new Int8Array(8), new Int8Array(8)], rooks = [];
  for (let s = 0; s < 120; s++) {
    if (s & 0x88) { s += 7; continue; } const x = b[s]; if (!x) continue;
    const c = x > 0 ? 1 : -1, p = x * c, i = c > 0 ? 0 : 1, v = c > 0 ? s : s ^ 112;
    mg += c * (VAL[p] + PST[p * 2][v]); eg += c * (VAL[p] + PST[p * 2 + 1][v]);
    if (p === P) col[i][s & 7]++; else if (p === R) { ph += 2; rooks.push(s); } else if (p === Q) ph += 4; else if (p < R) { ph++; if (p === B) bis[i]++; }
    if (p === B || p === R || p === Q) { let n = 0; const D = DIRS[p]; for (let d = 0; d < D.length; d++) { let t = s + D[d]; while (!(t & 0x88)) { n++; if (b[t]) break; t += D[d]; } } const w = p === Q ? 1 : 3; mg += c * n * w; eg += c * n * w; }
  }
  let z = 0; for (let i = 0; i < 2; i++) { const c = i ? -1 : 1; if (bis[i] > 1) z += c * 30; for (let f = 0; f < 8; f++) { const n = col[i][f]; if (n > 1) z -= c * 14 * (n - 1); if (n && !(f && col[i][f - 1]) && !(f < 7 && col[i][f + 1])) z -= c * 12; }
    const k = g.king[i], kr = k >> 4; for (let d = -1; d < 2; d++) { const t = k + 16 * c + d; if ((i ? kr > 5 : kr < 2) && !(t & 0x88) && b[t] === c * P) mg += c * 11; } }
  for (const s of rooks) { const c = b[s] > 0 ? 1 : -1, i = c > 0 ? 0 : 1; if (!col[i][s & 7]) z += c * (col[1 - i][s & 7] ? 10 : 20); }
  ph = Math.min(ph, 24); let e = (mg * ph + eg * (24 - ph)) / 24 + z;
  if (ph < 8 && Math.abs(e) > 300) { // nei finali vinti spinge il Re avversario al bordo
    const w = e > 0 ? 0 : 1, l = g.king[1 - w], k = g.king[w], edge = Math.max(Math.abs((l & 7) * 2 - 7), Math.abs((l >> 4) * 2 - 7)), dist = Math.max(Math.abs((l & 7) - (k & 7)), Math.abs((l >> 4) - (k >> 4)));
    e += (w ? -1 : 1) * (edge * 8 - dist * 8);
  }
  return Math.round(e) * g.turn;
}

/* ---- Ricerca: alfa-beta con approfondimento progressivo ---- */
const MATE = 30000, TS = 1 << 18, tt = new Int32Array(TS * 4); const killers = [], hist = new Int32Array(13 * 128);
let nodes = 0, stopAt = Infinity; const TIME = {}, seen = [];
function tick() { if ((++nodes & 1023) === 0 && Date.now() > stopAt) throw TIME; }
function order(g, ms, best, ply) {
  const k = killers[ply] || 0, s = new Map();
  for (const m of ms) { const v = flag(m) === EP ? P : Math.abs(g.b[to(m)]), a = Math.abs(g.b[from(m)]); s.set(m, m === best ? 1e9 : v ? 1e8 + v * 1000 - a : promo(m) === Q ? 9e7 : m === k ? 8e7 : hist[(g.b[from(m)] + 6) * 128 + to(m)]); }
  return ms.sort((a, b) => s.get(b) - s.get(a));
}
function quiet(g, a, b, ply) {
  tick(); const chk = ply < 40 && g.inCheck();
  if (!chk) { const e = evaluate(g); if (e >= b || ply > 60) return e; if (e > a) a = e; }
  let any = false;
  for (const m of order(g, g.gen(!chk), 0, ply)) { if (!g.make(m)) continue; any = true; const v = -quiet(g, -b, -a, ply + 1); g.undo(); if (v >= b) return v; if (v > a) a = v; }
  return chk && !any ? ply - MATE : a;
}
function search(g, d, a, b, ply, nul) {
  tick(); const x = g.k1(g.ep), y = g.k2(g.ep);
  if (ply) { if (g.half >= 100 || g.poor()) { if (!g.inCheck() || g.legal().length) return 0; } for (let i = seen.length - 2, n = g.half; i >= 0 && n > 0; i -= 2, n -= 2) if (seen[i][0] === x && seen[i][1] === y) return 0; }
  const chk = g.inCheck(); if (chk && ply < 30) d++; if (d <= 0) return quiet(g, a, b, ply);
  const i = (x & TS - 1) * 4; let best = 0;
  if (tt[i] === y && tt[i + 1]) { best = tt[i + 1]; const inf = tt[i + 3], td = inf >> 2, k = inf & 3; let v = tt[i + 2]; if (v > MATE - 200) v -= ply; else if (v < 200 - MATE) v += ply; if (ply && td >= d && (k === 1 || k === 2 && v >= b || k === 3 && v <= a)) return v; }
  seen.push([x, y]);
  try {
    if (nul && !chk && d > 2 && ply && b < MATE - 200 && pieces(g) && evaluate(g) >= b) { const ep = g.ep; g.turn = -g.turn; g.ep = -1; let v; const h = g.half; g.half = 0; try { v = -search(g, d - 3, -b, 1 - b, ply + 1, false); } finally { g.turn = -g.turn; g.ep = ep; g.half = h; } if (v >= b) return b; }
    let top = -MATE * 2, bm = 0, n = 0; const a0 = a;
    for (const m of order(g, g.gen(), best, ply)) {
      const calm = !g.b[to(m)] && !promo(m) && flag(m) !== EP, hk = (g.b[from(m)] + 6) * 128 + to(m);
      if (!g.make(m)) continue; n++; let v;
      try {
        if (n === 1) v = -search(g, d - 1, -b, -a, ply + 1, true);
        else { const red = n > 4 && d > 2 && calm && !chk && !g.inCheck() ? 1 : 0; v = -search(g, d - 1 - red, -a - 1, -a, ply + 1, true); if (v > a && (red || v < b)) v = -search(g, d - 1, -b, -a, ply + 1, true); }
      } finally { g.undo(); }
      if (v > top) { top = v; bm = m; } if (v > a) a = v;
      if (a >= b) { if (calm) { killers[ply] = m; hist[hk] = Math.min(hist[hk] + d * d, 7e7); } break; }
    }
    if (!n) return chk ? ply - MATE : 0;
    tt[i] = y; tt[i + 1] = bm; tt[i + 2] = top > MATE - 200 ? top + ply : top < 200 - MATE ? top - ply : top; tt[i + 3] = d << 2 | (top >= b ? 2 : top > a0 ? 1 : 3);
    return top;
  } finally { seen.pop(); }
}
// Servono almeno due pezzi: con meno, "passare la mossa" inganna (zugzwang).
function pieces(g) { let n = 0; for (let s = 0; s < 120; s++) if (!(s & 0x88)) { const p = g.b[s] * g.turn; if (p > P && p < K && ++n > 1) return true; } return false; }

/* livello 1 facile, 2 medio, 3 difficile. Nei primi due la scelta ha un margine d'errore umano. */
function think(g, level, ms) {
  nodes = 0; killers.length = 0; hist.fill(0); seen.length = 0; tt.fill(0);
  const past = []; for (let h = g.half; h > 0 && g.stack.length; h--) { past.push(g.undo()); } for (; past.length;) { seen.push([g.k1(g.ep), g.k2(g.ep)]); g.make(past.pop()); }
  const ms0 = g.legal(); if (!ms0.length) return null; let best = ms0[0], score = 0, depth = 0;
  if (level < 3) {
    stopAt = Infinity; let top = -1e9; const noise = level === 1 ? 170 : 45, d = level === 1 ? 0 : 1;
    for (const m of ms0) { g.make(m); let v = -search(g, d, -MATE, MATE, 1, false); if (level === 1 && v > MATE - 200 && Math.random() < .3) v = 200; g.undo(); v += (Math.random() - Math.random()) * noise; if (v > top) { top = v; best = m; } }
    return { move: uci(best), score: Math.round(top), depth: d + 1, nodes };
  }
  stopAt = Date.now() + (ms || 1500); const base = seen.length, dep = g.stack.length;
  try { for (let d = 1; d < 40; d++) { const v = search(g, d, -MATE, MATE, 0, false), x = g.k1(g.ep), i = (x & TS - 1) * 4; if (tt[i] === g.k2(g.ep) && ms0.includes(tt[i + 1])) best = tt[i + 1]; score = v; depth = d; if (Math.abs(v) > MATE - 200 || ms0.length === 1) break; } }
  catch (e) { if (e !== TIME) throw e; while (g.stack.length > dep) g.undo(); }
  seen.length = base; return { move: uci(best), score, depth, nodes };
}
function perft(g, d) { if (!d) return 1; let n = 0; for (const m of g.gen()) if (g.make(m)) { n += perft(g, d - 1); g.undo(); } return n; }
const CV = { Position, think, evaluate, perft, uci, from, to, promo, flag, name, sq, START };
if (typeof module !== 'undefined' && module.exports) module.exports = CV;
else if (typeof window === 'undefined' && typeof root.postMessage === 'function') root.onmessage = e => { const q = e.data, g = new Position(); for (const u of q.moves) g.make(g.find(u)); root.postMessage({ id: q.id, ...think(g, q.level, q.ms) }); };
else root.CV = CV;
})(typeof self !== 'undefined' ? self : globalThis);
