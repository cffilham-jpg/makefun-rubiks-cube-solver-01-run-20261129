# Deep Two-Phase — Node-Budgeted Rubik Solver

Deep Two-Phase uses the kit's MIT-licensed two-phase library, but continues searching for shorter solutions after the first answer. A fixed search-node budget per cube makes the output deterministic by work rather than by the clock. The house baseline stops at its first solution of at most 22 moves; this driver searches deeper and falls back to that first-solution search only if its budget finds no answer.

Run with Node 22.18 or later and no installed dependencies:

```sh
MAKEFUN_INPUT_DIR=/path/to/practice/input MAKEFUN_OUTPUT_DIR=/tmp/deep-two-phase-output node main.ts
```

The defaults are `/input` and `/output`. Each input subdirectory contains `cube.txt`; the matching output subdirectory receives `solution.txt`. Input ids are processed in sorted order and tables are initialized once for the whole set.

`cube.mjs`, `twophase.mjs`, `LICENSE`, and `NOTICE` are copied unchanged from the kit's two-phase baseline.

The initial 32-million-node driver scored 666,433 on the kit's practice set, above the house baseline's 564,967, with all ten cubes passing. Its measured ten-cube run took 16.46 seconds locally. The kit's process grader reproduced the result byte for byte across its two executions.

The final budget is 32,000,000 nodes per cube to retain more headroom on slower single-CPU graders. After testing larger budgets, the safety revision's two practice runs took 16.08 and 16.35 seconds; `diff -r` confirmed byte-identical output. Move counts for i001 through i010 were 16, 20, 19, 21, 19, 20, 20, 19, 20, and 20. Timings are external measurements only: the driver never reads a clock and never adjusts its budget at runtime.

Final verification of the 32-million-node safety revision with the kit's `grade-local --driver process` scored 666,433, answered all ten instances, and passed all ten checks. The grader's own double execution reproduced the result byte for byte. Local tests used Node 24.22.1; the driver uses only standard APIs available in Node 22.18 and later.
