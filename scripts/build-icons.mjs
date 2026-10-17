#!/usr/bin/env node
/**
 * Generate the installable-app icons.
 *
 * The repository has no image tooling and no network, and the manifest needs real PNG files
 * (SVG-only icons are not accepted everywhere). Rather than committing an unexplained binary,
 * this script draws the same shield mark the header uses and encodes the pixels itself, so the
 * icons can be regenerated and reviewed like any other source.
 *
 *   node scripts/build-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'icons');

const CREAM = [253, 251, 247, 255];
const BLACK = [0, 0, 0, 255];
const YELLOW = [255, 220, 88, 255];
const CLEAR = [0, 0, 0, 0];

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([length, body, crc]);
}

function encodePng(width, height, rgba) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8; // bit depth
  header[9] = 6; // colour type: RGBA
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ------------------------------------------------------------------ drawing */

const insideRoundRect = (x, y, cx, cy, half, radius) => {
  const dx = Math.abs(x - cx);
  const dy = Math.abs(y - cy);
  if (dx > half || dy > half) return false;
  const qx = Math.max(dx - (half - radius), 0);
  const qy = Math.max(dy - (half - radius), 0);
  return qx * qx + qy * qy <= radius * radius;
};

const SHIELD = [
  [0.5, 0.13],
  [0.74, 0.21],
  [0.74, 0.5],
  [0.5, 0.87],
  [0.26, 0.5],
  [0.26, 0.21],
];

const insidePolygon = (x, y, points) => {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

const distanceToSegment = (px, py, ax, ay, bx, by) => {
  const dx = bx - ax;
  const dy = by - ay;
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
};

/** One pixel of the artwork in 0..1 coordinates; returns an RGBA tuple. */
function sample(x, y, { maskable }) {
  const inset = maskable ? 0.12 : 0.04;
  const shieldScale = maskable ? 0.68 : 0.82;

  const bounds = 0.5 - inset;
  const background = maskable
    ? true
    : insideRoundRect(x, y, 0.5, 0.5, bounds, 0.2);
  if (!background) return CLEAR;

  const onBorder = !maskable && !insideRoundRect(x, y, 0.5, 0.5, bounds - 0.045, 0.165);
  if (onBorder) return BLACK;

  const sx = (x - 0.5) / shieldScale + 0.5;
  const sy = (y - 0.5) / shieldScale + 0.5;
  const shield = SHIELD.map(([px, py]) => [(px - 0.5) * 1 + 0.5, (py - 0.5) * 1 + 0.5]);
  if (insidePolygon(sx, sy, shield)) {
    const check = Math.min(
      distanceToSegment(sx, sy, 0.39, 0.5, 0.47, 0.59),
      distanceToSegment(sx, sy, 0.47, 0.59, 0.63, 0.41)
    );
    if (check <= 0.035) return YELLOW;
    return BLACK;
  }

  return CREAM;
}

/** Render at 4× and box-filter down, which is cheaper and cleaner than per-pixel coverage. */
function render(size, options) {
  const scale = 4;
  const big = size * scale;
  const pixels = Buffer.alloc(size * size * 4);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < scale; sy += 1) {
        for (let sx = 0; sx < scale; sx += 1) {
          const [pr, pg, pb, pa] = sample((x + (sx + 0.5) / scale) / size, (y + (sy + 0.5) / scale) / size, options);
          r += pr * pa;
          g += pg * pa;
          b += pb * pa;
          a += pa;
        }
      }
      const index = (y * size + x) * 4;
      if (a === 0) continue;
      pixels[index] = Math.round(r / a);
      pixels[index + 1] = Math.round(g / a);
      pixels[index + 2] = Math.round(b / a);
      pixels[index + 3] = Math.round(a / (scale * scale));
    }
  }

  void big;
  return encodePng(size, size, pixels);
}

fs.mkdirSync(OUT, { recursive: true });
const icons = [
  ['icon-192.png', 192, { maskable: false }],
  ['icon-512.png', 512, { maskable: false }],
  ['maskable-512.png', 512, { maskable: true }],
];

for (const [name, size, options] of icons) {
  const png = render(size, options);
  fs.writeFileSync(path.join(OUT, name), png);
  console.log(`${name}: ${size}×${size}, ${(png.length / 1024).toFixed(1)} KB`);
}
