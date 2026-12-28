---
navigation:
  title: Better End
  parent: mob_spawn_locations/index.md
  position: 5
---

# Better End

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Cubozoa<br />`betterend:cubozoa` | End: Foggy Mushroomland, Megalake, Megalake Grove, Sulphur Springs | In water; max 16 within 16 blocks | 3–8 (wt 10 Foggy Mushroomland, 50 elsewhere) | Biome JSON spawners + bclib SpawnRuleBuilder in `EndEntities` |
| Dragonfly<br />`betterend:dragonfly` | End: Foggy Mushroomland, Megalake, Megalake Grove | Flying, at least 2 blocks above ground; max 4 within 32 blocks | 2–5 Foggy Mushroomland (wt 80), 1–3 Megalake (wt 50), 1–3 Megalake Grove (wt 20) | Biome JSONs + code rules. Ambient category |
| End Fish<br />`betterend:end_fish` | End: Foggy Mushroomland, Megalake, Megalake Grove, Sulphur Springs | In water; max 16 within 16 blocks | 2–5 Foggy Mushroomland (wt 20); 3–8 Megalake (wt 50), Megalake Grove (wt 20), Sulphur Springs (wt 50) | Biome JSONs + code rules |
| End Slime<br />`betterend:end_slime` | End: Amber Land, Chorus Forest, Foggy Mushroomland, Megalake, Megalake Grove | On end stones, not Peaceful, max 6 within 32 blocks. Always OK in Chorus Forest/Megalake, 50% in Megalake Grove, 1/8 in Foggy Mushroomland/Amber Land, otherwise 1/4 and only near water | 1–2 (wt 30 Amber Land, 5 Chorus Forest/Megalake/Grove, 3 Foggy Mushroomland) |  |
| Shadow Walker<br />`betterend:shadow_walker` | End: Shadow Forest | Monster: light ≤ 7, not Peaceful, valid spawn block; max 8 within 64 blocks | 2–4 (wt 80) | Biome JSON + code rules |
| Silk Moth<br />`betterend:silk_moth` | End: Blossoming Spires | Flying, at least 2 blocks above ground; max 4 within 32 blocks | 1–2 (wt 5) | Biome JSON. Also flies out of Silk Moth Nests (worldgen feature) and player Silk Moth Hives on random ticks while there are ≤ 6 moths within 16 blocks |
