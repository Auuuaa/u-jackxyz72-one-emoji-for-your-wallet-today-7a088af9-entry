// One Emoji for Your Wallet Today
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry: exactly one emoji, written to /output/entry.txt.
// No words, no letters, no numbers, no punctuation, no second emoji.
//
// The pick: U+1FAAB LOW BATTERY.
//   My wallet today is a phone on 1%: drained, flickering, one
//   notification away from dying completely. Every trader knows
//   the feeling of watching the bar turn red and praying it
//   lasts until payday. It is not the generic "money flying
//   away" pick everyone else submits; it is the specific,
//   painfully accurate state of a wallet running on fumes.

import { mkdirSync, writeFileSync } from "node:fs";

const WALLET_EMOJI = "\u{1FAAB}";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Guard: the gate wants exactly one emoji and nothing else.
  // A single code point outside the ASCII range, no whitespace.
  const points = [...WALLET_EMOJI];
  if (points.length !== 1 || WALLET_EMOJI.trim() !== WALLET_EMOJI) {
    throw new Error("entry must be exactly one emoji");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, WALLET_EMOJI, "utf8");
  console.log(`wrote ${WALLET_EMOJI} to ${OUTPUT_PATH}`);
}

main();
