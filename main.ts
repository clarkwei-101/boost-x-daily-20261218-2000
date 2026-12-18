import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/* the answer's fields:
   out    = the output directory, process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
   answer = "entry.txt", the output's plain name
   */
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), '', 'utf8');
