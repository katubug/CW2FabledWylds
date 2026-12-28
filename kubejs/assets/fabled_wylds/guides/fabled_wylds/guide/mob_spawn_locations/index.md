---
navigation:
  title: Mob Spawn Locations
  parent: index.md
  position: 2
  icon: minecraft:spawner
---

# Mob Spawn Locations

Where every living mob in the pack spawns naturally: the biomes, dimension and structures, plus the ground, light and other conditions. If a mob doesn't spawn naturally, its row says how you get it instead.

**As of 2026-12-16.** Covers all 435 living entities in the pack (registry dump from 2026-12-09). Names and statuses are in [All Entities Registry](/all_entities/index.md).

367 with a natural spawn (7 of those are blocked in the pack by InControl) · 68 not natural (summoned, bred, placed, converted or unused) · 0 unknown

> **Note:** How to read this
>
> - **Where:** Overworld unless a dimension is named. Biome tags are summarised in plain English (`#c:is_swamp` = Swamps). Mods that add their own biomes to those tags spread the mob further than the names listed. Regions Unexplored still tags 14 legacy biomes it no longer generates (Scorching Caves, Mauve Hills, etc.); some rows may still name them.
> - **Conditions:** "Monster rules" = vanilla hostile rules (block light 0, dark sky light). "Animal rules" = on grass-type ground (`#minecraft:animals_spawnable_on`: grass block, podzol, coarse dirt and RU soils, **no sand**) with light >8. So desert animals using animal rules only spawn on grassy patches.
> - **Group:** group size, then spawn weight (`wt`) where known. Higher weight = more common relative to the other mobs in that biome and category.
> - **Structure-placed** mobs (villagers, Twilight Forest bosses, Hollowmarch NPCs) are placed once at worldgen and count as natural. Respawning Structures is enabled with no blacklist, so structures regenerate after 96h of inactivity and re-place them.

> **Note:** Pack-wide spawn changes
>
> - **No hostile spawns in claimed chunks.** FTB Chunks claims block natural hostile spawns. Spawners, eggs and TF bosses still work.
> - **InControl** blocks baby zombies/husks/drowned/zombie villagers, baby Ashen, and every Roots Owl, Mystic's Butterfly, Mystic's Caterpillar and Re:Animal Butterfly. It also caps total mobs, and Fintastic fish at 60.
> - **Drowned only in oceans**, except in structures with their own spawn lists: DnT Strongholds still spawn drowned (wt 95).
> - **No vanilla cod or salmon**. Fintastic replaces them. Dynamic Waters adds squid and glow squid to every Overworld biome.
> - **Environmental cuts vanilla farm animals back:** cows/sheep only in plains, savanna and meadow biomes, pigs only in forests and swamps, chickens only in forest, taiga and jungle biomes (never Grove). This also removes Twilight Forest's chickens and many Dreamwoods/RU ones.
> - **Creeper Overhaul and Enderman Overhaul** replace the vanilla creeper and enderman in most biomes with their variants. Vanilla endermen still spawn in the End.
> - **Icy's Better Horses** turns every vanilla horse into a breed on its first tick.
> - **VanillaBackport** adds the newer vanilla mobs (creaking, happy ghast, copper golem, nautilus, zombie nautilus, parched, camel husk, sulfur cube), natural zombie horses with riders, and natural desert camels.
> - **Twilight Forest:** structure monsters stop spawning once that structure's boss is beaten. TF monsters can spawn at block light up to 7.
> - **Aurora Palace - Regeared** (datapack) replaces TF's Aurora Palace in the Glacier with its own jigsaw version. Its spawn list has no unstable ice cores, and TF's progression lock and post-boss spawn shutoff probably don't apply to it (read from code, not tested).

<SubPages />
