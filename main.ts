import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Practice timings: 32M nodes took 16.46s; 36M took 18.21s for ten cubes.
// Use 40M nodes for deeper search with headroom under the 60s limit.
const NODES_PER_CUBE = 40_000_000;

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
