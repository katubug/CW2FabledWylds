---
navigation:
  title: The Twilight Forest
  parent: mob_spawn_locations/index.md
  position: 44
---

# The Twilight Forest

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Adherent<br />`twilightforest:adherent` | **Not natural** | — | — | No spawn source or spawn egg in TF (unused). Commands only. |
| Alpha Yeti<br />`twilightforest:alpha_yeti` | Twilight Forest: Yeti Cave (Snowy Forest) | Boss spawner block | 1 | Not a natural spawn; boss spawner placed by YetiCaveComponent |
| Armored Giant<br />`twilightforest:armored_giant` | Twilight Forest: cloud castle above Troll Caves (Highlands); Giant House (Highlands) | Placed at worldgen + structure list; spawn rule needs #twilightforest:clouds underfoot | 1 (wt 10) | Troll Cave list index 1 + CloudCastleComponent. Locked behind progress_merge. |
| Bighorn Sheep<br />`twilightforest:bighorn_sheep` | Twilight Forest: Twilight Forest, Dense Forest, Firefly Forest, Clearing, Oak Savanna, Mushroom & Dense Mushroom Forest, Enchanted Forest, Highlands, Lake, Stream | Animal rules (grass, light >8) | 4 (wt 12) | TF biome JSONs (creature_spawn_probability 0.15) |
| Block and Chain Goblin<br />`twilightforest:blockchain_goblin` | Twilight Forest: Knight Stronghold (Dark Forest) | Monster rules | 1–2 (wt 10) | knight_stronghold controlled_spawns |
| Boar<br />`twilightforest:boar` | Twilight Forest: forest-type biomes (same as Bighorn Sheep) | Animal rules | 4 (wt 10) | TF biome JSONs |
| Carminite Broodling<br />`twilightforest:carminite_broodling` | Twilight Forest: Dark Tower (Dark Forest Center) | Monster rules; spawners | 4 (wt 10) | dark_tower list + DarkTowerWingComponent spawners |
| Carminite Ghastguard<br />`twilightforest:carminite_ghastguard` | Twilight Forest: Dark Tower roof area | Spawn list index 1 | 1–2 (wt 10) | dark_tower controlled_spawns |
| Carminite Ghastling<br />`twilightforest:carminite_ghastling` | Twilight Forest: Dark Tower | Dark enough; spawners near Ur-Ghast | 1–2 (wt 10) | Also spawned by an active Carminite Reactor (any dimension) |
| Carminite Golem<br />`twilightforest:carminite_golem` | Twilight Forest: Dark Tower | Monster rules; spawners | 1–2 (wt 10) | dark_tower list + wing spawners |
| Death Tome<br />`twilightforest:death_tome` | Twilight Forest: Lich Tower interior | Monster rules; bookshelf spawners; placed mimic tomes | 2–3 (wt 10) | lich_tower list index 1 + LichTowerWingRoom canopy-shelf spawners |
| Deer<br />`twilightforest:deer` | Twilight Forest: forest-type biomes | Animal rules | 4–5 (wt 15) | TF biome JSONs |
| Dwarf Rabbit<br />`twilightforest:dwarf_rabbit` | Twilight Forest: forest-type biomes | Animal rules | 4–5 (wt 10) | TF biome JSONs |
| Fire Beetle<br />`twilightforest:fire_beetle` | Twilight Forest: Hollow Hills (medium/large), Labyrinth (Swamp) | Monster rules; hill spawners | 1–2 (wt 5–10) | Structure lists + HollowHill level-3 spawners |
| Giant Miner<br />`twilightforest:giant_miner` | Twilight Forest: Troll Cave cloud castle, Giant House (Highlands) | Needs cloud blocks underfoot | 1 (wt 10) | Same as Armored Giant |
| Harbinger Cube<br />`twilightforest:harbinger_cube` | **Not natural** | — | — | No spawn source or spawn egg (unused). Commands only. |
| Hedge Spider<br />`twilightforest:hedge_spider` | Twilight Forest: Hedge Maze spawners; Lich Tower spawners | Spawners; dark, or any light inside a Hedge Maze chunk | — | Hedge Maze is in forest-type biomes + Spooky Forest |
| Helmet Crab<br />`twilightforest:helmet_crab` | Twilight Forest: Knight Stronghold | Monster rules; treasure room spawners | 2–4 (wt 10) | knight_stronghold list + StrongholdTreasureRoom spawners |
| Hostile Wolf<br />`twilightforest:hostile_wolf` | Twilight Forest: Hedge Maze & Fallen Trunk spawners | Spawners | — | No biome spawn |
| Hydra<br />`twilightforest:hydra` | Twilight Forest: Hydra Lair (Fire Swamp) | Boss spawner | 1 | Locked behind progress_labyrinth |
| Ice Crystal<br />`twilightforest:ice_crystal` | **Not natural** | — | — | Summoned by the Snow Queen during her fight |
| King Spider<br />`twilightforest:king_spider` | Twilight Forest: Dark Forest | Monster rules | 1 (wt 1) | TF biome JSON |
| Knight Phantom<br />`twilightforest:knight_phantom` | Twilight Forest: Knight Stronghold boss room | Boss spawner | 6 | Not natural |
| Kobold<br />`twilightforest:kobold` | Twilight Forest: Dark Forest; underground (all biomes' cave layer + Highlands underground); Hollow Hills; Knight Stronghold | Monster rules | 1–3 (wt 10); hills 2–8 | Also spawns holding a hint book when a player enters a locked structure without progress |
| Lich<br />`twilightforest:lich` | Twilight Forest: Lich Tower (forest-type biomes + Spooky Forest) | Boss spawner in tower_boss_room | 1 | Locked behind progress_naga |
| Lich Minion<br />`twilightforest:lich_minion` | **Not natural** | — | — | Summoned by the Lich (LichMinionsGoal) |
| Lower Goblin Knight<br />`twilightforest:lower_goblin_knight` | Twilight Forest: Knight Stronghold | Monster rules | 1–2 (wt 5) | Spawns with an Upper Goblin Knight riding it |
| Loyal Zombie<br />`twilightforest:loyal_zombie` | **Not natural** | — | — | Summoned by the Zombie Scepter |
| Maze Slime<br />`twilightforest:maze_slime` | Twilight Forest: Labyrinth (Swamp) | Dark enough | 2–4 (wt 10) | labyrinth list |
| Minoshroom<br />`twilightforest:minoshroom` | Twilight Forest: Labyrinth boss room | Boss spawner | 1 | Not natural. Labyrinth locked behind progress_lich. |
| Minotaur<br />`twilightforest:minotaur` | Twilight Forest: Labyrinth | Monster rules; spawner room | 2–3 (wt 20) | labyrinth list + MazeRoomSpawnerChests spawner |
| Mist Wolf<br />`twilightforest:mist_wolf` | Twilight Forest: Dark Forest | Monster rules | 1 (wt 5) | TF biome JSON |
| Mosquito Swarm<br />`twilightforest:mosquito_swarm` | Twilight Forest: Swamp | Monster rules | 1 (wt 10) | TF biome JSON |
| Naga<br />`twilightforest:naga` | Twilight Forest: Naga Courtyard (forest-type biomes + Spooky Forest) | Boss spawner | 1 | Not natural |
| Penguin<br />`twilightforest:penguin` | Twilight Forest: Glacier | On #minecraft:ice blocks | 2–4 (wt 10) | TF biome JSON + Penguin.canSpawn |
| Pinch Beetle<br />`twilightforest:pinch_beetle` | Twilight Forest: Hollow Hills, Labyrinth, Dark Tower | Monster rules; hill spawners | 1–2 (wt 10) | Structure lists |
| Plateau Boss<br />`twilightforest:plateau_boss` | **Not natural** | — | — | TF has a FinalBossSpawner block entity, but no structure code places one, and there's no spawn egg. No string reference found in the Twilight Forest Final Boss jar. |
| Questing Ram<br />`twilightforest:quest_ram` | Twilight Forest: Quest Grove (Enchanted Forest) | Placed at worldgen | 1 | Structure-placed (QuestGrove) |
| Raven<br />`twilightforest:raven` | Twilight Forest: forest-type biomes; Final Plateau; Obsidian monoliths | Animal rules | 1–2 (wt 10); Final Plateau 4 (wt 10) | Monolith feature places 2 ravens at worldgen (Twilight Forest, Highlands, Swamp, Fire Swamp, Thornlands, etc.) |
| Redcap<br />`twilightforest:redcap` | Twilight Forest: Hollow Hills | Monster rules; hill spawners | 1–4 (wt 10) | hollow_hill lists |
| Redcap Sapper<br />`twilightforest:redcap_sapper` | Twilight Forest: Medium/Large Hollow Hills, Knight Stronghold | Monster rules | 1–2 (wt 2) | Structure lists |
| Rising Zombie<br />`twilightforest:rising_zombie` | Twilight Forest: Lich Tower yard; Spooky Forest graveyards | Yard list index 0; graveyard spawners (25% per spot) | 1–2 (wt 2) | lich_tower list + GraveyardFeature spawners |
| Roving Cube<br />`twilightforest:roving_cube` | **Not natural** | — | — | No spawn source or spawn egg (unused). Commands only. |
| Skeleton Druid<br />`twilightforest:skeleton_druid` | Twilight Forest: Spooky Forest, Dark Forest | Custom dark check (sky + block light) | 1 (wt 5) | TF biome JSONs |
| Slime Beetle<br />`twilightforest:slime_beetle` | Twilight Forest: Hollow Hills, Labyrinth, Knight Stronghold | Monster rules; hill spawners | 1–3 (wt 5–10) | Structure lists |
| Snow Guardian<br />`twilightforest:snow_guardian` | Twilight Forest: Aurora Palace (Glacier) | Structure override + placed + vanilla spawners | 1–2 (wt 10) | Uses the Regeared datapack version (gearsaw_palace) |
| Snow Queen<br />`twilightforest:snow_queen` | Twilight Forest: Aurora Palace boss room (Glacier) | Boss spawner | 1 | Regeared datapack boss_1–3 templates hold the snow_queen boss spawner |
| Squirrel<br />`twilightforest:squirrel` | Twilight Forest: forest-type biomes | Animal rules | 2–4 (wt 10) | TF biome JSONs |
| Stable Ice Core<br />`twilightforest:stable_ice_core` | Twilight Forest: Aurora Palace | Structure override + placed + spawners | 1–2 (wt 10) | Regeared datapack |
| Swarm Spider<br />`twilightforest:swarm_spider` | Twilight Forest: Hollow Hills; spawners in Hollow Trees, Fallen Trunks, Hedge Mazes, Lich Tower | Dark, or any light in a Hedge Maze chunk | 2–4 (wt 10) | Structure lists + many spawners |
| Tiny Bird<br />`twilightforest:tiny_bird` | Twilight Forest: forest-type biomes | Animal rules | 4–8 (wt 15) | TF biome JSONs |
| Towerwood Borer<br />`twilightforest:towerwood_borer` | **Not natural**: Dark Tower | Released when Infested Towerwood is broken (unless Silk Touch) | 1 | InfestedTowerwoodBlock |
| Troll<br />`twilightforest:troll` | Twilight Forest: Troll Caves (Highlands) | Monster rules | 1–2 (wt 20) | troll_cave list index 0 |
| Unstable Ice Core<br />`twilightforest:unstable_ice_core` | Twilight Forest: Aurora Palace | Placed via mobs template pool | — | Not in the Regeared natural spawn list (the TF default list had it at wt 5) |
| Upper Goblin Knight<br />`twilightforest:upper_goblin_knight` | **Not natural** on its own | — | — | Spawns riding every Lower Goblin Knight |
| Ur-Ghast<br />`twilightforest:ur_ghast` | Twilight Forest: Dark Tower top (Dark Forest Center) | Boss spawner | 1 | Locked behind progress_knights |
| Winter Wolf<br />`twilightforest:winter_wolf` | Twilight Forest: Snowy Forest | Any light in Snowy Forest | 1 (wt 5) | TF biome JSON |
| Wraith<br />`twilightforest:wraith` | Twilight Forest: Large Hollow Hills; Spooky Forest graveyards | Monster rules; hill spawners; one placed per graveyard | 1–2 (wt 2) | Structure list + GraveyardFeature |
| Yeti<br />`twilightforest:yeti` | Twilight Forest: Snowy Forest; Yeti Caves | Snowy Forest any light; dark elsewhere | 1 (wt 5); cave 1–2 (wt 5) | TF biome JSON + yeti_cave list |
