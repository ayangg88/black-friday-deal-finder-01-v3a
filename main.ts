// Verdict Ledger — hand-in program for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// What this program does, in plain terms: the entry itself is the static site in
// app/ (index.html + style.css + data.js + main.js, no build step, nothing loaded
// over the network). This file's job is to assemble the hand-in bundle: it copies
// app/ and screenshots/ into the output directory the grader reads, then writes
// dossier.json there — the summary the judge reads — using the vendored make.fun
// helper in vendor/makefun-frontend.ts, which must stay exactly as the kit shipped it.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader, MAKEFUN_OUTPUT_DIR is unset and the bundle goes to /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The folder this file lives in — app/ and screenshots/ sit beside it.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// The grader reads /output; a local run can point elsewhere with MAKEFUN_OUTPUT_DIR.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

// The site itself, copied whole.
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

// The screenshots, if they exist yet.
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The dossier: the scorer's caps for this competition — at most 4 screenshots,
// each at most 256 KiB; app/ at most 993 files and 16 MiB; text capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('wrote ' + join(outputDir, 'dossier.json'));
