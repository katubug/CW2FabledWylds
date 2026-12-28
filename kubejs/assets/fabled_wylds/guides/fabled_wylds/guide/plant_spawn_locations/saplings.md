---
navigation:
  title: Saplings
  parent: plant_spawn_locations/index.md
  position: 0
---

# Saplings

*213 entries*

## Vanilla / backports

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Acacia Sapling | `minecraft:acacia_sapling` | Arid Plains, Fir Forest, Grassy Badlands, Tundra, Wet Larch Forest (Dreamwoods), Savanna, Savanna Plateau, Windswept Savanna (Overworld) | `minecraft:acacia_log` — savanna tree feature not removed/replaced by Dreamwoods |
| Birch Sapling | `minecraft:birch_sapling` | 13 biomes (Overworld) — Autumnal Hills, Autumnal Wood, Blooming Grove, Golden Aspen Spinney + 9 more, incl. Birch Forest | Birch Forest's vanilla birch tree feature is removed by Dreamwoods and replaced with a Dreamwoods birch-tree pool that still uses vanilla `birch_log`/`birch_leaves` |
| Cherry Sapling | `minecraft:cherry_sapling` | Cherry Grove (Overworld) | Vanilla cherry tree feature is replaced by Dreamwoods' Cherry Grove pool, but those trees still use vanilla cherry wood/leaves, so leaves drop vanilla cherry saplings (lead-verified) |
| Dark Oak Sapling | `minecraft:dark_oak_sapling` | Wet Larch Forest (Dreamwoods), Dark Forest (Overworld) | Dark Forest's vanilla `dark_forest_vegetation` tree feature is removed and replaced by a Dreamwoods pool that still includes vanilla `dark_oak_log` |
| Jungle Sapling | `minecraft:jungle_sapling` | Fairy Garden, Flooded Rainforest, Grassy Badlands, Jungle Bushland, Roofed Tropical Forest, Twilight Wetlands (Dreamwoods), Bamboo Jungle, Jungle, Mushroom Fields (Overworld) | Jungle's vanilla `trees_jungle` feature is removed and replaced with a Dreamwoods pool that still uses vanilla `jungle_log` |
| Oak Sapling | `minecraft:oak_sapling` | 55 biomes (Overworld) — Autumnal Hills, Autumnal Wood, Bayou, Blooming Grove + 51 more, incl. Forest, Plains, Sunflower Plains | Forest/Plains/Sunflower Plains/Windswept family etc. all have their vanilla oak tree feature removed and replaced by Dreamwoods pools, but every one of those pools keeps a fallback chance of plain vanilla `oak_log` (e.g. `oak_bees_002`/`_005`), so wild vanilla-style oak trees are diluted, not eliminated |
| Pale Oak Sapling | `minecraft:pale_oak_sapling` | Pale Garden (Overworld, rare) | **Not vanilla** — added by **VanillaBackport**'s "The Garden Awakens" feature set, which registers a genuine `minecraft:pale_garden` biome via TerraBlender, config-enabled. Placement mimics real vanilla 1.21.4 Pale Garden conditions (neutral temperature, humid, mid/far-inland continentalness, high erosion, "slice"/"peak" weirdness — i.e. rare, tucked near Dark Forest-like terrain). Confirmed absent from the base 1.21.1 jar. |
| Spruce Sapling | `minecraft:spruce_sapling` | 25 biomes (Overworld) — Arid Plains, Autumnal Hills, Boskage, Moor + 21 more, incl. Old Growth Pine/Spruce Taiga, Snowy Taiga, Taiga | Taiga-family biomes have their vanilla spruce tree feature removed and replaced with Dreamwoods pools that still use vanilla `spruce_log` |
| Poplar Sapling | `minecraft:poplar_sapling` | Dappled Forest (Overworld) | **Not vanilla.** Added by **VanillaBackport**'s "Wilderness Bound" set, which registers `minecraft:dappled_forest` through TerraBlender (cool, arid, inland; `has_dappled_forest = true`). The tree pool `trees_dappled_forest` is weighted Orange Poplar 240, Red Poplar 200, Yellow Poplar 90 and vanilla spruce 27. All three poplar leaf colours drop this sapling. Fallen poplar logs also generate there. Also sold in the Market (Saplings tab, emeralds). |

## Architects Palette

| Item | ID | Where it spawns / how to get it | Notes |
| --------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Twisted Sapling | `architects_palette:twisted_sapling` | Not natural — no worldgen placement (the Twisted Tree `configured_feature` exists but has no `placed_feature`/biome modifier). Obtained via a custom **`architects_palette:warping`** recipe: any vanilla sapling (`#minecraft:saplings`) left in **the Nether** transforms into a Twisted Sapling over time. | Also a member of `#minecraft:saplings`, so it can appear via Enchanted's Mutandis mutation pool. |

## Arts & Crafts

| Item | ID | Where it spawns / how to get it | Notes |
| ------------ | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Cork Sapling | `arts_and_crafts:cork_sapling` | **Natural.** Cork Tree generates via `neoforge:add_features` biome modifier in `#minecraft:is_savanna` (all savanna variants), Overworld, `vegetal_decoration` step. | Straightforward tree-drop sapling, same pattern as vanilla. |

## Autumnity

| Item | ID | Where it spawns / how to get it | Notes |
| -------------------- | -------------------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| Maple Sapling | `autumnity:maple_sapling` | Forest, Windswept Forest, Flower Forest (vanilla biomes, feature added by mod) | Noise-based selector; also the "default" outcome when not Yellow |
| Orange Maple Sapling | `autumnity:orange_maple_sapling` | Dark Forest | Separate biome_modifier `orange_spotted_maple_tree` |
| Red Maple Sapling | `autumnity:red_maple_sapling` | Taiga, Windswept Forest | biome_modifier `red_spotted_maple_tree` |
| Yellow Maple Sapling | `autumnity:yellow_maple_sapling` | Forest, Windswept Forest, Flower Forest | Default outcome of the same noise selector as plain Maple |

## Better End

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------ | ------------------------------------ | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dragon Tree Sapling | `betterend:dragon_tree_sapling` | Shadow Forest (End) | tree itself is worldgen-placed; the sapling item only drops from Dragon Tree Leaves (fortune-boosted chance without shears/silk touch) — the sapling block is never placed by worldgen |
| Helix Tree Sapling | `betterend:helix_tree_sapling` | Amber Land, Waterfall Ponds (End) | code-based tree feature (`betterend:helix_tree`); sapling item only drops from its leaves |
| Hydralux Sapling | `betterend:hydralux_sapling` | Sulphur Springs (End) | code-based tree feature; drops from leaves |
| Lacugrove Sapling | `betterend:lacugrove_sapling` | Megalake Grove (End) | code-based tree feature; drops from leaves |
| Lucernia Sapling | `betterend:lucernia_sapling` | Dry Shrubland, Lantern Woods (End) | tree confirmed via bark/leaves blocks in worldgen; sapling drops from leaves |
| Mossy Glowshroom Sapling | `betterend:mossy_glowshroom_sapling` | Foggy Mushroomland (End) | code-based tree feature; drops from leaves |
| Pythadendron Sapling | `betterend:pythadendron_sapling` | Chorus Forest (End) | tree confirmed via bark/leaves blocks; sapling drops from leaves |
| Tenanea Sapling | `betterend:tenanea_sapling` | Blossoming Spires, Flower Islets (End) | tree confirmed via biome feature `tenanea`; sapling drops from leaves |
| Umbrella Tree Sapling | `betterend:umbrella_tree_sapling` | Umbrella Jungle (End) | code-based tree feature; drops from leaves |

## Better Nether

| Item | ID | Where it spawns / how to get it | Notes |
| -------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Anchor Tree Sapling | `betternether:anchor_tree_sapling` | Upside Down Forest, Upside Down Forest Cleared (Nether) | code-based tree feature; sapling drops from tree parts |
| Giant Mold Sapling | `betternether:giant_mold_sapling` | Nether Mushroom Forest (Nether) |  |
| Gloomwood Sapling | `betternether:gloomwood_sapling` | Gloomwood (Nether) | the biome's namesake tree (`betternether:tree_gloomwood`) |
| Jellyfish Mushroom Sapling | `betternether:jellyfish_mushroom_sapling` | Bone Reef, Nether Jungle, Nether Swampland, Nether Swampland Terraces, Old Swampland, Sulfuric Bone Reef (Nether) | 6 biomes; `patch_jellyfish_mushroom`/`_dense` features (not to be confused with the unrelated `hydrogen_jellyfish` mob-spawn feature that shares the substring) |
| Mushroom Fir Sapling | `betternether:mushroom_fir_sapling` | Nether Mushroom Forest (Nether) |  |
| Nether Sakura Sapling | `betternether:nether_sakura_sapling` | Upside Down Forest (Nether) | `tree_sakura`/`patch_sakura_bush` features |
| Rubeus Sapling | `betternether:rubeus_sapling` | Nether Jungle (Nether) |  |
| Soul Lily Sapling | `betternether:soul_lily_sapling` | Wart Forest (Nether) |  |
| Stalagnate Seed | `betternether:stalagnate_seed` | Nether Jungle (Nether) | tagged `minecraft:saplings`; functions as the sapling for the Stalagnate despite the item name |
| Wart Seed | `betternether:wart_seed` | Crimson Glowing Woods, Crimson Pinewood, Nether Grasslands, Poor Nether Grasslands, Wart Forest, Wart Forest Edge (Nether) | tagged `minecraft:saplings`; the Wart tree |
| Willow Sapling | `betternether:willow_sapling` | Nether Swampland, Nether Swampland Terraces, Old Swampland (Nether) |  |

## Cluttered

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crabapple Sapling | `cluttered:crabapple_sapling` | **Chest loot only** (no worldgen): Cluttered's loot modifiers add a roll from its 5 saplings + 2 mushrooms to Dungeon 18%, Bonus Chest 15%, Plains/Taiga/Savanna village houses 12%, Desert/Snowy village houses 10%, Mineshaft and Shipwreck supply 9%. The tree's configured feature is never placed. | Also grows in a Botany Pot. |
| Deep Willow Sapling | `cluttered:willow_sapling` | **Chest loot only** (no worldgen): Cluttered's loot modifiers add a roll from its 5 saplings + 2 mushrooms to Dungeon 18%, Bonus Chest 15%, Plains/Taiga/Savanna village houses 12%, Desert/Snowy village houses 10%, Mineshaft and Shipwreck supply 9%. The tree's configured feature is never placed. | Renamed from "Willow Sapling" to "Deep Willow Sapling" via a kubejs lang override. Also grows in a Botany Pot. |
| Fluorescent Maple Sapling | `cluttered:fluorescent_maple_sapling` | **Chest loot only** (no worldgen): Cluttered's loot modifiers add a roll from its 5 saplings + 2 mushrooms to Dungeon 18%, Bonus Chest 15%, Plains/Taiga/Savanna village houses 12%, Desert/Snowy village houses 10%, Mineshaft and Shipwreck supply 9%. The tree's configured feature is never placed. | Also grows in a Botany Pot. |
| Poplar Sapling | `cluttered:poplar_sapling` | **Chest loot only** (no worldgen): Cluttered's loot modifiers add a roll from its 5 saplings + 2 mushrooms to Dungeon 18%, Bonus Chest 15%, Plains/Taiga/Savanna village houses 12%, Desert/Snowy village houses 10%, Mineshaft and Shipwreck supply 9%. The tree's configured feature is never placed. | Also grows in a Botany Pot. |
| Sycamore Sapling | `cluttered:sycamore_sapling` | **Chest loot only** (no worldgen): Cluttered's loot modifiers add a roll from its 5 saplings + 2 mushrooms to Dungeon 18%, Bonus Chest 15%, Plains/Taiga/Savanna village houses 12%, Desert/Snowy village houses 10%, Mineshaft and Shipwreck supply 9%. The tree's configured feature is never placed. | Also grows in a Botany Pot. |

## Dreamwoods

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------ | ------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Aspen Sapling | `dreamwoods:aspen_sapling` | Golden Aspen Spinney (Overworld) | Drops from Aspen Leaves |
| Autumnal Sapling | `dreamwoods:autumnal_sapling` | Autumnal Wood (Overworld) | Drops from Autumnal Leaves |
| Bald Cypress Sapling | `dreamwoods:bald_cypress_sapling` | Morass (Overworld) | Drops from Bald Cypress Leaves |
| Bamboo Sapling | `dreamwoods:bamboo_sapling` | Bamboo Jungle* (Overworld) | Drops from Bamboo Leaves |
| Baobab Sapling | `dreamwoods:baobab_sapling` | Savanna* (Overworld) | Drops from Baobab Leaves |
| Bayou Sapling | `dreamwoods:bayou_sapling` | Bayou (Overworld) | Drops from Bayou Leaves |
| Bloodwood Sapling | `dreamwoods:bloodwood_sapling` | Arid Plains, Savanna Grove (Overworld) | Drops from Bloodwood Leaves |
| Blue Azalea Sapling | `dreamwoods:blue_azalea_sapling` | Flower Forest* (Overworld) | Drops from Blue Azalea Leaves |
| Blue Spruce Sapling | `dreamwoods:blue_spruce_sapling` | Snowy Pinelands (Overworld) | Drops from Blue Spruce Leaves |
| Blue Star Lily Seedling | `dreamwoods:blue_star_lily_seedling` | Fairy Garden (Overworld) — giant flower | Dropped when the giant flower head/stem is broken |
| Blueveila Sapling | `dreamwoods:blueveila_sapling` | Thaumic Grove (Overworld) | Drops from Blueveila Leaves |
| Brown Autumnal Sapling | `dreamwoods:brown_autumnal_sapling` | Seasonal Grove (Overworld) | Drops from Brown Autumnal Leaves |
| Brown Shroom Sapling | `dreamwoods:brown_shroom_sapling` | Autumnal Wood (Overworld) — giant brown shroom | 15% chance from breaking the giant shroom's cap or stem blocks |
| Brugmansia Sapling | `dreamwoods:brugmansia_sapling` | Not natural — crafted: 1× brugmansia flower + 1× jungle sapling | No leaves drop it; Brugmansia Flower grows wild in Jungle*, Sparse Jungle* |
| Chestnut Sapling | `dreamwoods:chestnut_sapling` | Forest* (Overworld) | Drops from Chestnut Leaves |
| Dw Asian Pine Sapling | `dreamwoods:dw_asian_pine_sapling` | Not natural — crafted: 2× spruce sapling | No leaves drop it |
| Dw Birch Sapling | `dreamwoods:dw_birch_sapling` | Not natural — crafted: 4× birch sapling | No leaves drop it |
| Dw Dark Oak Sapling | `dreamwoods:dw_dark_oak_sapling` | Not natural — crafted: 4× dark oak sapling | No leaves drop it |
| Dw Mangrove Sapling | `dreamwoods:dw_mangrove_sapling` | Not natural — crafted: 2× mangrove propagule | No leaves drop it |
| Dw Mega Pine Sapling | `dreamwoods:dw_mega_pine_sapling` | Not natural — crafted: 4× spruce sapling | No leaves drop it |
| Dw Oak Sapling | `dreamwoods:dw_oak_sapling` | Not natural — crafted: 4× oak sapling | No leaves drop it |
| Dw Old Birch Sapling | `dreamwoods:dw_old_birch_sapling` | Not natural — crafted: 1× dw birch sapling | No leaves drop it |
| Dw Spruce Sapling | `dreamwoods:dw_spruce_sapling` | Not natural — crafted: 3× spruce sapling | No leaves drop it |
| Fall Red Sapling | `dreamwoods:fall_red_sapling` | Fall Fruitfull Grove (Overworld) | Drops from Fall Red Leaves |
| Fey Bell Seedling | `dreamwoods:fey_bell_seedling` | Fairy Garden (Overworld) — giant flower | Dropped when the giant flower head/stem is broken |
| Fir Sapling | `dreamwoods:fir_sapling` | Fir Forest, Lush Coniferous Forest (Overworld) | Drops from Fir Leaves |
| Glow Shroom Sapling | `dreamwoods:glow_shroom_sapling` | Not natural — crafted: 3× shroomlight + 1× shroom saplings base | No leaves drop it; `#dreamwoods:shroom_saplings_base` accepts the 4 shroom saplings or any Dreamwoods/vanilla mushroom or fungus |
| Great Oak Sapling | `dreamwoods:great_oak_sapling` | Thaumic Grove (Overworld) | Drops from Great Oak Leaves |
| Great Willow Sapling | `dreamwoods:great_willow_sapling` | Thaumic Grove (Overworld) | Drops from Great Willow Leaves |
| Green Shroom Sapling | `dreamwoods:green_shroom_sapling` | Grim Woods (Overworld) — giant green shroom | 15% chance from breaking the giant shroom's cap or stem blocks |
| Grimholt Sapling | `dreamwoods:grimholt_sapling` | Grim Woods (Overworld) | Drops from Grimholt Leaves |
| Helleborus Seedling | `dreamwoods:helleborus_seedling` | Elder Woods (Overworld) — giant flower | Dropped when the giant flower head/stem is broken |
| Hemlock Sapling | `dreamwoods:hemlock_sapling` | Temperate Hemlock Rainforest (Overworld) | Drops from Hemlock Leaves |
| Holly Sapling | `dreamwoods:holly_sapling` | Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Seasonal Taiga, Snowy Taiga*, Taiga* (Overworld) | Drops from Holly Leaves |
| Horsetail Sapling | `dreamwoods:horsetail_sapling` | Mushroom Fields* (Overworld) — Giant Horsetail | Top segment of a Giant Horsetail drops it |
| Hydrangea Blue Sapling | `dreamwoods:hydrangea_blue_sapling` | Not natural — crafted: 1× blue dye + 1× hydrangea saplings | No leaves drop it; base Hydrangea Sapling drops from Hydrangea Leaves in Fairy Garden |
| Hydrangea Pink Sapling | `dreamwoods:hydrangea_pink_sapling` | Not natural — crafted: 1× pink dye + 1× hydrangea saplings | No leaves drop it; base Hydrangea Sapling drops from Hydrangea Leaves in Fairy Garden |
| Hydrangea Sapling | `dreamwoods:hydrangea_sapling` | Fairy Garden (Overworld) | Drops from Hydrangea Leaves |
| Hydrangea White Sapling | `dreamwoods:hydrangea_white_sapling` | Not natural — crafted: 1× white dye + 1× hydrangea saplings | No leaves drop it; base Hydrangea Sapling drops from Hydrangea Leaves in Fairy Garden |
| Hydroom Sapling | `dreamwoods:hydroom_sapling` | Twilight Wetlands (Overworld) | Drops from Hydroom Leaves |
| Ice Spruce Sapling | `dreamwoods:ice_spruce_sapling` | Ice Grove (Overworld) | Drops from Ice Spruce Leaves |
| Icy Cherry Sapling | `dreamwoods:icy_cherry_sapling` | Ice Grove (Overworld) | Drops from Icy Cherry Leaves |
| Icy Sapling | `dreamwoods:icy_sapling` | Ice Grove (Overworld) | Drops from Icy Willow Leaves |
| Icy Wisteria Sapling | `dreamwoods:icy_wisteria_sapling` | Ice Grove (Overworld) | Drops from Icy Wisteria Leaves |
| Karagana Sapling | `dreamwoods:karagana_sapling` | Boskage, Savanna Grove, Savanna Plateau*, Savanna* (Overworld) | Drops from Karagana Leaves |
| Larch Sapling | `dreamwoods:larch_sapling` | Wet Larch Forest (Overworld) | Drops from Larch Leaves |
| Lilac Sapling | `dreamwoods:lilac_sapling` | Birch Forest*, Forest* (Overworld) | Drops from Lilac Leaves |
| Lush Pine Sapling | `dreamwoods:lush_pine_sapling` | Lush Coniferous Forest (Overworld) | Drops from Lush Pine Leaves |
| Magnolia Sapling | `dreamwoods:magnolia_sapling` | Blooming Grove (Overworld) | Drops from Magnolia Leaves |
| Mahogany Sapling | `dreamwoods:mahogany_sapling` | Roofed Tropical Forest (Overworld) | Drops from Mahogany Leaves |
| Medinilla Sapling | `dreamwoods:medinilla_sapling` | Fairy Garden (Overworld) | Drops from Medinilla Leaves |
| Old Oak Sapling | `dreamwoods:old_oak_sapling` | Elder Woods (Overworld) | Drops from Old Oak Leaves |
| Orange Autumnal Sapling | `dreamwoods:orange_autumnal_sapling` | Seasonal Grove (Overworld) | Drops from Orange Autumnal Leaves |
| Orange Azalea Sapling | `dreamwoods:orange_azalea_sapling` | Flower Forest* (Overworld) | Drops from Orange Azalea Leaves |
| Orange Jungle Sapling | `dreamwoods:orange_jungle_sapling` | Jungle* (Overworld) | Drops from Orange Jungle Leaves |
| Palm Sapling | `dreamwoods:palm_sapling` | Azure Cove, Desert* (Overworld) | Drops from Palm Leaves |
| Pear Sapling | `dreamwoods:pear_sapling` | Not natural — crafted: 1× pear + 1× oak sapling | No leaves drop it; wild pear blocks (drop pear) grow in Fall Fruitfull Grove |
| Pine Sapling | `dreamwoods:pine_sapling` | Fir Forest, Grim Woods, Poplar Grove, Snowy Pinelands (Overworld) | Drops from Pine Leaves |
| Pink Cherry Sapling | `dreamwoods:pink_cherry_sapling` | Cherry Grove* (Overworld) | Drops from Pink Cherry Leaves |
| Pink Jungle Sapling | `dreamwoods:pink_jungle_sapling` | Jungle* (Overworld) | Drops from Pink Jungle Leaves |
| Pink Shroom Sapling | `dreamwoods:pink_shroom_sapling` | Fairy Garden (Overworld) — giant pink shroom | 15% chance from breaking the giant shroom's cap or stem blocks |
| Pomegranate Sapling | `dreamwoods:pomegranate_sapling` | Not natural — crafted: 1× pomegranate + 1× oak sapling | No leaves drop it; wild pomegranate blocks (drop pomegranate) grow in Fall Fruitfull Grove |
| Poplar Sapling | `dreamwoods:poplar_sapling` | Calcite Plateau, Poplar Fields, Poplar Grove, Poplar Slopes, Thermal Springs (Overworld) | Drops from Poplar Leaves |
| Pristine Oak Sapling | `dreamwoods:pristine_oak_sapling` | Poplar Grove (Overworld) | Drops from White Flowering Leaves |
| Purple Shroom Sapling | `dreamwoods:purple_shroom_sapling` | Twilight Wetlands (Overworld) — giant purple shroom | 15% chance from breaking the giant shroom's cap or stem blocks |
| Purpleheart Sapling | `dreamwoods:purpleheart_sapling` | Twilight Wetlands (Overworld) | Drops from Purpleheart Leaves |
| Red Autumnal Sapling | `dreamwoods:red_autumnal_sapling` | Autumnal Wood, Seasonal Grove (Overworld) | Drops from Red Autumnal Leaves |
| Red Azalea Sapling | `dreamwoods:red_azalea_sapling` | Flower Forest*, Sunflower Plains* (Overworld) | Drops from Red Azalea Leaves |
| Red Peach Sapling | `dreamwoods:red_peach_sapling` | Windswept Forest*, Windswept Hills* (Overworld) | Drops from Red Peach Leaves |
| Redheart Sapling | `dreamwoods:redheart_sapling` | Dark Forest* (Overworld) | Drops from Redheart Leaves |
| Redwood Sapling | `dreamwoods:redwood_sapling` | Redwood Forest (Overworld) | Drops from Redwood Leaves |
| Rose Sapling | `dreamwoods:rose_sapling` | Forest*, Lush Meadow, Redwood Forest (Overworld) | Drops from Flowering Rose Leaves, Rose Leaves |
| Ruby Maple Sapling | `dreamwoods:ruby_maple_sapling` | Ruby Maple Forest (Overworld) | Drops from Ruby Maple Leaves |
| Scarlet Maple Sapling | `dreamwoods:scarlet_maple_sapling` | Autumnal Hills (Overworld) | Drops from Scarlet Maple Leaves |
| Seasonal Oak Sapling | `dreamwoods:seasonal_oak_sapling` | Seasonal Taiga (Overworld) | Drops from Seasonal Oak Leaves |
| Silver Cypress Sapling | `dreamwoods:silver_cypress_sapling` | Boskage, Flower Forest*, Flowering Fields, Poplar Grove (Overworld) | Drops from Silver Cypress Leaves |
| Silver Willow Sapling | `dreamwoods:silver_willow_sapling` | Weeping Grove (Overworld) | Drops from Silver Willow Leaves |
| Snowy Sapling | `dreamwoods:snowy_sapling` | Snowy Forest (Overworld) | Drops from Snowy Branches |
| Softface Flower Seedling | `dreamwoods:softface_flower_seedling` | Fairy Garden (Overworld) — giant flower | Dropped when the giant flower head/stem is broken |
| Swamp Sapling | `dreamwoods:swamp_sapling` | Old Growth Swampland, Swamp*, Weeping Grove (Overworld) | Drops from Swamp Leaves |
| Swamp Willow Sapling | `dreamwoods:swamp_willow_sapling` | Old Growth Swampland, Swamp* (Overworld) | Drops from Swamp Willow Leaves |
| Twilight Sapling | `dreamwoods:twilight_sapling` | Twilight Wetlands (Overworld) | Drops from Twilight Leaves |
| White Cherry Sapling | `dreamwoods:white_cherry_sapling` | Blooming Grove (Overworld) | Drops from White Cherry Leaves |
| Whiteveil Grace Seedling | `dreamwoods:whiteveil_grace_seedling` | Fairy Garden (Overworld) — giant flower | Dropped when the giant flower head/stem is broken |
| Willow Sapling | `dreamwoods:willow_sapling` | Forest*, Weeping Grove (Overworld) | Drops from Willow Leaves |
| Wisteria Sapling | `dreamwoods:wisteria_sapling` | Flowering Fields, Lush Grassland (Overworld) | Drops from Wisteria Leaves |
| Witchs Chalice Seedling | `dreamwoods:witchs_chalice_seedling` | Grim Woods (Overworld) — giant flower | Dropped when the giant flower head/stem is broken |
| Yellow Acacia Sapling | `dreamwoods:yellow_acacia_sapling` | Savanna Grove (Overworld) | Drops from Yellow Acacia Leaves |
| Yellow Autumnal Sapling | `dreamwoods:yellow_autumnal_sapling` | Seasonal Grove (Overworld) | Drops from Yellow Autumnal Leaves |
| Yellow Azalea Sapling | `dreamwoods:yellow_azalea_sapling` | Boskage, Flower Forest* (Overworld) | Drops from Yellow Azalea Leaves |

## Enchanted

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------- | ---------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alder Sapling | `enchanted:alder_sapling` | **Not natural worldgen** — Mutandis mutation or the Market | No placed_feature/biome_modifier exists for the tree. Mutate an acacia (weight 20 of 30), oak (5) or birch (5) sapling with Mutandis near an Enchanted herb. Also sold in the Market (Magic tab). |
| Hawthorn Sapling | `enchanted:hawthorn_sapling` | **Not natural worldgen** — Mutandis mutation or the Market | No placed_feature/biome_modifier exists for the tree. Mutate a birch (weight 20 of 30), oak (5) or acacia (5) sapling with Mutandis near an Enchanted herb. Also sold in the Market (Magic tab). |
| Rowan Sapling | `enchanted:rowan_sapling` | Forest and Taiga biomes, Overworld (`#minecraft:is_forest`, `#minecraft:is_taiga`, including modded biomes in those tags) | **Added by the pack** (2026-12-03): `fabled_wylds:rowan_tree` placed feature, one attempt per 6 chunks on average; biomes set by `#fabled_wylds:has_rowan_trees`. Wild because players need it to progress to the Athame (Rowan sapling → Whiff of Magic → Attuned Stone → Distillery → Gypsum + Tear of the Goddess → Ritual Chalk → `infuse_knife` rite). Also from mutating an oak (weight 20 of 30), birch (5) or acacia (5) sapling, the Market (Magic tab), and the Witch's Oven quest reward. |

## Environmental

| Item | ID | Where it spawns / how to get it | Notes |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Blue/Pink/Purple/White Wisteria Sapling | `environmental:*_wisteria_sapling` | Flower Forest | `trees_wisteria`, noise-selected between the 4 colours |
| Cheerful Plum / Moody Plum / Plum Sapling | `environmental:cheerful_plum_sapling`, `environmental:moody_plum_sapling`, `environmental:plum_sapling` | Blossom Valleys, Blossom Woods (Environmental's own biomes) | Weighted selector: ~30% Cheerful, ~30% Moody, remainder plain Plum, 5% vanilla Oak |
| Pine Sapling | `environmental:pine_sapling` | Blossom Valleys, Blossom Woods | Pines grow alongside plum trees there |
| Willow Sapling | `environmental:willow_sapling` | Swamp | Replaces vanilla swamp-oak feature; ~90% Willow / 10% vanilla Swamp Oak |

## Ghosts

| Item | ID | Where it spawns / how to get it | Notes |
| --------------- | ------------------------ | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Haunted Sapling | `ghosts:haunted_sapling` | **Unknown — likely not obtainable in survival** | A full `ghosts:haunted_tree` ConfiguredFeature exists (custom foliage/trunk placer), but no biome_modifier or placed_feature anywhere references it, and there's no crafting recipe or loot_modifier either — the loot table only self-drops it when broken. The Java package path suggests this tree exists for a "Bonsai" pot-plant addon rather than overworld generation; likely vestigial/JEI-only content in this pack. |

## Hexalia

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------ | ---------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Cottonwood Sapling | `hexalia:cottonwood_sapling` | Wild worldgen — Swamp, Mangrove Swamp, Overworld | Also a Mutandis-bridge target: cherry_sapling → cottonwood_sapling. |
| Willow Sapling | `hexalia:willow_sapling` | Wild worldgen — Swamp, Mangrove Swamp, Overworld | Also a Mutandis-bridge target: mangrove_propagule → willow_sapling. |

## Hexerei

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------- | ----------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Mahogany Sapling | `hexerei:mahogany_sapling` | Wild worldgen — Jungle, Bamboo Jungle, Overworld | Tree placed as a pre-built NBT structure template, not a vanilla tree feature. |
| Willow Sapling | `hexerei:willow_sapling` | Wild worldgen — Swamp-tagged biomes (`#c:is_swamp`), Overworld | Placed as an NBT structure template (3 variants), plus a dedicated custom "Willow Swamp" biome that gets the same features automatically. |
| Witch Hazel Sapling | `hexerei:witch_hazel_sapling` | Wild worldgen — Birch Forest only, Overworld | The only one of Hexerei's three trees restricted to a single vanilla biome directly (no tag). |

## KubeJS (pack custom items)

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------ | --------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Greatwood Sapling | `kubejs:greatwood_sapling` | **Not natural — no worldgen at all** | Pack-custom item; grows into a custom structure NBT when planted 2×2 (~1-in-7 tick chance, or force-grown with Farm & Charm fertilizer). The sapling item itself is crafted (any vanilla sapling + `thaumon:mutagen`) or bought from a Thaumon-themed Farming for Blockheads market stall. |
| Silverwood Sapling | `kubejs:silverwood_sapling` | **Not natural — no worldgen at all** | Same mechanism as Greatwood; single-block sapling, no 2×2 needed. |

## Meadow

| Item | ID | Where it spawns / how to get it | Notes |
| -------------------- | ----------------------------- | ------------------------------- | ------------------------------------------------------------------------- |
| Alpine Birch Sapling | `meadow:alpine_birch_sapling` | Meadow (vanilla biome) | Mod fully replaces vanilla Meadow's tree/flower features with its own set |
| Pine Sapling | `meadow:pine_sapling` | Meadow | `forest_trees`/`meadow_trees` selectors |
| Yellow Pine Sapling | `meadow:yellow_pine_sapling` | Meadow |  |

## More Sniffer Flowers

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Corrupted Sapling | `moresnifferflowers:corrupted_sapling` | Unknown — same reasoning as Corrupted Grass; not in the hardcoded or data-driven Corruptable pairing lists checked. | Presumably the corrupted counterpart of Vivicus Sapling, but this pairing wasn't found in the data. |
| Vivicus Sapling | `moresnifferflowers:vivicus_sapling` | Sniffer-dig item (same loot modifier). | Plant it to grow a Vivicus tree, which can spawn a Bobling (corruption source). |

## Mystic's Biomes

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------------------- | -------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| Hydrangea Bush | `mysticsbiomes:hydrangea_bush` | Tropics (replaces Jungle) | Grows into Hydrangea Leaves (dropped as noise, see below) |
| Lavender Blossom Sapling | `mysticsbiomes:lavender_blossom_sapling` | Lavender Meadow | `lavender_tree_checked` |
| Maple Sapling | `mysticsbiomes:maple_sapling` | Autumnal Grove | Weighted selector w/ Orange (below); default outcome |
| Orange Maple Sapling | `mysticsbiomes:orange_maple_sapling` | Autumnal Grove | Default in the `trees_maple` selector (plain maple 30%, orange 20%, yellow 30%, orange is also the fallback) |
| Peach Sapling | `mysticsbiomes:peach_sapling` | Lush Oasis |  |
| Peony Bush | `mysticsbiomes:peony_bush` | Bamboo Blossom Forest (replaces Snowy Taiga) | `peony_bush_checked` |
| Pink Cherry Blossom Sapling | `mysticsbiomes:pink_cherry_blossom_sapling` | Bamboo Blossom Forest | `trees_cherry` |
| Sea Shrub | `mysticsbiomes:sea_shrub` | Lagoon |  |
| Strawberry Blossom Sapling | `mysticsbiomes:strawberry_blossom_sapling` | Strawberry Fields (replaces Sunflower Plains) |  |
| Tropical Sapling | `mysticsbiomes:tropical_sapling` | Tropics | 40% chance in `trees_tropics` selector |
| Vanilla Sapling | `mysticsbiomes:vanilla_sapling` | Tropics | 30% chance in same selector (vanilla-bean vine tree, unrelated to vanilla Minecraft) |
| White Cherry Blossom Sapling | `mysticsbiomes:white_cherry_blossom_sapling` | Bamboo Blossom Forest | Alt. colour in `trees_cherry` |
| Yellow Mystic Maple Sapling | `mysticsbiomes:yellow_maple_sapling` | Autumnal Grove (Overworld, replaces Taiga) | 30% chance in the `trees_maple` selector (plain maple 30%, orange 20% and the default). Drops from Yellow Maple Leaves. Unlike the other Mystic's maples, it isn't in the Market. |

## Quark

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Ashen Sapling | `quark:ancient_sapling` | Not natural worldgen. Obtained via **Sniffer digging** (`"Sniffing Loot Weight" = 1`, module `ancient_wood` enabled). | Confirmed by the mod's own kubejs JEI-hint override: *"Can be sometimes sniffed by a Sniffer."* |
| Fiery Trumpet Sapling | `quark:red_blossom_sapling` | **Natural.** `#minecraft:is_badlands`, Overworld, rarity 30 (rarest of the five). | JEI hint: "Can be found in badlands." |
| Frosty Trumpet Sapling | `quark:blue_blossom_sapling` | **Natural.** Quark's "Blossom Trees" module (enabled), biome tag `c:is_snowy`, Overworld, rarity 200 (rarest-but-one). | JEI hint: "Can be found in cold biomes." |
| Serene Trumpet Sapling | `quark:lavender_blossom_sapling` | **Natural.** `c:is_swamp` tag, Overworld, rarity 100. | JEI hint: "Can be found in swamps." |
| Sunny Trumpet Sapling | `quark:yellow_blossom_sapling` | **Natural.** `c:is_plains`, Overworld, rarity 200. | JEI hint: "Can be found in plains." |
| Warm Trumpet Sapling | `quark:orange_blossom_sapling` | **Natural.** `#minecraft:is_savanna`, Overworld, rarity 100. | JEI hint: "Can be found in savannas." |

## Regions Unexplored

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Alpha Sapling | `regions_unexplored:alpha_sapling` | Alpha Grove (replaces Mushroom Fields, wt 20) |  |
| Apple Oak Sapling | `regions_unexplored:apple_oak_sapling` | Orchard (replaces Sunflower Plains/Flower Forest, wt 50) |  |
| Ashen Sapling | `regions_unexplored:ashen_sapling` | Ashen Woodland (replaces Mushroom Fields, wt 20) | Species `ashen` and `ashen_pine` |
| Bamboo Sapling | `regions_unexplored:bamboo_sapling` | Bamboo Forest (replaces Bamboo Jungle) |  |
| Baobab Sapling/Shrub | `regions_unexplored:baobab_*` | Baobab Savanna (replaces Savanna/Savanna Plateau) | Species `mega_baobab`/`ultra_baobab` |
| Blackwood Sapling | `regions_unexplored:blackwood_sapling` | Blackwood Taiga (replaces Dark Forest, wt 50) | Species `big_blackwood` (primary) / `blackwood` (secondary) |
| Blue Magnolia Sapling/Shrub | `regions_unexplored:blue_magnolia_sapling`, `regions_unexplored:_shrub` | Willow Forest (replaces Forest) | Distinct species from Pink/White Magnolia |
| Brimwood Sapling | `regions_unexplored:brimwood_sapling` | Infernal Holt |  |
| Cobalt Sapling | `regions_unexplored:cobalt_sapling` | Blackstone Basin |  |
| Cypress Sapling | `regions_unexplored:cypress_sapling` | Bayou, Old Growth Bayou (both replace Swamp) |  |
| Dead Pine Sapling | `regions_unexplored:dead_pine_sapling` | Icy Heights, Towering Cliffs | Tree species `dead_stripped_pine_mountain`; also craftable from Dead Pine Shrub |
| Dead Sapling | `regions_unexplored:dead_sapling` | Fen, Marsh (replaces Swamp, wt 50) | Tree species `dead_bog`; also craftable from Dead Shrub |
| Eucalyptus Sapling | `regions_unexplored:eucalyptus_sapling` | Eucalyptus Forest (replaces Wooded Badlands, wt 50) |  |
| Flowering Sapling | `regions_unexplored:flowering_sapling` | Chalk Cliffs | Tree species `oak_bush_with_flowers`; also craftable from Flowering Shrub |
| Golden Larch Sapling | `regions_unexplored:golden_larch_sapling` | Boreal Taiga, Old Growth Boreal Taiga, Old Growth Golden Boreal Taiga | Tree species `larch_golden`; also craftable from Golden Larch Shrub |
| Joshua Sapling | `regions_unexplored:joshua_sapling` | Joshua Desert (replaces Desert, wt 50) |  |
| Kapok Sapling | `regions_unexplored:kapok_sapling` | Rainforest, Sparse Rainforest (both replace Jungle/Sparse Jungle) |  |
| Larch Sapling | `regions_unexplored:larch_sapling` | Boreal Taiga, Cold Boreal Taiga, Old Growth Boreal Taiga, Old Growth Golden Boreal Taiga |  |
| Lavender Wisteria Sapling | `regions_unexplored:lavender_wisteria_sapling` | Wisteria Grove (replaces Meadow, wt 30) | Tree leaves drop it naturally; also craftable from the Shrub |
| Magnolia Sapling / Pink / White Magnolia Sapling | `regions_unexplored:*magnolia_sapling` | Magnolia Woodland (replaces Cherry Grove, wt 50); Magnolia Sapling also in Poppy Fields |  |
| Maple Sapling / Orange / Red Maple Sapling | `regions_unexplored:*maple_sapling` | Maple Forest (replaces Forest, plain+red), Autumnal Maple Forest (replaces Birch Forest, all 3 + Silver Birch), Windswept Maple Forest (replaces Windswept Forest, plain only), Temperate Grove (shares Windswept's tree group) |  |
| Palm Sapling | `regions_unexplored:palm_sapling` | Grassy Beach (replaces Beach), Rocky Reef (replaces Warm Ocean), Tropical River, Tropics |  |
| Pine Sapling | `regions_unexplored:pine_sapling` | Fen, Frozen Pine Taiga, Fungal Fen, Highland Fields, Icy Heights, Mountains, Pine Slopes, Pine Taiga, Towering Cliffs | Widespread; also a fallen-log decoration in several |
| Redwood Sapling | `regions_unexplored:redwood_sapling` | Redwoods, Sparse Redwoods |  |
| Salmon Wisteria Sapling/Shrub/Vines | `regions_unexplored:salmon_wisteria_*` | Wisteria Grove | Same pattern as Lavender Wisteria |
| Silver Birch Sapling/Shrub | `regions_unexplored:silver_birch_*` | Silver Birch Forest, Autumnal Maple Forest |  |
| Sky Wisteria Sapling/Shrub/Vines | `regions_unexplored:sky_wisteria_*` | Wisteria Grove |  |
| Small Oak Sapling | `regions_unexplored:small_oak_sapling` | Willow Forest (replaces Forest) |  |
| Socotra Sapling/Shrub | `regions_unexplored:socotra_*` | Dry Bushland (replaces Savanna/Savanna Plateau) |  |
| Willow Sapling/Shrub | `regions_unexplored:willow_*` | Willow Forest (Overworld, replaces Forest); Shrub also Bayou/Old Growth Bayou |  |

## Roots

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------- | ------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wildwood Sapling | `roots:wildwood_sapling` | **Unknown — no obtainable source found in this jar version** | Exhaustively checked: no configured_feature/placed_feature/biome_modifier, no leaf-break drop chance, no chest loot in any of the 3 Roots structure loot tables, no crafting recipe, no kubejs override. Appears to have no survival-obtainable source as shipped (alpha-status mod). |

## The Twilight Forest

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Canopy Sapling | `twilightforest:canopy_sapling` | Dense Forest, Dense Mushroom Forest, Enchanted Forest, Forest, Mushroom Forest |  |
| Darkwood Sapling | `twilightforest:darkwood_sapling` | Dark Forest, Dark Forest Center |  |
| Hollow Oak Sapling | `twilightforest:hollow_oak_sapling` | **Not natural** — loot only: Hollow Oak tree caches (`tree_cache`), fallen trunks (`fallen_trunk_loot`), Druid Hut basements | TF tip: "can be found in Druid Huts" |
| Mangrove Sapling | `twilightforest:mangrove_sapling` | Swamp |  |
| Mining Sapling | `twilightforest:mining_sapling` | **Not natural** — loot from Hollow Oak tree caches (`tree_cache` loot table, the loot rooms in Hollow Oak canopies) | TF tip: "Special magic saplings can be found inside Hollow Oak trees." |
| Rainbow Oak Sapling | `twilightforest:rainbow_oak_sapling` | Enchanted Forest |  |
| Sorting Sapling | `twilightforest:sorting_sapling` | **Not natural** — loot from Hollow Oak tree caches (`tree_cache` loot table, the loot rooms in Hollow Oak canopies) | TF tip: "Special magic saplings can be found inside Hollow Oak trees." |
| Time Sapling | `twilightforest:time_sapling` | **Not natural** — loot from Hollow Oak tree caches (`tree_cache` loot table, the loot rooms in Hollow Oak canopies) | TF tip: "Special magic saplings can be found inside Hollow Oak trees." |
| Transformation Sapling | `twilightforest:transformation_sapling` | **Not natural** — loot from Hollow Oak tree caches (`tree_cache` loot table, the loot rooms in Hollow Oak canopies) | TF tip: "Special magic saplings can be found inside Hollow Oak trees." |
| Twilight Oak Sapling | `twilightforest:twilight_oak_sapling` | Dense Mushroom Forest, Firefly Forest, Forest, Mushroom Forest, Spooky Forest |  |

## Trail&Tales Delight

| Item | ID | Where it spawns / how to get it | Notes |
| --------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| Crystal Sapling | `trailandtales_delight:crystal_sapling` | Not natural — the Crystal Wood tree's `configured_feature`s exist but `ModWorldGenProvider` is a datagen-only class; no `placed_feature`/biome modifier registers them in-world. No recipe or loot-table source found for the sapling itself. | Creative/JEI-only as far as could be determined. |

## Trails and Tales Plus

| Item | ID | Where it spawns / how to get it | Notes |
| -------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| White Cherry Sapling | `trailsandtalesplus:white_cherry_sapling` | **Natural.** The White Cherry tree is added to `minecraft:cherry_grove` via a `forge:add_features` biome modifier, Overworld, `vegetal_decoration` step. | Cherry Grove is a single biome (≤6 rule). |

## Twilight Flavors & Delight

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Ironwood Sapling | `twilightdelight:ironwood_sapling` | unknown — a `twilightdelight:tree/ironwood_tree` configured_feature exists (uses `twilightforest:dark_canopy_tree` base) but no `placed_feature` or biome_modifier hooks it to any Twilight Forest biome in this jar version. May be injected into an Enchanted-Forest-like biome via mixin/code, unconfirmed | Checked: jar's own worldgen folder, kubejs/data overrides, and global datapacks — none add the missing link |

## Wetland Whimsy

| Item | ID | Where it spawns / how to get it | Notes |
| -------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Aria Spores | `wetland_whimsy:aria_spores` | Not natural — a Sapling-type block (bonemealable into a Huge Aria Mushroom tree) crafted 1:3 from Aria Mushroom; no separate worldgen placement. | Functions like a "mushroom sapling"; not placed by the tree decorator itself. |
| Bald Cypress Sapling | `wetland_whimsy:bald_cypress_sapling` | **Natural.** Bald Cypress is the default/common tree in both **Marsh** (`wetland_whimsy:marsh`, 30% roll in `trees_marsh`) and **Swamp** (`minecraft:swamp`, ~40%+ default roll in `trees_bog`, replacing vanilla's removed swamp trees). Overworld. | Marsh biome only generates if config `generate_marsh = true` (confirmed enabled in this pack). |
