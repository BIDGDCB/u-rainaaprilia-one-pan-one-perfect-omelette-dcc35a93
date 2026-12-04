// One Pan, One Perfect Omelette.
// A complete 3-egg omelette recipe: exact amounts, step by step with
// times and heat, two variations and three tips for fluffy and golden,
// never rubbery.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `The Golden 3-Egg Omelette
Fluffy, golden, never rubbery. Serves 1. Total: 8 minutes.

Ingredients
- 3 eggs
- 1 tbsp butter
- 2 tbsp milk or cream
- 30 g grated cheddar
- Salt and pepper

Steps
1. Crack the eggs into a bowl with the milk, a pinch of salt and pepper. Whisk 20 seconds until just combined.
2. Melt the butter in a 20 cm non-stick pan over medium heat until foaming, about 1 minute.
3. Pour in the eggs. Stir with a spatula for 30 seconds, then stop and let the base set, 1 minute.
4. Sprinkle the cheese over one half. Tilt the pan and fold the omelette in thirds. Cook 30 seconds more.
5. Slide onto a warm plate and rest 30 seconds before eating.

Variations
- Mushroom & herb: fry 4 sliced mushrooms 2 minutes first, add thyme.
- Smoked salmon: fold in 30 g salmon and dill after the cheese.

Tips
- Medium heat only: high heat makes rubber.
- Pull the pan off the heat just before the eggs look done; they finish on the plate.
- Warm the plate first so it stays golden, not sweaty.`;

if ([...ENTRY].length > 1000) throw new Error('entry over 1000 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');
if (ENTRY !== ENTRY.trim()) throw new Error('entry must not have leading or trailing whitespace');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
// Read back and verify: the file must hold exactly what we wrote.
if (readFileSync(join(OUT, 'entry.txt'), 'utf8') !== ENTRY) throw new Error('entry.txt mismatch after write');
console.log(ENTRY);
