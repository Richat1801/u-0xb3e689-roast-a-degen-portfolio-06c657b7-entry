// Roast a Degen Portfolio — v1: scored bank.
// The entry is one single-sentence roast of a degen's crypto portfolio.
// main.ts holds a bank of 10 ORIGINAL roast candidates, scores each against
// the judge's brief in the brief's own order — (1) is a one-sentence roast of
// a degen's crypto portfolio, (2) the joke lands on contact in a single pass,
// (3) specific to degen behaviour (leverage, altcoin bags, rug pulls, all
// conviction and no cash), (4) tight, one sentence, no wasted words, never
// explaining its own joke, (5) a fresh angle, not a worn crypto joke —
// weights 3/3/3/2/2, and writes only the winner to /output/entry.txt.
// Node 22, stdlib only, deterministic: no clock, no randomness, no network.
// Ties break to the shorter line, then the earlier.
import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const WEIGHTS = [3, 3, 3, 2, 2];

const BANK: Candidate[] = [
  // Winner: the screenshot net worth. A portfolio that peaked for eleven
  // minutes is the whole degen story in one image — paper wealth, brief
  // glory, and a screenshot as the only proof it ever existed.
  { text: "Your net worth is a screenshot of a portfolio that peaked for eleven minutes in November.", scores: [10, 10, 8, 10, 9] },
  // Runner-up: the museum of rugs. Every coin rugged, admission paid to all.
  // Tightness 7, not 8: the colon stacks a second clause onto the punchline,
  // and the brief ranks a roast that stacks clauses to reach its punchline
  // lower than one that lands in a single breath.
  { text: "Your portfolio is a museum of rugs: every coin in it rugged, and you paid admission to all of them.", scores: [10, 8, 9, 7, 9] },
  // The winner you sold to buy the losers.
  { text: "Your portfolio is 40 altcoins, 39 of them down 90%, and the one that's up is the one you sold to buy the other 39.", scores: [10, 8, 10, 7, 8] },
  // The roadmap is a tweet that says soon.
  { text: "You sold your ETH for a coin whose entire roadmap is a tweet that says soon, and soon was eight months ago.", scores: [10, 8, 10, 7, 8] },
  // The dog owns the house now.
  { text: "You leverage-longed a memecoin named after a dog, and now the dog owns your house.", scores: [10, 8, 9, 9, 6] },
  // The dip bought you.
  { text: "You bought the dip twelve times, and the dip bought you.", scores: [10, 8, 6, 10, 5] },
  // Red candles and the green leverage button.
  { text: "Your portfolio has more red candles than a vigil, and the only green is the leverage button you keep pressing.", scores: [10, 7, 8, 7, 7] },
  // Still checking the rugged chart every morning.
  { text: "Your biggest holding is a token whose dev rugged in March, and you still check its chart every morning like it's coming back.", scores: [10, 7, 9, 6, 7] },
  // Diversification, degen-style.
  { text: "You call it diversification; the blockchain calls it funding the same three wallets forty different ways.", scores: [9, 7, 8, 7, 8] },
  // 47 coins, none of them defensible.
  { text: "You hold 47 coins and not one of them has a team you can name, a whitepaper you read, or a price above where you bought it.", scores: [10, 7, 9, 6, 7] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = BANK[0];
for (const c of BANK.slice(1)) {
  const t = total(c);
  const b = total(best);
  if (t > b || (t === b && (c.text.length < best.text.length || (c.text.length === best.text.length && BANK.indexOf(c) < BANK.indexOf(best))))) {
    best = c;
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
