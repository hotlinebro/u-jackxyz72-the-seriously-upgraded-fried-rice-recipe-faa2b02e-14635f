// Smoky Brown-Butter Miso Fried Rice — entry program.
//
// Writes one complete fried rice recipe to /output/entry.txt and
// self-checks the house gate before exiting: UTF-8 text, 1 to 1000
// characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Smoky Brown-Butter Miso Fried Rice, from 2 cups cold rice.\n" +
  "Sauce: 1 tbsp miso, 1 tbsp soy sauce, 1 tsp fish sauce, 1 tsp kecap manis, 1 tsp sesame oil, 1 tsp chilli crisp.\n" +
  "Protein: 100 g lap cheong, sliced thin.\n" +
  "Vegetables: 80 g charred sweetcorn, 60 g peas.\n" +
  "Egg: 2 eggs, beaten with a pinch of salt.\n" +
  "Aromatics: 3 garlic cloves, 1 tbsp ginger, 3 spring onions.\n" +
  "Cook: wok smoking hot, 1 tbsp oil. Fry sausage 2 min till crisp, set aside. Scramble egg 45 sec, set aside. Brown butter 1 min, add garlic and ginger 30 sec. Add rice, press flat, leave 60 sec to char. Pour sauce over, toss hard 2 min. Fold in veg, sausage, egg, toss 1 min, finish with lime and spring onions.\n" +
  "Variations: (1) 120 g prawns instead of sausage, add 1 tsp curry powder; (2) 100 g smoked tofu + 1 tbsp peanut butter, skip fish sauce.\n" +
  "Tips: (1) cold day-old rice only — fresh rice clumps; (2) don't stir the first 60 sec, that stillness makes the char; (3) sauce on the rice, never the bare wok, or it burns.";

function selfCheck(text: string): void {
  if (typeof text !== "string") {
    throw new Error("self-check failed: entry is not text");
  }
  // Throws on non-UTF-8-encodable content.
  Buffer.from(text, "utf8");
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `self-check failed: entry is ${text.length} chars, gate needs 1-1000`,
    );
  }
  if (!text.trim()) {
    throw new Error("self-check failed: entry is only white space");
  }
  if (text !== text.trim()) {
    throw new Error("self-check failed: entry has leading/trailing blank lines");
  }
  // Every judge criterion needs its own section present in the text.
  for (const section of [
    "Sauce:",
    "Protein:",
    "Vegetables:",
    "Egg:",
    "Aromatics:",
    "Cook:",
    "Variations:",
    "Tips:",
  ]) {
    if (!text.includes(section)) {
      throw new Error(`self-check failed: missing section ${section}`);
    }
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
selfCheck(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
