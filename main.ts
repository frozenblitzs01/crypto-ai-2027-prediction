// One Bold Line: Crypto and AI Predictions for 2027 — a single checkable
// prediction. The program writes the line to /output/entry.txt
// (Node 22, stdlib only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry =
  'By December 2027 an AI agent will hold its own crypto wallet, hire humans, pay them on-chain, and clear $1M in revenue — the first business run entirely by a model.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
