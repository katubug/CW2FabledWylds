---
navigation:
  title: 'Creatures and Beasts: Unofficial Port'
  parent: mob_spawn_locations/index.md
  position: 9
---

# Creatures and Beasts: Unofficial Port

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Cactem<br />`cnb:cactem` | Badlands and deserts (`#c:is_badlands`, `#c:is_desert`: Badlands variants, Desert, RU Joshua/Saguaro Desert & Outback, Dreamwoods Grassy Badlands/Arid Plains) | No spawn rule registered, so no light or ground-block check | 6–13 (wt 10) | Custom `cnb:add_costed_spawns` modifier (jar) |
| Cindershell<br />`cnb:cindershell` | Nether: every Nether biome (`#c:is_nether`) | On a solid top face, not in or under lava. Creature category with spawn cost 0.7 / budget 60 | 1–3 (wt 8) |  |
| End Whale<br />`cnb:end_whale` | End: every End biome (vanilla + Better End) | Y ≥ 50, flying | 3–8 (wt 35); spawn cost 3.0 / budget 6.0 |  |
| Lilytad<br />`cnb:lilytad` | Swamps (`#c:is_swamp`, 16 biomes incl. Mangrove Swamp, Wetland Whimsy/Environmental/RU marshes, RU Bayou/Fen, Dreamwoods swamps) | No extra rule | 1 (wt 68) |  |
| Little Grebe<br />`cnb:little_grebe` | Rivers (`#c:is_river`: River, Frozen River, RU Cold/Muddy/Tropical River, Dreamwoods Tropical River) | Light > 8 | 2–3 (wt 53) |  |
| Lizard<br />`cnb:lizard` | Jungles (wt 150), badlands (wt 23), mushroom biomes (wt 15: Mushroom Fields, Glimmering Weald, RU Bioshroom Caves/Blackwood Taiga/Fungal Fen), deserts (wt 12, spawn cost) | Light > 8 | 1–4 | Jar modifier. Biome sets the variant |
| Minipad<br />`cnb:minipad` | Swamps (`#c:is_swamp`) | No extra rule | 3–6 (wt 30) |  |
| Sporeling<br />`cnb:sporeling` | Overworld: Dark Forest (wt 105), Lush Caves (wt 90), swamps (wt 38), mushroom biomes (wt 30). Nether: Crimson Forest (wt 180), Nether Wastes (wt 90), Warped Forest (wt 3) | Overworld: light > 8. Nether: monster category, any light, not Peaceful | 3–5 overworld, 2–4 Nether | Jar modifier. Biome picks the friendly or hostile variant |
| Yeti<br />`cnb:yeti` | Snowy mountains (`#c:is_snowy` AND `#c:is_mountain`): Frozen Peaks, Jagged Peaks, Snowy Slopes, Grove, Ice Spikes, RU Icy Heights | Basic mob rule only | 2–3 (wt 7) |  |
