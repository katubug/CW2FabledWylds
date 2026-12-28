---
navigation:
  title: Mowzie's Mobs
  parent: mob_spawn_locations/index.md
  position: 31
---

# Mowzie's Mobs

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Baby Foliaath<br />`mowziesmobs:baby_foliaath` | **Not natural** | — | — | Planted from a Foliaath Seed; grows into a Foliaath |
| Bluff<br />`mowziesmobs:bluff` | Inside Monasteries (Tongbi's structure, see Sculptor) | Monastery's own monster spawn list (structure `spawn_overrides`), plus mob spawners in the monastery stair/bluff rooms. Mod's spawn rules: dark, no sky view | 1–2 (wt 100, structure list) | Biome spawning is off. |
| Elokosa<br />`mowziesmobs:elokosa_follower_howler` | Jungles (with an Elokosa Howler) | — | 3–4 per Howler | Spawned as the Howler's pack when the Howler spawns. Also has a spawn egg |
| Elokosa Howler<br />`mowziesmobs:elokosa_howler` | Jungles: Bamboo Jungle, Jungle, Sparse Jungle; Dreamwoods: Azure Cove, Flooded Rainforest, Jungle Bushland, Jungle Shore, Roofed Tropical Forest; RU: Eucalyptus Forest, Rainforest, Sparse Rainforest | Y ≥ 60; on leaves or logs; no light check | 1 (wt 5, monster) | Brings 3–4 Elokosa |
| Ferrous Wroughtnaut<br />`mowziesmobs:ferrous_wroughtnaut` | Wroughtnaut Chamber (underground room), in any non-ocean Overworld biome | Chamber placed between Y 20 and 50; spacing 15 chunks, separation 5 | 1 per chamber | Placed with the structure. |
| Foliaath<br />`mowziesmobs:foliaath` | Jungles: Bamboo Jungle, Jungle, Sparse Jungle; Dreamwoods: Azure Cove, Flooded Rainforest, Jungle Bushland, Jungle Shore, Roofed Tropical Forest; RU: Eucalyptus Forest, Rainforest, Sparse Rainforest | Y ≥ 60; dark (monster light check); on grass-type blocks, leaves or logs; not within 3 chunks of villages/pillager outposts | 1–4 (wt 70, monster) |  |
| Frostmaw<br />`mowziesmobs:frostmaw` | Frostmaw lair structure in snowy biomes that aren't forest, taiga, beach, river or ocean: Frozen Peaks, Ice Spikes, Jagged Peaks, Snowy Plains, Snowy Slopes; Dreamwoods: Frozen Shore, Ice Abyss, Ice Grove, Tundra; RU: Cold Boreal Taiga, Cold Deciduous Forest, Frozen Pine Taiga, Frozen Tundra, Icy Heights, Spires | Placed between Y 50 and 100; spacing 25 chunks, separation 8; keeps away from villages and pillager outposts | 1 per lair | Placed with the structure. |
| Grottol<br />`mowziesmobs:grottol` | Overworld caves, every biome except mushroom ones (Mushroom Fields; RU: Bioshroom Caves, Blackwood Taiga, Fungal Fen; Quark: Glimmering Weald) | Y ≤ 16; on overworld stone; dark; can't see the sky | 1 (wt 2, monster) | Also on Supplementaries' `urn_spawn` list (can pop out of broken urns) |
| Lantern<br />`mowziesmobs:lantern` | Dark Forest only (`c:is_forest` + `mowziesmobs:is_magical` − snowy; `is_magical` = Dark Forest) | Y ≥ 60; dark; on grass-type blocks, leaves or logs | 2–4 (wt 5, ambient) |  |
| Naga<br />`mowziesmobs:naga` | Stony Shore only | Y ≥ 68; dark; open sky; on grass-type blocks or overworld stone; not within 3 chunks of villages/pillager outposts | 1–2 (wt 20, monster) | Its tag combos (`c:is_beach` + `c:is_mountain`, `c:is_beach` + `minecraft:is_hill`) match no biome in this pack, so only the whitelisted Stony Shore counts |
| Tongbi, the Sculptor<br />`mowziesmobs:sculptor` | Monastery on mountain peaks: Frozen Peaks, Jagged Peaks, Stony Peaks; RU: Arid Mountains, Mountains | Monastery placed between Y 120 and 200; spacing 25 chunks, separation 8 | 1 per monastery | Placed with the structure. |
| Umvuthana<br />`mowziesmobs:umvuthana` | Umvuthana Grove (savanna) | — | 5–9 per grove | Placed at worldgen around the grove; Umvuthi also summons more during the fight |
| Umvuthana Crane<br />`mowziesmobs:umvuthana_crane` | **Not natural** | — | — | Summoned by Umvuthi during its boss fight (the healer/sunblocker wave) |
| Umvuthana Crane<br />`mowziesmobs:umvuthana_crane_player` | **Not natural** | — | — | Player follower: summoned by a player wearing the Sol Visage with the Faith mask |
| Umvuthana<br />`mowziesmobs:umvuthana_follower_player` | **Not natural** | — | — | Player follower: summoned by a player wearing the Sol Visage with an Umvuthana mask |
| Umvuthana<br />`mowziesmobs:umvuthana_follower_raptor` | Savannas (with an Umvuthana Raptor) | — | 4–5 per Raptor | Spawned as the Raptor's pack when the Raptor spawns |
| Umvuthana Raptor<br />`mowziesmobs:umvuthana_raptor` | Savannas: Savanna, Savanna Plateau, Windswept Savanna; Dreamwoods: Arid Plains, Savanna Grove; RU: Baobab Savanna, Dry Bushland, Steppe | Y ≥ 60; on grass-type blocks or sand; no light check; not within 3 chunks of villages, pillager outposts or Umvuthana Groves | 1 (wt 5, monster) | Brings 4–5 Umvuthana |
| Umvuthi, the Sunbird<br />`mowziesmobs:umvuthi` | Umvuthana Grove in savannas: Savanna, Savanna Plateau, Windswept Savanna; Dreamwoods: Arid Plains, Savanna Grove; RU: Baobab Savanna, Dry Bushland, Steppe | Grove placed between Y 50 and 100; spacing 25 chunks, separation 8; away from villages and pillager outposts | 1 per grove | Placed on its throne at worldgen. |
