// Midnight Miso-Butter Noodles
// One Pack, One Seriously Upgraded Bowl — make.fun bounty entry.
// Program: writes a single complete upgraded instant-noodle recipe
// for one pack of instant noodles to /output/entry.txt.
// No dependencies; runs on Node 22+ (also Node 24).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Make sure the output directory exists before writing.
function ensureOutputDir(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
}

// The recipe, one line per array entry. ASCII only, so the character
// count equals the byte count. Every amount is exact; every step has
// a time and a heat level; two variations and three tips close it.
const LINES: string[] = [
  "Midnight Miso-Butter Noodles: one pack instant noodles.",
  "BROTH: 1 tbsp white miso, 1 tbsp butter, 1 tsp rice vinegar, 1 tsp chilli crisp, half the sachet.",
  "PROTEIN: 80 g thin-sliced pork belly.",
  "VEG: 1 cup baby spinach, 2 spring onions, sliced.",
  "EGG: 1 egg, soft-boiled 6.5 min, halved.",
  "TOPPINGS: 1 tsp toasted sesame, 1 tsp fried garlic, 1 lime wedge.",
  "1. Boil 500 ml water on high; cook noodles 2 min, drain, save 150 ml water.",
  "2. Same pot on medium: melt butter, fry pork 2 min until browned.",
  "3. Add saved water, miso, half the sachet; simmer 1 min on low.",
  "4. Stir in noodles and spinach 30 sec until just wilted.",
  "5. Serve in a warm bowl; top with egg, onions, sesame, garlic, lime, chilli crisp.",
  "VARIATIONS: Mushroom: swap pork for 100 g mushrooms, add 1 tsp soy sauce. Peanut: swap miso for 1 tbsp peanut butter and lime.",
  "TIPS: 1. Cook noodles 30 sec short so they finish in the broth. 2. Vinegar goes in off the heat to stay bright. 3. Warm the bowl so the broth stays hot.",
];

// Join the lines with single newlines and write the finished recipe.
// The program prints only the character count, never the recipe text.
function main(): void {
  const text = LINES.join("\n");
  ensureOutputDir(OUTPUT_PATH);
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`Wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
