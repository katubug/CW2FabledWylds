---
navigation:
  title: Longwings
  parent: mob_spawn_locations/index.md
  position: 27
---

# Longwings

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Butterfly<br />`longwings:butterfly` | Overworld (`#minecraft:is_overworld`) except oceans, rivers, beaches and Mushroom Fields | Biome base temp > 0 (no freezing biomes). On clay, sand or dirt-type blocks. Rarer in biomes with few creature spawns: 10% pass if ≤ 2 creature entries, 25% if 3, 50% if 4 | 1 (wt 9) | Species is chosen from biome temperature/humidity |
| Moth<br />`longwings:moth` | Same as Butterfly | Same blocks, no freezing biomes, 50% fail in zero-humidity biomes. No time-of-day check in code | 1–3 (wt 8) |  |
