---
navigation:
  title: Enderman Overhaul
  parent: mob_spawn_locations/index.md
  position: 14
---

# Enderman Overhaul

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Axolotl Pet Enderman<br />`endermanoverhaul:axolotl_pet_enderman` | **Not natural** | — | — | Thrown Ancient Pearl summons a random pet (1 in 3 is this one). Ancient Pearl drops from End Islands Enderman (0–1, Looting) |
| Badlands Enderman<br />`endermanoverhaul:badlands_enderman` | Badlands: Badlands, Eroded Badlands, Wooded Badlands; Dreamwoods: Grassy Badlands; RU: Outback | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) |  |
| Cave Enderman<br />`endermanoverhaul:cave_enderman` | Overworld biomes of the other Enderman Overhaul types (badlands, dark oak, desert, flower fields, ice spikes, warm ocean, savanna, snowy, swamp, windswept hills) plus Dripstone Caves, Lush Caves, Sulfur Caves (66 total) | Below sea level, not on grass blocks, not in Deep Dark, dark (light 0); extra 50% rejection roll | 1 (wt 2) |  |
| Coral Enderman<br />`endermanoverhaul:coral_enderman` | Warm Ocean | Spawns in water (in-water placement), dark (light 0), not Peaceful | 1–2 (wt 5) |  |
| Crimson Forest Enderman<br />`endermanoverhaul:crimson_forest_enderman` | Nether: Crimson Forest; Better Nether: Crimson Glowing Woods, Crimson Pinewood, Nether Swampland, Old Swampland | Monster rules: dark (light 0), not Peaceful | 1–2 (wt 2) |  |
| Dark Oak Enderman<br />`endermanoverhaul:dark_oak_enderman` | Dark woods: Dark Forest, Pale Garden; Dreamwoods: Grim Woods, Twilight Wetlands; RU: Ashen Woodland, Blackwood Taiga, Pumpkin Fields, Redwoods, Sparse Redwoods | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) |  |
| Desert Enderman<br />`endermanoverhaul:desert_enderman` | Deserts: Desert; Dreamwoods: Arid Plains; RU: Joshua Desert, Outback, Saguaro Desert | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) | Releases 3 Scarabs when it dies |
| End Enderman<br />`endermanoverhaul:end_enderman` | The End: all End biomes, vanilla and Better End (32) | Monster rules: dark (light 0), not Peaceful | 1–2 (wt 2) | Vanilla endermen are NOT removed from the End, so they still spawn alongside |
| End Islands Enderman<br />`endermanoverhaul:end_islands_enderman` | The End: End Barrens, End Highlands, End Midlands, Small End Islands; Better End: Amber Land, Chorus Forest, Dry Shrubland, Foggy Mushroomland, Glowing Grasslands, Ice Starfield, Lantern Woods, Neon Oasis, Shadow Forest, Umbrella Jungle | Monster rules: dark (light 0), not Peaceful | 1 (wt 1) |  |
| Flower Fields Enderman<br />`endermanoverhaul:flower_fields_enderman` | Flowery biomes: Cherry Grove, Flower Forest, Meadow, Sunflower Plains; RU: Clover Plains, Flower Fields, Highland Fields, Magnolia Woodland, Mauve Hills, Poppy Fields, Temperate Grove | Solid block below, no light check (can spawn in daylight) | 1–4 (wt 5) |  |
| Hammerhead Pet Enderman<br />`endermanoverhaul:hammerhead_pet_enderman` | **Not natural** | — | — | Thrown Ancient Pearl summons a random pet (1 in 3 is this one). Ancient Pearl drops from End Islands Enderman |
| Ice Spikes Enderman<br />`endermanoverhaul:ice_spikes_enderman` | Ice Spikes | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) |  |
| Mushroom Fields Enderman<br />`endermanoverhaul:mushroom_fields_enderman` | **Not natural** | — | — | Its tag `#endermanoverhaul:mushroom_fields_spawns` only lists `#c:mushroom`, `#forge:is_mushroom` and a BoP biome, none of which exist in 1.21.1 (the tag is empty in-game, so it's missing from Biomes Registry). Spawn egg / commands only |
| Nether Wastes Enderman<br />`endermanoverhaul:nether_wastes_enderman` | Nether: Nether Wastes | Monster rules: dark (light 0), not Peaceful | 2–4 (wt 1) |  |
| Pet Enderman<br />`endermanoverhaul:pet_enderman` | **Not natural** | — | — | Thrown Ancient Pearl summons a random pet (1 in 3 is this one). Ancient Pearl drops from End Islands Enderman |
| Savanna Enderman<br />`endermanoverhaul:savanna_enderman` | Savannas: Savanna, Savanna Plateau, Windswept Savanna; Dreamwoods: Arid Plains, Savanna Grove; RU: Baobab Savanna, Dry Bushland, Steppe | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) |  |
| Scarab<br />`endermanoverhaul:scarab` | **Not natural** | — | — | 3 spawn when a Desert Enderman dies |
| Snowy Enderman<br />`endermanoverhaul:snowy_enderman` | Snowy: Snowy Plains; Dreamwoods: Fall Snowy Grove, Ice Grove, Snowy Forest, Snowy Pinelands, Tundra; RU: Cold Boreal Taiga, Frozen Tundra | Monster rules: dark (light 0), not Peaceful | 1–2 (wt 10) |  |
| Soulsand Valley Enderman<br />`endermanoverhaul:soulsand_valley_enderman` | Nether: Soul Sand Valley; Better Nether: Nether Grasslands, Poor Nether Grasslands, Soul Plain, Wart Forest, Wart Forest Edge | Monster rules: dark (light 0), not Peaceful | 1–2 (wt 2) | Releases 3 Spirits when it dies |
| Spirit<br />`endermanoverhaul:spirit` | **Not natural** | — | — | 3 spawn when a Soulsand Valley Enderman dies |
| Swamp Enderman<br />`endermanoverhaul:swamp_enderman` | Swamps: Mangrove Swamp, Mushroom Fields, Swamp; Dreamwoods: Bayou, Flooded Rainforest, Grim Woods, Morass, Northern Swamp, Old Growth Swampland, Temperate Hemlock Rainforest, Tundra, Twilight Wetlands, Weeping Grove, Wet Larch Forest; RU: Bayou, Fen, Marsh; Environmental: Marsh; Wetland Whimsy: Marsh | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) | Tag is swamp-hut biomes + `#c:swamp` (old tag name, empty), which is why Mushroom Fields and a few Dreamwoods forests are in it |
| Warped Forest Enderman<br />`endermanoverhaul:warped_forest_enderman` | Nether: Warped Forest; Better Nether: Bone Reef, Nether Jungle, Old Warped Woods, Upside Down Forest, Upside Down Forest Cleared | Monster rules: dark (light 0), not Peaceful | 4 (wt 1) |  |
| Windswept Hills Enderman<br />`endermanoverhaul:windswept_hills_enderman` | Windswept Hills | Monster rules: dark (light 0), not Peaceful | 1–4 (wt 10) |  |
