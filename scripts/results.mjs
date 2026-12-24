import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inducedSaving, totalDragRatio, rangeMultiple } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.flocks.map(n => ({ n, sav: inducedSaving(n), drag: totalDragRatio(n), rng: rangeMultiple(n) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['birds,induced_saving,drag_ratio,range_multiple', ...rows.map(r => `${r.n},${r.sav.toFixed(4)},${r.drag.toFixed(4)},${r.rng.toFixed(3)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Why Geese Fly in a V-Formation', '',
  `An idealized **25-bird V-formation** cuts drag to **${(totalDragRatio(25) * 100).toFixed(0)}%** of solo effort, delivering **${rangeMultiple(25).toFixed(2)}×** theoretical flight range.`, '',
  '## What This Calculation Cannot Say',
  '- Real turbulent flocks see smaller savings (~11–14% heart-rate reduction) than optimal theoretical models.', ''
].join('\n'));
console.log('Wrote v-formation results');
