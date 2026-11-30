// Donut Duel: The 1 kg High-Protein Recipe — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Makes about 24 donuts. 1kg high-protein flour, 11g instant yeast, 120g sugar, 2 eggs, 500ml warm milk, 80g soft butter, 12g salt, 1 tsp vanilla. Mix flour, yeast and sugar; add eggs, milk and vanilla, knead 10 min; add butter and salt, knead 8 min until smooth and elastic. Rest 10 min, then proof 60 min at 28C until doubled. Roll 1.5cm thick, cut 8cm rings, proof 30 min until puffy. Fry 3-4 at a time at 175C, 60-90s per side until golden, drain on a rack. Toppings: vanilla glaze (150g icing sugar + 3 tbsp milk + vanilla); cinnamon sugar (100g sugar + 2 tsp cinnamon), toss while warm. Tips: 1) keep oil at 175C - cooler oil soaks in grease, hotter oil burns the outside raw inside; 2) rest the dough 10 min before rolling so strong flour relaxes and rings keep their shape; 3) don't over-proof or the rings collapse in the oil. Glaze while warm so it sets thin, not soggy.";

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Carrier design: the grader may hand us a fresh output dir that does not
// exist yet, so create it first (recursive) — writeFileSync would fail on
// ENOENT otherwise. The entry text itself is never altered here.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
