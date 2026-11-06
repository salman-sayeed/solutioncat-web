// Build logo SVGs: geometric mark + wordmark traced (marching squares) from the raster.
// usage: node trace.cjs <logo-full.webp> <outDir>
const sharp = require(require.resolve('sharp', { paths: [process.cwd()] }));
const fs = require('fs');
const path = require('path');

const [src, outDir] = process.argv.slice(2);
const RED = '#EC2A27';
const INK = '#221F1F';

/* ---------- Mark (measured from the 1530px PNG: centre 889,601) ---------- */
// wedges: [startDeg, endDeg, radius, color]  (0° = right, counter-clockwise)
const WEDGES = [
  [0, 45, 400, INK],
  [45, 90, 470, RED],
  [90, 135, 534, INK],
  [135, 180, 648, RED],
  [180, 225, 648, INK],
  [225, 270, 861, RED],
];
const r2 = (n) => Math.round(n * 100) / 100;
function markPaths(cx, cy, s) {
  return WEDGES.map(([a1, a2, r, c]) => {
    const R = r * s;
    const p = (a) => [r2(cx + R * Math.cos((a * Math.PI) / 180)), r2(cy - R * Math.sin((a * Math.PI) / 180))];
    const [x1, y1] = p(a1);
    const [x2, y2] = p(a2);
    return `<path fill="${c}" d="M${r2(cx)} ${r2(cy)}L${x1} ${y1}A${r2(R)} ${r2(R)} 0 0 0 ${x2} ${y2}Z"/>`;
  }).join('');
}

/* ---------- Marching squares ---------- */
function trace(field, w, h, t = 0.5) {
  const v = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : field[y * w + x]);
  // edge point keyed by edge id; horizontal edge (x,y)-(x+1,y) = 'h', vertical (x,y)-(x,y+1) = 'v'
  const pt = new Map();
  const edgePoint = (kind, x, y) => {
    const k = `${kind}${x},${y}`;
    if (!pt.has(k)) {
      const a = v(x, y);
      const b = kind === 'h' ? v(x + 1, y) : v(x, y + 1);
      const f = a === b ? 0.5 : (t - a) / (b - a);
      pt.set(k, kind === 'h' ? [x + f, y] : [x, y + f]);
    }
    return k;
  };
  const next = new Map(); // directed segments: from -> to (inside on the left)
  for (let y = -1; y < h; y++) {
    for (let x = -1; x < w; x++) {
      const tl = v(x, y) >= t, tr = v(x + 1, y) >= t, br = v(x + 1, y + 1) >= t, bl = v(x, y + 1) >= t;
      const idx = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const T = () => edgePoint('h', x, y), B = () => edgePoint('h', x, y + 1);
      const L = () => edgePoint('v', x, y), R = () => edgePoint('v', x + 1, y);
      const seg = (a, b) => next.set(a(), b());
      const center = (v(x, y) + v(x + 1, y) + v(x + 1, y + 1) + v(x, y + 1)) / 4 >= t;
      switch (idx) {
        case 1: seg(L, B); break;
        case 2: seg(B, R); break;
        case 3: seg(L, R); break;
        case 4: seg(R, T); break;
        case 5: if (center) { seg(L, T); seg(R, B); } else { seg(L, B); seg(R, T); } break;
        case 6: seg(B, T); break;
        case 7: seg(L, T); break;
        case 8: seg(T, L); break;
        case 9: seg(T, B); break;
        case 10: if (center) { seg(T, R); seg(B, L); } else { seg(T, L); seg(B, R); } break;
        case 11: seg(T, R); break;
        case 12: seg(R, L); break;
        case 13: seg(R, B); break;
        case 14: seg(B, L); break;
      }
    }
  }
  const loops = [];
  const seen = new Set();
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const loop = [];
    let k = start;
    while (k && !seen.has(k)) {
      seen.add(k);
      loop.push(pt.get(k));
      k = next.get(k);
    }
    if (loop.length > 8) loops.push(loop);
  }
  return loops;
}

// Douglas–Peucker on a closed loop
function simplify(pts, eps) {
  const d = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const L = Math.hypot(dx, dy) || 1;
    return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / L;
  };
  const rec = (s, e, out) => {
    let max = 0, idx = -1;
    for (let i = s + 1; i < e; i++) {
      const dd = d(pts[i], pts[s], pts[e]);
      if (dd > max) { max = dd; idx = i; }
    }
    if (max > eps) { rec(s, idx, out); rec(idx, e, out); } else out.push(pts[s]);
  };
  // split loop at farthest point from first to keep shape
  let far = 0, fd = 0;
  pts.forEach((p, i) => { const dd = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (dd > fd) { fd = dd; far = i; } });
  const out = [];
  rec(0, far, out);
  const tail = [];
  const pts2 = pts.slice(far).concat([pts[0]]);
  const rec2 = (s, e) => {
    let max = 0, idx = -1;
    for (let i = s + 1; i < e; i++) {
      const dd = d(pts2[i], pts2[s], pts2[e]);
      if (dd > max) { max = dd; idx = i; }
    }
    if (max > eps) { rec2(s, idx); rec2(idx, e); } else tail.push(pts2[s]);
  };
  rec2(0, pts2.length - 1);
  return out.concat(tail);
}

const fmt = (n) => String(Math.round(n * 10) / 10);
const toPath = (loop, ox, oy) =>
  'M' + loop.map(([x, y]) => `${fmt(x + ox)} ${fmt(y + oy)}`).join('L') + 'Z';

(async () => {
  // Upscale 2× for smoother interpolation before tracing.
  const SCALE = 2;
  const img = sharp(src);
  const meta = await img.metadata();
  const W = meta.width * SCALE, H = meta.height * SCALE;
  const { data } = await sharp(src).resize(W, H, { kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  // Wordmark region (source px): x > 250, y > 205
  const x0 = 250 * SCALE, y0 = 205 * SCALE;
  const w = W - x0, h = H - y0;
  const field = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) field[y * w + x] = data[((y + y0) * W + (x + x0)) * 4 + 3] / 255;

  const loops = trace(field, w, h).map((l) => simplify(l, 0.35));
  const red = [], ink = [];
  for (const l of loops) {
    const minX = Math.min(...l.map((p) => p[0])) / SCALE + 250;
    (minX > 1380 ? red : ink).push(toPath(l.map(([x, y]) => [x / SCALE, y / SCALE]), 250, 205));
  }
  console.log('loops', loops.length, 'ink', ink.length, 'red', red.length);

  // Coordinate space = source raster px. Mark centre (238,194), scale 310/861.
  const s = 310 / 861;
  const mark = markPaths(238, 194, s);
  const wordmark = `<path fill="${INK}" fill-rule="evenodd" d="${ink.join('')}"/><path fill="${RED}" fill-rule="evenodd" d="${red.join('')}"/>`;

  // Full logo bbox: mark x 238-648s .. ; wordmark right edge ~1831
  const mx0 = 238 - 648 * s, my0 = 194 - 534 * s, my1 = 194 + 861 * s, mx1 = 238 + 400 * s;
  const fullVB = `${fmt(mx0)} ${fmt(my0)} ${fmt(1832 - mx0)} ${fmt(my1 - my0)}`;
  fs.writeFileSync(
    path.join(outDir, 'logo.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fullVB}">${mark}${wordmark}</svg>\n`,
  );
  // Mark only, tight bbox
  fs.writeFileSync(
    path.join(outDir, 'logo-mark.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(mx0)} ${fmt(my0)} ${fmt(mx1 - mx0)} ${fmt(my1 - my0)}">${mark}</svg>\n`,
  );
  // Mark centred in a square (favicons)
  const side = my1 - my0, cxm = (mx0 + mx1) / 2;
  fs.writeFileSync(
    path.join(outDir, 'logo-mark-square.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(cxm - side / 2)} ${fmt(my0)} ${fmt(side)} ${fmt(side)}">${mark}</svg>\n`,
  );
})();
