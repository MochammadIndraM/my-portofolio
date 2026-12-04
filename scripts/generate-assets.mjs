// Generates every static asset that the PRD says must be "made in code":
//   app/icon.svg          SVG favicon (pixel "IM" monogram)
//   app/favicon.ico       32px PNG inside an ICO container
//   app/apple-icon.png    180px apple-touch icon
//   public/CV-Mochammad-Indra-Maulidana.pdf   placeholder CV built from content/profile.ts
//
// Run: npm run assets   (no dependencies: PNG/ICO/PDF are encoded by hand)
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { LOGO_ROWS, LOGO_SIZE, LOGO_RADIUS, LOGO_CELL, logoSvg } from '../lib/brand/logo.ts';
import {
  profile,
  experience,
  skillGroups,
  certifications,
  formatPeriod,
} from '../content/profile.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (p) => path.join(root, p);

const INK = [0x1b, 0x20, 0x30];
const BG = [0xf2, 0xef, 0xea];

// ── Rasterizer (supersampled) ───────────────────────────────────────────────
function insideRoundRect(x, y, w, h, r) {
  if (x < 0 || y < 0 || x > w || y > h) return false;
  const cx = x < r ? r : x > w - r ? w - r : x;
  const cy = y < r ? r : y > h - r ? h - r : y;
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

function insideLetters(x, y, scale = 1, size = LOGO_SIZE) {
  const cols = LOGO_ROWS[0].length;
  const rows = LOGO_ROWS.length;
  const cell = LOGO_CELL * scale;
  const ox = (size - cols * cell) / 2;
  const oy = (size - rows * cell) / 2;
  const c = Math.floor((x - ox) / cell);
  const r = Math.floor((y - oy) / cell);
  if (c < 0 || r < 0 || c >= cols || r >= rows) return false;
  return LOGO_ROWS[r][c] === '#';
}

/** Renders the logo into RGBA. fullBleed = square without rounded corners (apple icon). */
function renderLogo(px, { fullBleed = false, letterScale = 1 } = {}) {
  const ss = 6;
  const data = Buffer.alloc(px * px * 4);
  const unit = LOGO_SIZE / px;
  for (let y = 0; y < px; y++) {
    for (let x = 0; x < px; x++) {
      let a = 0;
      let r = 0;
      let g = 0;
      let b = 0;
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const lx = (x + (sx + 0.5) / ss) * unit;
          const ly = (y + (sy + 0.5) / ss) * unit;
          const inBox = fullBleed || insideRoundRect(lx, ly, LOGO_SIZE, LOGO_SIZE, LOGO_RADIUS);
          if (!inBox) continue;
          const col = insideLetters(lx, ly, letterScale) ? BG : INK;
          a += 1;
          r += col[0];
          g += col[1];
          b += col[2];
        }
      }
      const i = (y * px + x) * 4;
      if (a > 0) {
        data[i] = Math.round(r / a);
        data[i + 1] = Math.round(g / a);
        data[i + 2] = Math.round(b / a);
      }
      data[i + 3] = Math.round((a / (ss * ss)) * 255);
    }
  }
  return data;
}

// ── PNG / ICO encoders ──────────────────────────────────────────────────────
const CRC_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function encodePng(rgba, w, h) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
function encodeIco(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = size;
  header[7] = size;
  header[8] = 0;
  header[9] = 0;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png]);
}

// ── PDF (text-only CV) ──────────────────────────────────────────────────────
const HELV = {
  ' ': 278,
  '!': 278,
  '"': 355,
  '#': 556,
  $: 556,
  '%': 889,
  '&': 667,
  "'": 191,
  '(': 333,
  ')': 333,
  '*': 389,
  '+': 584,
  ',': 278,
  '-': 333,
  '.': 278,
  '/': 278,
  ':': 278,
  ';': 278,
  '<': 584,
  '=': 584,
  '>': 584,
  '?': 556,
  '@': 1015,
  '[': 278,
  '\\': 278,
  ']': 278,
  '^': 469,
  _: 556,
  a: 556,
  b: 556,
  c: 500,
  d: 556,
  e: 556,
  f: 278,
  g: 556,
  h: 556,
  i: 222,
  j: 222,
  k: 500,
  l: 222,
  m: 833,
  n: 556,
  o: 556,
  p: 556,
  q: 556,
  r: 333,
  s: 500,
  t: 278,
  u: 556,
  v: 500,
  w: 722,
  x: 500,
  y: 500,
  z: 500,
  A: 667,
  B: 667,
  C: 722,
  D: 722,
  E: 667,
  F: 611,
  G: 778,
  H: 722,
  I: 278,
  J: 500,
  K: 667,
  L: 556,
  M: 833,
  N: 722,
  O: 778,
  P: 667,
  Q: 778,
  R: 722,
  S: 667,
  T: 611,
  U: 722,
  V: 667,
  W: 944,
  X: 667,
  Y: 667,
  Z: 611,
  '–': 556,
  '—': 1000,
  '·': 278,
  '•': 350,
  '’': 222,
  '“': 333,
  '”': 333,
};
const textWidth = (s, size, bold = false) =>
  ([...s].reduce((w, ch) => w + (HELV[ch] ?? (/[0-9]/.test(ch) ? 556 : 556)), 0) *
    size *
    (bold ? 1.06 : 1)) /
  1000;

const WIN = { '–': 0x96, '—': 0x97, '·': 0xb7, '•': 0x95, '’': 0x92, '“': 0x93, '”': 0x94 };
function pdfString(s) {
  let outStr = '(';
  for (const ch of s) {
    if (ch === '(' || ch === ')' || ch === '\\') outStr += '\\' + ch;
    else if (WIN[ch]) outStr += '\\' + WIN[ch].toString(8).padStart(3, '0');
    else if (ch.charCodeAt(0) < 128) outStr += ch;
    else outStr += '?';
  }
  return outStr + ')';
}
function wrap(text, size, maxWidth, bold = false) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (textWidth(next, size, bold) > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function buildCvPdf() {
  const W = 595.28;
  const H = 841.89;
  const M = 50;
  const maxW = W - M * 2;
  const ops = [];
  let y = H - M;
  const color = (rgb) => ops.push(`${rgb.map((v) => (v / 255).toFixed(3)).join(' ')} rg`);
  const text = (s, size, { bold = false, x = M, rgb = INK } = {}) => {
    color(rgb);
    ops.push(
      `BT /${bold ? 'F2' : 'F1'} ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td ${pdfString(s)} Tj ET`,
    );
  };
  const SUB = [0x5b, 0x5a, 0x62];
  const line = (size, gap = 1.45) => (y -= size * gap);
  const rule = () => {
    ops.push(`0.85 0.84 0.82 RG 0.6 w ${M} ${y.toFixed(2)} m ${W - M} ${y.toFixed(2)} l S`);
  };
  const heading = (s) => {
    y -= 14;
    text(s.toUpperCase(), 9.5, { bold: true, rgb: [0x4f, 0x7c, 0xff] });
    y -= 6;
    rule();
    y -= 13;
  };
  const para = (s, size = 9.5, opts = {}) => {
    for (const l of wrap(s, size, maxW - (opts.indent ?? 0), opts.bold)) {
      text(l, size, { ...opts, x: M + (opts.indent ?? 0) });
      line(size, opts.gap ?? 1.42);
    }
  };
  const bullet = (s, size = 9.5) => {
    const lines = wrap(s, size, maxW - 12);
    lines.forEach((l, i) => {
      if (i === 0) text('•', size, { x: M + 2 });
      text(l, size, { x: M + 12 });
      line(size, 1.38);
    });
  };

  text(profile.fullName.toUpperCase(), 20, { bold: true });
  line(20, 1.25);
  text(`${profile.role} · ${profile.region}`, 10.5, { rgb: SUB });
  line(10.5, 1.5);
  text(
    `${profile.email} · wa.me/6285955167029 · linkedin.com/in/mochammad-indra-maulidana-a7b704276`,
    8.8,
    { rgb: SUB },
  );
  line(8.8, 1.2);

  heading('Summary');
  para(profile.summary);

  heading('Experience');
  experience.forEach((e, i) => {
    if (i > 0) y -= 6;
    text(e.role, 10.5, { bold: true });
    const period = formatPeriod(e);
    text(period, 9, { x: W - M - textWidth(period, 9), rgb: SUB });
    line(10.5, 1.35);
    text(`${e.company} · ${e.location}`, 9.5, { rgb: SUB });
    line(9.5, 1.5);
    e.bullets.forEach((b) => bullet(b));
  });

  heading('Education');
  text(profile.education.school, 10.5, { bold: true });
  text(profile.education.period, 9, {
    x: W - M - textWidth(profile.education.period, 9),
    rgb: SUB,
  });
  line(10.5, 1.35);
  text(
    `${profile.education.program} · GPA ${profile.education.gpa.toFixed(2)}/${profile.education.gpaMax.toFixed(2)}`,
    9.5,
    { rgb: SUB },
  );
  line(9.5, 1.5);
  para(`Thesis: “${profile.thesis}”`);

  heading('Skills');
  skillGroups.forEach((g) => para(`${g.title}: ${g.items.join(', ')}`));

  heading('Certifications (BNSP)');
  certifications.forEach((c) => bullet(`${c.title} — ${c.date}`));

  heading('Soft skills and languages');
  para(`Soft skills: ${profile.softSkills.join(', ')}`);
  para(
    `Languages: ${profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(', ')}`,
  );

  const stream = ops.join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`,
    `<< /Title ${pdfString(`CV — ${profile.fullName}`)} /Author ${pdfString(profile.fullName)} /Subject ${pdfString('Curriculum vitae')} /Creator ${pdfString('scripts/generate-assets.mjs')} >>`,
  ];
  let pdf = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';
  const offsets = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, 'latin1');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => (pdf += `${String(o).padStart(10, '0')} 00000 n \n`));
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  if (y < M) console.warn(`  ! CV text overflows the page by ${(M - y).toFixed(0)}pt`);
  return Buffer.from(pdf, 'latin1');
}

// ── Write files ─────────────────────────────────────────────────────────────
mkdirSync(out('public'), { recursive: true });

writeFileSync(out('app/icon.svg'), logoSvg() + '\n');
console.log('✓ app/icon.svg');

const png32 = encodePng(renderLogo(32), 32, 32);
writeFileSync(out('app/favicon.ico'), encodeIco(png32, 32));
console.log('✓ app/favicon.ico (32px PNG)');

writeFileSync(
  out('app/apple-icon.png'),
  encodePng(renderLogo(180, { fullBleed: true, letterScale: 0.78 }), 180, 180),
);
console.log('✓ app/apple-icon.png (180px)');

writeFileSync(out(`public/${profile.cvFileName}`), buildCvPdf());
console.log(`✓ public/${profile.cvFileName} (placeholder — replace with the official CV)`);
