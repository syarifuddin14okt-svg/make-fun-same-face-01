[![make.fun · u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631) [![rank](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/syarifuddin14okt-svg/make-fun-same-face-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631/syarifuddin14okt-svg/make-fun-same-face-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-formula-same-face-a-reusable-ai-image-78448631)
# One Formula, Same Face: A Reusable AI Image Recipe

```
CHARACTER LOCK — reuse verbatim every time:
"[Mira Vale, 34, oval face, olive skin, dark-brown eyes, straight black bob with left side-part, small mole under right eye, faint scar through left brow], [wardrobe], [pose/action], [scene], soft window light from camera-left, 85mm portrait, shallow depth, muted teal-and-amber palette, photorealistic, 4:5 --keep face, hair, mole, scar identical; no age, ethnicity, hairstyle or face-shape change"
Slots: change ONLY [wardrobe]/[pose]/[scene]. Never reword the lock or light line.
1) Rainy bookshop: mustard coat, holding a wet umbrella, neon reflections.
2) Desert dawn: linen shirt, kneeling by a camp stove, pink sky.
3) Space station: white flight suit, floating past a round window, Earth behind.
Check before saving: mole/scar/bob unchanged? Light still soft from left? Palette still teal-amber, no neon drift? Hands/eyes clean? If any fail, regenerate—do not edit the lock to fit a bad result.
```

## Why it works

The first draft named Mira and kept the face, but its lock was too loose to survive a scene change. I revised it in two passes: first adding unmistakable anchors (left side-part, mole, brow scar), a fixed light direction, lens, and palette, plus an explicit no-change list; then replacing the vague final check with a checklist that catches likeness drift, light mismatch, and palette creep, with regenerate—not reword—as the fix. Only wardrobe, pose, and scene slots move, so the same character can travel from bookshop to desert to orbit.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-same-face node main.ts
cat /tmp/out-same-face/entry.txt
```

Writes the entry (946 chars, limit 1000) to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.

## License

MIT
