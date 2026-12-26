// Five seamless prints, each a 240x240 tile in one ink. Edges wrap, so they repeat without a seam.
const PRINTS = (() => {
  const T = 240, n = v => v.toFixed(1);
  const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
  // closed smooth curve through points
  const smooth = p => { let d = ''; const L = p.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    p.forEach((q, i) => { const e = m(q, p[(i + 1) % L]); if (!i) { const s = m(p[L - 1], q); d = `M${n(s[0])} ${n(s[1])}`; } d += `Q${n(q[0])} ${n(q[1])} ${n(e[0])} ${n(e[1])}`; }); return d + 'Z'; };
  const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  const blob = (r, R, k = 8, w = .25) => smooth(Array.from({ length: k }, (_, i) => pol(r * (1 - w / 2 + R() * w), i / k * 6.283)));
  const P = (d, o = 1, x = '') => `<path d="${d}" opacity="${o}" ${x}/>`;
  // cat marking: a lopsided ring broken into uneven, lumpy pieces around a darker middle
  const cat = (r, R, parts, fill, t) => { const p = R() * 6.28, q = R() * 6.28, v = R() * 6.28, f = a => r * (.9 + .1 * Math.sin(2 * a + p) + .09 * Math.sin(3 * a + q));
    let s = fill ? P(smooth(Array.from({ length: 12 }, (_, i) => pol(f(i / 12 * 6.283) * .8, i / 12 * 6.283))), fill) : '', a = R() * 6.28;
    const cuts = Array.from({ length: parts }, () => .55 + R()), sum = cuts.reduce((x, y) => x + y);
    for (const c of cuts) { const w = c / sum * 6.283, b = a + w - .16 - R() * .34, k = Math.max(4, Math.round(w * 3.2)), o = [], u = [];
      for (let i = 0; i <= k; i++) { const g = a + (b - a) * i / k, end = i == 0 || i == k ? .55 : 1; o.push(pol(f(g) * (1.03 + (R() - .5) * .14), g)); u.unshift(pol(f(g) * (1 - t * end * (.7 + R() * .75)), g)); }
      s += P(smooth([...o, ...u])); a += w; }
    return `<g transform="scale(1.12 .84)">${s}</g>`; };
  const M = {
    rosette: (r, R) => r < 12 ? P(blob(r, R, 6, .5)) : cat(r, R, 3 + (R() * 3 | 0), .34, .33),
    leopard: (r, R) => r < 9 ? P(blob(r, R, 6, .5)) : cat(r, R, 2 + (R() * 2 | 0), 0, .42),
    gears: (r) => { const z = Math.max(8, Math.round(r / 2.6)), pts = []; for (let i = 0; i < z; i++) for (const [f, k] of [[0, .8], [.12, 1], [.42, 1], [.54, .8]]) pts.push(pol(r * k, (i + f) / z * 6.283).map(n).join(' '));
      const c = (q, x = 0, y = 0) => `M${n(x - q)} ${n(y)}a${n(q)} ${n(q)} 0 1 0 ${n(2 * q)} 0a${n(q)} ${n(q)} 0 1 0 ${n(-2 * q)} 0Z`;
      let d = 'M' + pts.join('L') + 'Z' + c(r * .17); if (r > 18) for (let i = 0; i < 5; i++) d += c(r * .15, ...pol(r * .46, i / 5 * 6.283));
      return P(d, 1, 'fill-rule="evenodd"') + (r > 18 ? `<circle r="${n(r * .69)}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.3"/>` : ''); },
    flower: (r) => { if (r < 12) return P(`M0 ${-r}C${r} ${-r * .4} ${r * .7} ${r * .7} 0 ${r}C${-r * .7} ${r * .7} ${-r} ${-r * .4} 0 ${-r}Z`, .6);
      let s = ''; for (let i = 0; i < 5; i++) s += `<g transform="rotate(${i * 72})">${P(`M0 ${n(-r * .16)}C${n(-r * .3)} ${n(-r * .3)} ${n(-r * .56)} ${n(-r * .82)} ${n(-r * .2)} ${n(-r * .98)}Q${n(-r * .06)} ${n(-r)} 0 ${n(-r * .87)}Q${n(r * .06)} ${n(-r)} ${n(r * .2)} ${n(-r * .98)}C${n(r * .56)} ${n(-r * .82)} ${n(r * .3)} ${n(-r * .3)} 0 ${n(-r * .16)}Z`, .82)}<path d="M0 ${n(-r * .26)}V${n(-r * .66)}M${n(-r * .06)} ${n(-r * .3)}L${n(-r * .19)} ${n(-r * .6)}M${n(r * .06)} ${n(-r * .3)}L${n(r * .19)} ${n(-r * .6)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/></g>`;
      return s + `<circle r="${n(r * .13)}"/>`; },
    skulls: (r, R) => { if (r < 12) return P(`M0 ${-r}L${r * .35} ${-r * .35}L${r} 0L${r * .35} ${r * .35}L0 ${r}L${-r * .35} ${r * .35}L${-r} 0L${-r * .35} ${-r * .35}Z`, .7);
      const k = r / 30, q = (d) => d; return `<g transform="scale(${n(k * 10) / 10})">${P(q('M0 -29C17 -29 25 -18 25 -5C25 3 22 7 19 10C18 13 18 16 14 17L13 27C6 31 -6 31 -13 27L-14 17C-18 16 -18 13 -19 10C-22 7 -25 3 -25 -5C-25 -18 -17 -29 0 -29ZM-17 -4C-18 3 -13 8 -8 7C-3 6 -2 1 -4 -4C-7 -9 -16 -9 -17 -4ZM17 -4C18 3 13 8 8 7C3 6 2 1 4 -4C7 -9 16 -9 17 -4ZM0 6C-2 9 -4 13 -2 14L0 12L2 14C4 13 2 9 0 6ZM-8 19H-6V27H-8ZM-1 20H1V28H-1ZM6 19H8V27H6Z'), 1, 'fill-rule="evenodd"')}</g>`; }
  };
  const sizes = { rosette: [38, 36, 34, 32, 30, 28, 27, 25, 23, 21, 19, 9, 8, 8, 7, 7, 6, 6, 6], leopard: [22, 21, 20, 20, 19, 19, 18, 18, 17, 17, 16, 16, 15, 15, 14, 14, 14, 14, 13, 13, 13, 7, 7, 6, 6, 6, 5, 5, 5, 5, 4, 4, 4], gears: [44, 36, 31, 26, 22, 18, 15, 13, 11, 10, 9, 8, 8], flower: [42, 37, 32, 28, 24, 21, 18, 10, 9, 9, 8, 8, 7, 7], skulls: [35, 33, 31, 29, 26, 23, 7, 7, 6, 6, 6, 5, 5, 5] };
  const gap = { rosette: -1, leopard: -.5, gears: 1.5, flower: 2, skulls: 4 }, seed = { rosette: 7, leopard: 21, gears: 5, flower: 9, skulls: 3 };
  const out = {};
  for (const k in M) { const R = rng(seed[k]), put = []; let s = '';
    for (const r of sizes[k]) for (let t = 0; t < 4000; t++) { const x = R() * T, y = R() * T, w = (a, b) => { const d = Math.abs(a - b); return Math.min(d, T - d); };
      if (put.some(p => Math.hypot(w(x, p[0]), w(y, p[1])) < r + p[2] + gap[k])) continue;
      put.push([x, y, r]); const a = k == 'skulls' ? R() * 50 - 25 : k == 'rosette' || k == 'leopard' ? 65 + R() * 50 : R() * 360, m = M[k](r, R);
      for (const i of [-T, 0, T]) for (const j of [-T, 0, T]) if (x + i > -r - 4 && x + i < T + r + 4 && y + j > -r - 4 && y + j < T + r + 4) s += `<g transform="translate(${n(x + i)} ${n(y + j)}) rotate(${n(a)})">${m}</g>`;
      break; }
    out[k] = s; }
  return { size: T, art: out };
})();
if (typeof module !== 'undefined') module.exports = PRINTS;
