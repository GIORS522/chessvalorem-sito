/* ChessValorem – mini partite senza Re (guerra dei pedoni, Torre contro pedoni).
   Vince chi porta un pedone in fondo o cattura tutti i pezzi avversari.
   Scritto da zero il 19 dicembre 2026. */
(function (root) {
'use strict';
const C = root.CV || require('./engine.js'), V = [0, 100, 300, 300, 500, 900, 0];
// Se chi muove ha il Re, sono vietate le mosse che lo lasciano sotto attacco.
const moves = g => { g.ep = -1; const c = g.turn, k = c > 0 ? 0 : 1, l = g.gen().filter(m => !C.promo(m) || C.promo(m) === 5);
  return g.b[g.king[k]] !== 6 * c ? l : l.filter(m => { const u = make(g, m), ok = !g.attacked(g.king[k], -c); undo(g, u); return ok; }); };
const make = (g, m) => { const u = { m, cap: g.take(C.to(m)), p: g.take(C.from(m)) }; g.put(C.to(m), u.p); g.turn = -g.turn; return u; };
const undo = (g, u) => { g.turn = -g.turn; g.take(C.to(u.m)); g.put(C.from(u.m), u.p); if (u.cap) g.put(C.to(u.m), u.cap); };
// Esito dopo la mossa u: 1 = ha vinto il Bianco, -1 = il Nero, 0 = patta, null = si continua.
function outcome(g, u) {
  const c = -g.turn, r = C.to(u.m) >> 4; if (u.p * c === 1 && r === (c > 0 ? 7 : 0)) return c;
  let any = false; for (let s = 0; s < 120; s++) if (!(s & 136) && g.b[s] * g.turn > 0) { any = true; break; }
  if (!any) return c; return moves(g).length ? null : 0;
}
function value(g) { let e = 0; for (let s = 0; s < 120; s++) { if (s & 136) continue; const p = g.b[s]; if (!p) continue; const c = p > 0 ? 1 : -1, a = p * c; e += c * V[a]; if (a === 1) { const r = c > 0 ? s >> 4 : 7 - (s >> 4); let free = true; for (let t = s + 16 * c; !(t & 136); t += 16 * c) for (const d of [-1, 0, 1]) if (!(t + d & 136) && g.b[t + d] === -c) free = false; e += c * (r * r * 2 + (free ? r * 25 : 0)); } } return e * g.turn; }
function search(g, d, a, b, ply) {
  if (d <= 0) return value(g);
  for (const m of moves(g).sort((x, y) => Math.abs(g.b[C.to(y)]) - Math.abs(g.b[C.to(x)]))) { const u = make(g, m), o = outcome(g, u); const v = o === null ? -search(g, d - 1, -b, -a, ply + 1) : o === 0 ? 0 : 9000 - ply; undo(g, u); if (v > a) a = v; if (a >= b) break; }
  return a;
}
function think(g, depth, noise) { let best = 0, top = -1e9; for (const m of moves(g)) { const u = make(g, m), o = outcome(g, u); let v = o === null ? -search(g, depth - 1, -1e8, 1e8, 1) : o === 0 ? 0 : 9000; undo(g, u); v += Math.random() * (noise || 1); if (v > top) { top = v; best = m; } } return best; }
const M = { moves, make, undo, outcome, think };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.Mini = M;
})(typeof self !== 'undefined' ? self : globalThis);
