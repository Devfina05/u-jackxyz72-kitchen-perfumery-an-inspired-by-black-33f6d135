// Kitchen Perfumery: an original inspired-by Black Opium recipe for one
// 30 g bottle, written to /output/entry.txt (Node 22, standard library).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// Craft notes: the public note pyramid is followed in order -- pear and
// pink pepper on top; black coffee, jasmine and orange blossom in the
// heart; vanilla, patchouli and cedar in the base. Coffee and vanilla
// carry the blend at 1.0 g each, the white flowers soften them, and the
// top stays a bright sparkle rather than a fruit salad. Fragrance oils
// total 4.5 g in 25.5 g perfumer's alcohol: a 15% eau de parfum strength
// a beginner can weigh on a 0.1 g kitchen scale, summing to exactly
// 30.0 g. Method is kitchen-table simple -- base first, then heart, then
// top, alcohol last -- with a fortnight of dark maceration and a clear
// patch-test close. An original interpretation of the public notes,
// explicitly not the proprietary formula, kept inside the 1-to-1000
// character gate and validated below before anything is written.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const BOTTLE_G = 30.0;

type Ingredient = { note: string; grams: number };

const TOP: Ingredient[] = [
  { note: 'pear accord', grams: 0.4 },
  { note: 'pink pepper oil', grams: 0.2 },
];
const HEART: Ingredient[] = [
  { note: 'black coffee absolute', grams: 1.0 },
  { note: 'jasmine absolute', grams: 0.6 },
  { note: 'orange blossom absolute', grams: 0.5 },
];
const BASE: Ingredient[] = [
  { note: 'vanilla absolute', grams: 1.0 },
  { note: 'patchouli oil', grams: 0.4 },
  { note: 'cedarwood oil', grams: 0.4 },
];
const CARRIER: Ingredient = { note: "perfumer's alcohol", grams: 25.5 };

const sum = (items: Ingredient[]): number =>
  items.reduce((total, item) => total + item.grams, 0);
const line = (label: string, items: Ingredient[]): string =>
  `${label}: ${items.map((i) => `${i.note} ${i.grams.toFixed(1)}g`).join(', ')}.`;

const fragranceG = sum(TOP) + sum(HEART) + sum(BASE);
const totalG = fragranceG + CARRIER.grams;

const ENTRY = [
  'Black Opium-inspired kitchen perfume, one 30g bottle (original blend from the public notes, not the formula).',
  line('Top', TOP),
  line('Heart', HEART),
  line('Base', BASE),
  `Carrier: ${CARRIER.note} ${CARRIER.grams.toFixed(1)}g. Fragrance ${fragranceG.toFixed(1)}g + carrier ${CARRIER.grams.toFixed(1)}g = ${totalG.toFixed(1)}g (15% strength).`,
  'Weigh into a clean glass bottle on a 0.1g scale: base first, then heart, then top; swirl 1 minute, add the alcohol, cap and shake gently 30 seconds.',
  'Macerate 14 days dark and cool, shaking once daily the first week; rest 2 more days, then pour into a dark spray bottle (coffee-filter first if cloudy).',
  'Patch test before wearing: one drop inside the elbow, wait 24 hours, skip it if skin reddens or itches. Check each supplier\'s skin-safe limit, keep away from eyes, flame and children.',
].join('\n');

const required = [
  'pear', 'pink pepper', 'coffee', 'jasmine', 'orange blossom',
  'vanilla', 'patchouli', 'cedar',
];
for (const note of required) {
  if (!ENTRY.toLowerCase().includes(note)) {
    throw new Error(`missing public note: ${note}`);
  }
}
if (Math.abs(totalG - BOTTLE_G) > 1e-9) {
  throw new Error(`amounts sum to ${totalG}g, not ${BOTTLE_G}g`);
}
if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} characters, outside 1-1000`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
console.log(`wrote ${ENTRY.length} characters, ${totalG.toFixed(1)}g total`);
