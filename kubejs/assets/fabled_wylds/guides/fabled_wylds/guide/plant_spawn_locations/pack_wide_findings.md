---
navigation:
  title: Pack-wide findings
  parent: plant_spawn_locations/index.md
  position: 5
---

# Pack-wide findings

- **Regions Unexplored biomes marked "(Removed)":** Mauve Hills, Temperate Grove, Deciduous Forest and Cold Deciduous Forest are still registered (old worlds keep loading), but RU's own lang file names them "(Removed)", so they most likely don't generate in new worlds. Rows that list Mauve Hills or Temperate Grove as a source only count the other biomes listed. Not checked in game.
- **Dreamwoods rewrites vanilla vegetation** in ~29 vanilla Overworld biomes (Forest, Plains, Taiga, Jungle, Savanna, Swamp, Cherry Grove, Desert, Mushroom Fields…) via its own biome modifiers. Vanilla oak, birch, spruce, cherry, etc. trees still appear inside its replacement pools, just diluted. Its 59 own biomes come from an override of vanilla's default world preset, so they only appear in worlds created with the default world type after Dreamwoods was installed.
- **Every biome is enabled** in the Regions Unexplored, Mystic's Biomes, Better End and Better Nether configs, so nothing listed here is switched off by config.
- **VanillaBackport** adds the Pale Garden biome and 1.21.4+ plants (pale oak, eyeblossoms, bushes, firefly bushes, wildflowers, dry grass, leaf litter, cactus flowers) under the `minecraft:` namespace.
- **Code-only worldgen:** Better End/Nether mosses and grasses are surface rules, and their cave plants come from a code "chunk populator". Twilight Forest's Dark Tower berry bushes are placed by structure code.
- **Trees that exist but never generate:** Cluttered (Crabapple, Fluorescent Maple, Poplar, Sycamore, Willow; their saplings come from chest loot instead, see the Cluttered rows), Trail&Tales Delight (Crystal), Ghosts (Haunted), Roots (Wildwood) and Twilight Delight (Ironwood) ship tree data, but nothing places it. No recipe or loot source was found, so treat these saplings as creative/JEI-only unless a quest hands them out.
- **Sniffer digging conflict:** Trail&Tales Delight and Trails & Tales+ each replace vanilla's sniffer loot outright, so only one of their lists survives. Quark and More Sniffer Flowers add their drops on top of whichever survives. Which one wins wasn't verified. Test with `/loot give @s loot minecraft:gameplay/sniffer_digging`: lantern fruit or crystal crabapple seeds mean Trail&Tales Delight won; proteas or roses mean Trails & Tales+ won.
- **Serene Shrubbery hybrids:** placing two flowers of the same species side by side can breed a hybrid colour. Rows marked hybrid-only never generate wild.
- **Architect's Palette Twisted Sapling:** any sapling left in the Nether slowly converts into one (`warping` recipe).
- **Colorful Azaleas** has tree data for all 16 colours but no worldgen. Craft a flowering azalea + dye, then bone-meal it into the coloured tree.
- **No source found at all:** `betternether:bone_mushroom`, `regions_unexplored:glistering_wart`, and the More Sniffer Flowers corrupted grass/tall grass/wart/sapling (plus the "unknown" rows above). Check these in JEI before quest-planning around them.
