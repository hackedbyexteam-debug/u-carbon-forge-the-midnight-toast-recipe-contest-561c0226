import { mkdirSync, writeFileSync } from "node:fs";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const ENTRY = `Hot Honey Butter Toast

Toast one thick slice of soft white bread until golden at the edges and crisp enough to snap. While it is still steaming, spread 1 tablespoon of salted butter over the top and watch it melt deep into the crumb. Drizzle 1 tablespoon of honey in a slow zigzag, then scatter a pinch of chilli flakes and a pinch of flaky sea salt over the shine. Sweet, salty, warm, with a hum of heat at the back. Eat it now, while the butter is still pooling. Three minutes, one slice, no fuss.`;

// Gate guard: the sealed scorer only accepts 1-600 characters.
if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry length ${ENTRY.length} outside 1-600 characters`);
}

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, ENTRY, "utf8");
