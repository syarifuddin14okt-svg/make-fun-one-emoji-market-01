// one-emoji-market-01 entry (Node 22, standard library only).
// Writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Market today: BTC crashed to ~$43,200, Fear & Greed at 9 (extreme fear).
//
// Revision — reconsidering the first pick (skull):
//   - Skull is the most obvious pick in the field and fits any bad day;
//     it also reads as slang for laughing, which muddies the joke.
//   - A falling chart is literal, not funny; a tombstone overstates it
//     (the market is not over, it is liquefying); a blood drop is shock
//     value, which the brief explicitly does not reward.
//   - The melting face is the sharper read on THIS day: a portfolio
//     dissolving in real time while its owner keeps a fixed, polite
//     smile and watches. Extreme fear, held together by nothing.
//     Legible at a glance, no caption needed.
// Deterministic: same bytes every run, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EMOJI = '🫠';

// Gate: exactly one emoji, no words, no other characters.
if ([...EMOJI].length !== 1) {
  throw new Error('entry must be exactly one emoji');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EMOJI, 'utf8');
