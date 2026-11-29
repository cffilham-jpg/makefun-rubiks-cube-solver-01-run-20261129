import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// The initial 32M-node practice run took 16.46s for all ten cubes.
// Spend 12.5% more work while retaining ample headroom under the 60s limit.
const NODES_PER_CUBE = 36_000_000;

initTables();
for (const id of readdirSync(inputDir).sort()) {
  const facelets = readFileSync(join(inputDir, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (cube === null) throw new Error(id + '/cube.txt does not describe a cube');

  let { moves } = solve(cube, {
    maxLength: 22,
    nodes: NODES_PER_CUBE,
    first: false,
  });
  if (moves === null) moves = solve(cube, { maxLength: 22, first: true }).moves;
  if (moves === null) throw new Error('No solution found for ' + id);

  mkdirSync(join(outputDir, id), { recursive: true });
  writeFileSync(join(outputDir, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
