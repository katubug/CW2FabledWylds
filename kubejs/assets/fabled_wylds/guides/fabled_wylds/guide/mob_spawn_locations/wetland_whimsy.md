---
navigation:
  title: Wetland Whimsy
  parent: mob_spawn_locations/index.md
  position: 47
---

# Wetland Whimsy

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Crane<br />`wetland_whimsy:crane` | Wetland Whimsy Marsh | Animal rules | 2–4 (wt 30) | Biome JSON. Marsh generation is on (`generate_marsh = true`) |
| Crawfish<br />`wetland_whimsy:crawfish` | Rivers and swamps (`#c:is_river` + `#c:is_swamp`, 22 biomes) | On mud, or in water over a solid block | 1–3 (wt 100) |  |
| Filth<br />`wetland_whimsy:filth` | Structure: Swamp Dungeon (swamp biomes) | Basic mob rule, inside the structure | 1–3 (wt 2 of the dungeon's monster list) | Structure `spawn_overrides`; no biome spawn |
| Infected Spider<br />`wetland_whimsy:infected_spider` | Swamps (`#c:is_swamp`, 16 biomes); Swamp Dungeon | Monster rules (dark, not Peaceful) | 1–2 (wt 75); dungeon 1 (wt 1) | Jar biome modifier + structure override |
