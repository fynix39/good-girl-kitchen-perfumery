import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const recipe = `Good Girl, Inspired — 30 g kitchen batch
On a 0.1 g scale weigh tuberose 1.0 g, jasmine sambac 0.9 g, tonka bean 0.8 g, coffee 0.7 g, almond 0.6 g, vanilla 0.6 g, cacao 0.4 g (5.0 g aroma oils/absolutes), plus 25.0 g perfumer's alcohol as carrier only. Profile: bright tuberose-jasmine heart, coffee-cacao middle, sweet almond-tonka-vanilla base.
1) In a clean glass bottle add the base first (tonka, vanilla, almond), then floral heart (tuberose, jasmine), then coffee and cacao. Pour in alcohol, cap, swirl until clear.
2) Label with date. Macerate sealed in a cool, dark cupboard; shake gently daily for week one.
3) Cure 4 weeks before wearing: coffee softens, florals open, sweet base rounds out. Rest 2 days after moving to a spray bottle.
Safety: alcohol is flammable — no flames, keep from children. Patch-test one drop inside elbow, wait 24 hours. Keep off broken skin, away from eyes; stop if it itches or reddens.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Validate before writing: length gate, every public note named with its
// gram amount, and the beginner safety steps present. Failing loudly here
// beats handing the judge a recipe that silently lost a required piece.
function validateRecipe(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`recipe must be 1-1000 code points, got ${codePoints}`);
  }
  if (text.trim().length === 0) {
    throw new Error("recipe must not be whitespace only");
  }
  const required = [
    "tuberose 1.0 g",
    "jasmine sambac 0.9 g",
    "tonka bean 0.8 g",
    "coffee 0.7 g",
    "almond 0.6 g",
    "vanilla 0.6 g",
    "cacao 0.4 g",
    "25.0 g perfumer's alcohol as carrier only",
    "Cure 4 weeks",
    "Patch-test",
    "24 hours",
    "flammable",
  ];
  for (const phrase of required) {
    if (!text.includes(phrase)) {
      throw new Error(`recipe is missing required phrase: ${phrase}`);
    }
  }
}

validateRecipe(recipe);

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, recipe, "utf8");
chmodSync(outPath, 0o644);

const written = readFileSync(outPath, "utf8");
if (written !== recipe) {
  throw new Error("read-back mismatch: entry.txt does not match the recipe");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode must be 0644, got 0${mode.toString(8)}`);
}
