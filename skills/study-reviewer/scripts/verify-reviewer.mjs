#!/usr/bin/env node
/**
 * Zero-dependency structural, accessibility, offline, and mobile-first validator
 * for generated single-file HTML study reviewers.
 *
 * Usage:
 *   node verify-reviewer.mjs <path/to/reviewer.html> [--allow-external] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const positional = args.filter((a) => !a.startsWith('--'));

if (positional.length === 0 || flags.has('--help') || flags.has('-h')) {
  console.error('Usage: node verify-reviewer.mjs <file.html> [--allow-external] [--json]');
  process.exit(2);
}

const filePath = path.resolve(positional[0]);
const allowExternal = flags.has('--allow-external');
const jsonOutput = flags.has('--json');

if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(2);
}

const rawHtml = fs.readFileSync(filePath, 'utf8');
const errors = [];
const warnings = [];
const info = [];

// Strip HTML comments, <script> bodies, and <style> bodies for DOM-tag inspection
const htmlWithoutComments = rawHtml.replace(/<!--[\s\S]*?-->/g, '');
const htmlMarkupOnly = htmlWithoutComments
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => {
    const open = m.match(/^<script\b[^>]*>/i)?.[0] || '<script>';
    return `${open}</script>`;
  })
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '<style></style>');

// 1. Viewport meta check (mobile-first)
const viewportMatch = htmlMarkupOnly.match(/<meta\b[^>]*name\s*=\s*["']viewport["'][^>]*>/i);
if (!viewportMatch) {
  errors.push('Missing <meta name="viewport" ...> tag required for mobile rendering.');
} else {
  const tag = viewportMatch[0];
  if (!/width\s*=\s*device-width/i.test(tag)) {
    errors.push('Viewport meta tag is missing "width=device-width".');
  }
  if (!/viewport-fit\s*=\s*cover/i.test(tag)) {
    warnings.push('Viewport meta tag is missing "viewport-fit=cover" (recommended for notched phones).');
  }
}

// 2. Duplicate IDs
const idCounts = new Map();
const idRegex = /<[a-zA-Z][^>]*?\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/g;
let match;
while ((match = idRegex.exec(htmlMarkupOnly)) !== null) {
  const id = match[1] ?? match[2];
  idCounts.set(id, (idCounts.get(id) || 0) + 1);
}
for (const [id, count] of idCounts.entries()) {
  if (count > 1) {
    errors.push(`Duplicate element id="${id}" found ${count} times.`);
  }
}
info.push(`Unique DOM IDs checked: ${idCounts.size}`);

// 3. ARIA tabs & aria-controls integrity
const tabTagRegex = /<[a-zA-Z][^>]*\brole\s*=\s*["']tab["'][^>]*>/gi;
let tabCount = 0;
while ((match = tabTagRegex.exec(htmlMarkupOnly)) !== null) {
  tabCount += 1;
  const tag = match[0];
  const idAttr = tag.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1] || `(tab #${tabCount})`;

  const ariaSelected = tag.match(/\baria-selected\s*=\s*["']([^"']+)["']/i)?.[1];
  if (ariaSelected !== 'true' && ariaSelected !== 'false') {
    errors.push(`Tab "${idAttr}" is missing valid aria-selected="true|false".`);
  }

  const ariaControls = tag.match(/\baria-controls\s*=\s*["']([^"']+)["']/i)?.[1];
  if (!ariaControls) {
    warnings.push(`Tab "${idAttr}" has no aria-controls attribute.`);
  } else if (!idCounts.has(ariaControls)) {
    errors.push(`Tab "${idAttr}" points aria-controls="${ariaControls}" to a non-existent element ID.`);
  }
}
info.push(`ARIA tabs checked: ${tabCount}`);

// 4. Inline <script> syntax validation via vm.Script (no execution)
const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let scriptIndex = 0;
while ((match = scriptRegex.exec(htmlWithoutComments)) !== null) {
  const attrs = match[1] || '';
  const body = match[2] || '';
  if (/\bsrc\s*=/i.test(attrs)) continue;
  const typeAttr = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
  if (typeAttr && !['text/javascript', 'application/javascript', 'module'].includes(typeAttr)) {
    continue; // e.g., application/json
  }
  if (!body.trim()) continue;
  scriptIndex += 1;
  try {
    new vm.Script(body, { filename: `${path.basename(filePath)}#script-${scriptIndex}` });
  } catch (err) {
    errors.push(`Inline <script> #${scriptIndex} syntax error: ${err.message}`);
  }
}
info.push(`Inline scripts syntax-checked: ${scriptIndex}`);

// 5. Offline-first dependency check
const externalRefs = [];
const extTagPatterns = [
  { label: '<script src>', re: /<script\b[^>]*\bsrc\s*=\s*["'](https?:\/\/[^"']+)["']/gi },
  { label: '<link href>', re: /<link\b[^>]*\bhref\s*=\s*["'](https?:\/\/[^"']+)["']/gi },
  { label: '<img src>', re: /<img\b[^>]*\bsrc\s*=\s*["'](https?:\/\/[^"']+)["']/gi }
];
for (const { label, re } of extTagPatterns) {
  while ((match = re.exec(htmlWithoutComments)) !== null) {
    externalRefs.push(`${label} -> ${match[1]}`);
  }
}

const styleRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
let combinedCss = '';
while ((match = styleRegex.exec(htmlWithoutComments)) !== null) {
  combinedCss += '\n' + match[1];
}
const cssExtRegex = /(?:@import\s+(?:url\()?["']?(https?:\/\/[^"')]+)|url\(\s*["']?(https?:\/\/[^"')]+))/gi;
while ((match = cssExtRegex.exec(combinedCss)) !== null) {
  externalRefs.push(`CSS external URL -> ${match[1] || match[2]}`);
}

if (externalRefs.length > 0) {
  const bucket = allowExternal ? warnings : errors;
  for (const ref of externalRefs) {
    bucket.push(`External runtime dependency detected (${allowExternal ? 'allowed via flag' : 'breaks offline-first'}): ${ref}`);
  }
}

// 6. Provenance labeling check
const validProvenance = new Set(['transcribed', 'synthesized', 'reconstructed']);
const provAttrRegex = /\bdata-provenance\s*=\s*["']([^"']+)["']/gi;
let provCount = 0;
while ((match = provAttrRegex.exec(htmlMarkupOnly)) !== null) {
  const val = match[1].toLowerCase().trim();
  if (!validProvenance.has(val)) {
    errors.push(`Invalid data-provenance="${match[1]}". Expected transcribed, synthesized, or reconstructed.`);
  } else {
    provCount += 1;
  }
}

const practiceItemRegex = /<[a-zA-Z][^>]*(?:\bclass\s*=\s*["'][^"']*\bpractice-item\b[^"']*["']|\bdata-item-id\s*=)[^>]*>/gi;
let practiceCount = 0;
while ((match = practiceItemRegex.exec(htmlMarkupOnly)) !== null) {
  practiceCount += 1;
  if (!/\bdata-provenance\s*=\s*["'](transcribed|synthesized|reconstructed)["']/i.test(match[0])) {
    const idAttr = match[0].match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1] || `#${practiceCount}`;
    errors.push(`Practice item "${idAttr}" is missing a valid data-provenance attribute.`);
  }
}

if (provCount === 0 && !/\b(Transcribed|Synthesized|Reconstructed)\b/.test(htmlMarkupOnly)) {
  warnings.push('No provenance labels (data-provenance or Transcribed/Synthesized/Reconstructed) detected.');
}
info.push(`Provenance-tagged elements: ${provCount} (practice items: ${practiceCount})`);

// 7. Responsive tables, safe-area padding & print stylesheet
const hasTable = /<table\b/i.test(htmlMarkupOnly);
if (hasTable && !/overflow-x\s*:\s*auto/i.test(combinedCss)) {
  warnings.push('HTML contains <table> elements but CSS has no "overflow-x: auto" horizontal scroll wrapper rule.');
}
if (!/@media\s+print\b/i.test(combinedCss)) {
  warnings.push('No @media print stylesheet found (recommended for clean PDF/print output).');
}
if (!/safe-area-inset-bottom/i.test(combinedCss)) {
  warnings.push('No env(safe-area-inset-bottom) rule found (recommended for mobile bottom navigation bars).');
}

const result = {
  file: filePath,
  ok: errors.length === 0,
  errors,
  warnings,
  info
};

if (jsonOutput) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`\nReviewer Validation: ${path.basename(filePath)}`);
  console.log('='.repeat(50));
  for (const line of info) console.log(`  [info] ${line}`);
  for (const w of warnings) console.log(`  [WARN] ${w}`);
  for (const e of errors) console.log(`  [FAIL] ${e}`);
  console.log('='.repeat(50));
  console.log(result.ok ? 'PASS: All structural checks succeeded.' : `FAIL: ${errors.length} error(s) found.`);
}

process.exit(result.ok ? 0 : 1);
