// Builds src/data/community-logos.json (the "Companies in our community" wall on /network) from
// src/data/community-logos.csv and the files in public/logos/. Run: node scripts/community-logos.mjs
//
// The CSV and logo files came from the logos.zip pack (27 Nov 2026). Rows whose status starts with
// "not found" are skipped. Every logo is shown white on the navy site where possible:
//   - an official white file from the pack is used as is;
//   - otherwise a white copy made from the colour file (flat one- or two-colour logos only: every fill
//     and stroke set to #FFFFFF, or every visible pixel set to white with its alpha kept) sits in
//     public/logos/white-generated/ and is marked generatedWhite: true;
//   - logos with gradients, photos, several colours or white shapes inside a colour stay in colour,
//     on a small white card ("card"), or as they are when the logo itself is light ("plain").
// No CSS filter is used for these: the site's global white filter covers /images/logos/ only.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CSV = path.join(ROOT, 'src/data/community-logos.csv');
const LOGOS = path.join(ROOT, 'public/logos');
const OUT = path.join(ROOT, 'src/data/community-logos.json');

/** The pack's white file for these is not this company's logo (checked by eye on 29 Nov 2026). */
const SKIP = new Set(['maneki-ai']); // its "white" file is 0G's logo
/** Symbol-only marks named in the brief; any mark about as tall as it is wide also gets its name. */
const SYMBOL = new Set(['coinbase', 'theoriq', 'bitazza', 'ghast-ai', 'gregoai', 'noya', 'listing-help', 'mckay-brothers', 'web3mkthack', 'quantixlabs-ventures']);
const GROUPS = ['startup', 'vc', 'company', 'institution', 'ecosystem'];

function parseCsv(text) {
  const rows = [];
  let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift();
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])));
}

/** Width/height of the visible part, and the share of light pixels in it. */
async function measure(file) {
  const img = sharp(file, { density: 200, limitInputPixels: false });
  const meta = await img.metadata();
  const { data, info } = await sharp(file, { density: 200, limitInputPixels: false })
    .resize({ width: 400, height: 400, fit: 'inside' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let op = 0, light = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  for (let p = 0, i = 0; p < data.length; p += 4, i++) {
    if (data[p + 3] < 128) continue;
    op++;
    const x = i % info.width, y = (i / info.width) | 0;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    if (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2] > 200) light++;
  }
  return {
    aspect: (x1 - x0 + 1) / Math.max(1, y1 - y0 + 1),
    lightShare: light / Math.max(1, op),
    raster: meta.format !== 'svg' ? { width: meta.width, height: meta.height } : null,
  };
}

const exists = (f) => f && fs.existsSync(path.join(LOGOS, f));
const rows = parseCsv(fs.readFileSync(CSV, 'utf8')).filter((r) => r['company-id'] && r.status && !r.status.startsWith('not found') && !SKIP.has(r['company-id']));
const out = [];
for (const r of rows) {
  const id = r['company-id'];
  const generated = ['svg', 'png'].map((e) => `white-generated/${id}-white.${e}`).find(exists);
  let file, display, generatedWhite = false;
  if (generated) { file = generated; display = 'white'; generatedWhite = true; }
  else if (exists(r['white logo file'])) { file = r['white logo file']; display = 'white'; }
  else if (exists(r['logo file'])) { file = r['logo file']; display = 'colour'; }
  else { console.warn(`no file for ${id}, skipped`); continue; }
  const m = await measure(path.join(LOGOS, file));
  if (display === 'colour') display = m.lightShare > 0.35 ? 'plain' : 'card';
  out.push({
    company: r.company,
    id,
    group: r.group,
    sector: r.sector,
    website: /^https:\/\//.test(r.website) ? r.website : '',
    file: `/logos/${file}`,
    display,
    generatedWhite,
    symbolOnly: SYMBOL.has(id) || m.aspect < 1.6,
    ...(m.raster ? { width: m.raster.width, height: m.raster.height } : {}),
  });
}
out.sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.company.localeCompare(b.company, 'en'));
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
const count = (k) => out.filter((o) => o.display === k).length;
console.log(`community-logos: ${out.length} logos (${count('white')} white, of which ${out.filter((o) => o.generatedWhite).length} generated; ${count('card')} on a card; ${count('plain')} in colour)`);
