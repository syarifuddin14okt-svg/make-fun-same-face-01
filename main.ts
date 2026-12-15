import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lock, light, and palette stay verbatim; only the three slots change.
const entry = `CHARACTER LOCK — reuse verbatim every time:
"[Mira Vale, 34, oval face, olive skin, dark-brown eyes, straight black bob with left side-part, small mole under right eye, faint scar through left brow], [wardrobe], [pose/action], [scene], soft window light from camera-left, 85mm portrait, shallow depth, muted teal-and-amber palette, photorealistic, 4:5 --keep face, hair, mole, scar identical; no age, ethnicity, hairstyle or face-shape change"
Slots: change ONLY [wardrobe]/[pose]/[scene]. Never reword the lock or light line.
1) Rainy bookshop: mustard coat, holding a wet umbrella, neon reflections.
2) Desert dawn: linen shirt, kneeling by a camp stove, pink sky.
3) Space station: white flight suit, floating past a round window, Earth behind.
Check before saving: mole/scar/bob unchanged? Light still soft from left? Palette still teal-amber, no neon drift? Hands/eyes clean? If any fail, regenerate—do not edit the lock to fit a bad result.`;

const LIMIT = 1000;
if (entry.length < 1 || entry.length > LIMIT) {
  throw new Error(`Entry length ${entry.length} is outside 1..${LIMIT}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote entry.txt (${entry.length} chars, limit ${LIMIT})`);
