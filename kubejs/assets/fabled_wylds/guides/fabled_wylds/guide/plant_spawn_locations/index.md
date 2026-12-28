---
navigation:
  title: Plant Spawn Locations
  parent: index.md
  position: 3
  icon: minecraft:oak_sapling
---

# Plant Spawn Locations

Where every sapling, seed, flower, plant and mushroom in the pack comes from: the biomes and dimension where it generates, or, if it doesn't generate, how you get it instead.

**As of 2026-09-26, updated 2026-12-09.**

1015 entries · Saplings: 215 · Seeds & Planting Items: 78 · Flowers: 268 · Plants: 388 · Mushrooms & Fungi: 66

> **Note:** How to read this
>
> - **Saplings** list the biomes where their *tree* generates. The sapling itself drops from that tree's leaves.
> - **Dreamwoods saplings:** a `*` after a biome name marks a vanilla biome that Dreamwoods adds the tree to; unmarked names are Dreamwoods' own biomes. Several Dreamwoods saplings don't come from leaves: the giant flowers, giant shrooms and Giant Horsetail drop theirs through code, and the "DW" reskin saplings are crafted from vanilla ones.
> - **Wild crops** list the biomes where the wild plant generates; the seed/produce comes from breaking it.
> - **Biome tags** are summarised in plain English (e.g. `#c:is_swamp` = Swamp, Mangrove Swamp). Mods that tag their own biomes into those tags spread the plant further than the vanilla list shows.
> - **"Not natural"** means no worldgen source; the row says how it's actually obtained.
> - **"unknown"** means no source turned up in worldgen, loot, structures or recipes. Worth checking in game with JEI.
> - Vanilla-plant biome counts cover vanilla + Dreamwoods biomes. Other biome mods (Regions Unexplored, Mystic's Biomes, Better End/Nether, etc.) also place vanilla flowers and grass in their own biomes.

> **Note:** Mutandis / Mutavis in this pack
>
> Enchanted's Mutandis is **not** a random swap within the sapling/flower tags. The `enchanted:mutandis` tags exist but the mod's code never reads them. A block only mutates if it has an entry in Enchanted's mutagen data, and the result depends on which catalyst blocks are nearby. Mutation also waits for a vanilla random tick, so only random-ticking blocks (saplings, mushrooms, vines, crops) ever change.

**Instant swaps from the pack's KubeJS bridge**:

| Target | Becomes |
| -------------- | -------------------------- |
| Cherry Sapling | Hexalia Cottonwood Sapling |
| Mangrove Propagule | Hexalia Willow Sapling |
| Warped Fungus | Hexalia Dreamshroom |
| Fern | Hexalia Ghost Fern |
| Lily Pad | Hexalia Lotus Flower |
| Cactus | Hexalia Saltsprout |
| Kelp | Hexalia Siren Kelp |
| Blue Orchid | Hexalia Spirit Bloom |
| Azure Bluet | Hexalia Witchweed |
| Any Tulip | Hexalia Celestial Bloom |

Enchanted's own mutagens (everything the bridge doesn't catch):

| Target | Needs nearby | Becomes |
|---|---|---|
| Oak Sapling | Belladonna, Mandrake, Wolfsbane or Water Artichoke | Rowan (weight 20), Hawthorn (5), Alder (5) Sapling |
| Birch Sapling | Belladonna, Mandrake, Wolfsbane or Water Artichoke | Hawthorn (weight 20), Rowan (5), Alder (5) Sapling |
| Acacia Sapling | Belladonna, Mandrake, Wolfsbane or Water Artichoke | Alder (weight 20), Hawthorn (5), Rowan (5) Sapling |
| Red or Brown Mushroom (Extremis) | Sculk Shrieker | Blood Poppy |
| Vine | Glow Lichen or Spanish Moss | Spanish Moss |
| Cave Vines | Rowan Log or Leaves | Glint Weed |
| Snowbell | Netherrack, Crimson or Warped Nylium | Ember Moss |

<SubPages />
