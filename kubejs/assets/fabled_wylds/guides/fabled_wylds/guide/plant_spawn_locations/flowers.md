---
navigation:
  title: Flowers
  parent: plant_spawn_locations/index.md
  position: 2
---

# Flowers

*255 entries*

## Vanilla / backports

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Allium | `minecraft:allium` | 19 biomes (Overworld) — Arid Plains, Blooming Grove, Calcite Plateau, Flowering Fields + 15 more, incl. Flower Forest, Meadow, Savanna |  |
| Azure Bluet | `minecraft:azure_bluet` | 47 biomes (Overworld) — very widespread across Dreamwoods biomes plus Flower Forest, Plains, Swamp, Taiga family, Savanna family |  |
| Blue Orchid | `minecraft:blue_orchid` | 14 biomes (Overworld) — Bayou, Blooming Grove, Elder Woods, Flooded Rainforest + 10 more, incl. Mangrove Swamp, Mushroom Fields, Swamp |  |
| Closed Eyeblossom | `minecraft:closed_eyeblossom` | Pale Garden (Overworld, rare) | **Not vanilla** — VanillaBackport's `FLOWER_PALE_GARDEN` feature, same Pale Garden biome as Pale Oak Sapling above |
| Cornflower | `minecraft:cornflower` | 20 biomes (Overworld) — Fall Snowy Grove, Fir Forest, Golden Aspen Spinney, Lush Meadow + 16 more, incl. Plains, Meadow, Flower Forest |  |
| Dandelion | `minecraft:dandelion` | 84 biomes (Overworld) — extremely widespread across nearly all Dreamwoods and vanilla land/ocean biomes | Removed from several vanilla biomes' *default* flower feature by Dreamwoods but re-added as part of Dreamwoods' own replacement flower groups in those same biomes (net effect: still present) |
| Golden Dandelion | `minecraft:golden_dandelion` | Not natural via worldgen | **Not vanilla** — added by a different backport mod, `tiny_takeover_backport-neoforge-1.21.1-1.3.2.jar`. That mod ships no `worldgen` data at all for this block; no biome placement found. Likely decorative/potted-only or tied to a non-worldgen Java mechanic not investigated here. |
| Lilac | `minecraft:lilac` | 36 biomes (Overworld) — Bayou, Blooming Grove, Boskage, Calcite Plateau + 28 more, incl. Forest, Birch Forest, Dark Forest, Taiga |  |
| Lily Of The Valley | `minecraft:lily_of_the_valley` | 30 biomes (Overworld) — Bayou, Blooming Grove, Boskage, Elder Woods + 25 more, incl. Forest, Birch Forest, Swamp |  |
| Open Eyeblossom | `minecraft:open_eyeblossom` | Pale Garden (Overworld, rare) | **Not vanilla** — VanillaBackport's `PALE_GARDEN_FLOWERS` feature, same Pale Garden biome |
| Orange Tulip | `minecraft:orange_tulip` | Azure Cove, Flooded Rainforest, Jungle Bushland, Jungle Shore, Lush Meadow, Roofed Tropical Forest (Dreamwoods), Deep Dark, Desert, Dripstone Caves, Flower Forest, Jungle, Sparse Jungle, Sunflower Plains (Overworld) |  |
| Oxeye Daisy | `minecraft:oxeye_daisy` | 40 biomes (Overworld) — Alpine Fields, Arid Plains, Autumnal Hills, Autumnal Wood + 36 more, incl. Plains, Meadow, Savanna |  |
| Peony | `minecraft:peony` | 22 biomes (Overworld) — Autumnal Wood, Bayou, Blooming Grove, Boskage + 16 more, incl. Forest, Birch Forest, Dark Forest |  |
| Pink Tulip | `minecraft:pink_tulip` | 21 biomes (Overworld) — Arid Plains, Bayou, Blooming Grove, Calcite Plateau + 16 more, incl. Flower Forest, Savanna, Sunflower Plains |  |
| Poppy | `minecraft:poppy` | 76 biomes (Overworld) — extremely widespread across nearly all Dreamwoods and vanilla land/ocean biomes | Same Dreamwoods remove-and-replace pattern as Dandelion |
| Red Tulip | `minecraft:red_tulip` | Azure Cove, Flooded Rainforest, Jungle Bushland, Jungle Shore, Roofed Tropical Forest (Dreamwoods), Deep Dark, Desert, Dripstone Caves, Flower Forest, Jungle, Mushroom Fields, Sparse Jungle, Sunflower Plains (Overworld) |  |
| Rose Bush | `minecraft:rose_bush` | 28 biomes (Overworld) — Autumnal Hills, Autumnal Wood, Bayou, Blooming Grove + 24 more, incl. Forest, Birch Forest, Dark Forest |  |
| Sunflower | `minecraft:sunflower` | Blooming Grove (Dreamwoods), Sunflower Plains (Overworld) |  |
| Torchflower | `minecraft:torchflower` | Elder Woods, Thaumic Grove, Twilight Wetlands (Dreamwoods) (Overworld) | Not a vanilla meadow feature in this pack — Dreamwoods explicitly added wild Torchflower to these 3 custom biomes; vanilla's own mechanic (Sniffer digging up seeds) still applies separately |
| White Tulip | `minecraft:white_tulip` | 24 biomes (Overworld) — Azure Cove, Bayou, Blooming Grove, Calcite Plateau + 20 more, incl. Flower Forest, Mangrove Swamp, Sunflower Plains |  |
| Wildflowers | `minecraft:wildflowers` | Birch Forest, Old Growth Birch Forest (regular); Meadow (dense/"noise-based" variant) (Overworld) | **Not vanilla** — VanillaBackport "Spring to Life" feature, config-enabled (`wildflowers = true`). Not found in any Dreamwoods biome (Dreamwoods biomes aren't tagged into the vanilla biome tags VanillaBackport keys off). |
| Wither Rose | `minecraft:wither_rose` | Not natural via worldgen | Well-established vanilla mechanic: only appears when a mob dies from the Wither's effect (or from a Wither/Wither Skeleton's aura), never placed by biome decoration |

## Autumnity

| Item | ID | Where it spawns / how to get it | Notes |
| ------------- | ------------------------- | ---------------------------------------------- | ------------------------------------------------------------ |
| Autumn Crocus | `autumnity:autumn_crocus` | Maple Forest and Pumpkin Fields (Autumnity's own Overworld biomes) | Placed via `flower_maple_forest` alongside vanilla rose bush; Pumpkin Fields' `flower_pumpkin_fields` mixes it with oxeye daisy and cornflower |
| Dahlia | `autumnity:dahlia` | Maple Forest (Autumnity's own Overworld biome) | Uses the same `flower_maple_forest` feature as Autumn Crocus; each patch is one or the other. Rarity 1/7. Tall flower. |
| Black Dahlia | `autumnity:black_dahlia` | **Not natural worldgen.** Only found planted at Maple Huts, the Autumnity structure in Maple Forest and Pumpkin Fields (`#autumnity:is_autumnal`). | No recipe or loot source anywhere in the pack. Break the hut's planted ones; they drop themselves. |

## Better End

| Item | ID | Where it spawns / how to get it | Notes |
| --------------- | --------------------------- | -------------------------------------- | ----- |
| Tenanea Flowers | `betterend:tenanea_flowers` | Blossoming Spires, Flower Islets (End) |  |

## Corail Tombstone

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Thorn Veil | `tombstone:thornveil` | **Not natural worldgen.** Only during Tombstone's Spring Bloom event, which runs 10–31 March in real-world time (date read at server start; `allow_spring_bloom = true`). At midnight, or when players wake from sleeping, 0–2 Thorn Veils try to sprout within 2 blocks of each loaded **Decorative Grave**. | Decorative Graves are player-placed; the worldgen Abandoned Graves don't count. Outside March there's no source at all. Used in Grave Guardian Spring Bloom trades and to brew the Earthly Garden potion. Drops itself. |

## Delicate Dyes

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------- | -------------------------------- | ---------------------------------------------------------------------------------------------- | ----- |
| Goob Blossom | `delicate_dyes:goob_blossom` | **Natural.** `minecraft:swamp` only, Overworld. |  |
| Peach Bellflower | `delicate_dyes:peach_bellflower` | **Natural.** `#minecraft:is_savanna` (all savanna biomes), Overworld. |  |
| Rose | `delicate_dyes:rose` | **Natural.** `#minecraft:is_forest` (all forest biomes), Overworld, `vegetal_decoration` step. |  |

## Delight o' Flight

| Item | ID | Where it spawns / how to get it | Notes |
| ------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Lotus Flower | `delighto_flight:lotus_flower` | Swamp biomes (mod's own JEI tooltip: "commonly found as a wild plant in the ponds of all swamps"), Overworld | Drops lotus seeds when broken; part of the Wild Lotus patch. |

## Dreamwoods

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| African Gladiolus | `dreamwoods:african_gladiolus` | Savanna Grove, Savanna Plateau*, Savanna*, Windswept Savanna* (Overworld) |  |
| Aloe | `dreamwoods:aloe` | Arid Plains, Desert* (Overworld) |  |
| Amaryllis | `dreamwoods:amaryllis` | Bamboo Jungle*, Jungle Bushland, Sparse Jungle* (Overworld) |  |
| Anemone | `dreamwoods:anemone` | Autumnal Hills, Autumnal Wood, Calcite Plateau, Fir Forest, Poplar Grove, Poplar Slopes, Snowy Pinelands, Thermal Springs, Wet Larch Forest (Overworld) |  |
| Anthurium | `dreamwoods:anthurium` | Flooded Rainforest, Jungle*, Roofed Tropical Forest (Overworld) |  |
| Black Canna | `dreamwoods:black_canna` | Flooded Rainforest, Jungle* (Overworld) |  |
| Black Iris | `dreamwoods:black_iris` | Dark Forest*, Grim Woods, Temperate Hemlock Rainforest (Overworld) |  |
| Black Rose Bush | `dreamwoods:black_rose_bush` | Dark Forest*, Grim Woods, Ruby Maple Forest (Overworld) |  |
| Blue Iris | `dreamwoods:blue_iris` | Seasonal Taiga, Spruce Lowlands (Overworld) |  |
| Blue Lupine | `dreamwoods:blue_lupine` | Alpine Fields (Overworld) |  |
| Blue Rose Bush | `dreamwoods:blue_rose_bush` | Thaumic Grove (Overworld) |  |
| Bluebells | `dreamwoods:bluebells` | Fir Forest (Overworld) |  |
| Bromelia | `dreamwoods:bromelia` | Flooded Rainforest, Jungle* (Overworld) |  |
| Brugmansia Flower | `dreamwoods:brugmansia_flower` | Jungle*, Sparse Jungle* (Overworld) | Grown into a Brugmansia Sapling by crafting with a jungle sapling |
| Calendula | `dreamwoods:calendula` | Autumnal Wood, Fall Fruitfull Grove, Forest*, Lush Coniferous Forest, Plains*, Prairie, Redwood Forest, Seasonal Grove (Overworld) |  |
| Camomile | `dreamwoods:camomile` | Flowering Fields (Overworld) |  |
| Chickweed | `dreamwoods:chickweed` | Grim Woods, Old Growth Swampland, Swamp* (Overworld) |  |
| Clover | `dreamwoods:clover` | Poplar Fields (Overworld) |  |
| Crocus | `dreamwoods:crocus` | Boskage, Poplar Slopes, Thermal Springs (Overworld) |  |
| Dahlia | `dreamwoods:dahlia` | Autumnal Wood, Fall Fruitfull Grove, Redwood Forest, Seasonal Grove (Overworld) |  |
| Daisy | `dreamwoods:daisy` | Lush Coniferous Forest, Plains*, Redwood Forest, Spinney (Overworld) |  |
| Eldertwine Flower | `dreamwoods:eldertwine_flower` | Elder Woods (Overworld) |  |
| Emberfall Blossom | `dreamwoods:emberfall_blossom` | Dark Forest* (Overworld) |  |
| Emperor Lily | `dreamwoods:emperor_lily` | Morass (Overworld) | Aquatic |
| Fairy Raindrop | `dreamwoods:fairy_raindrop` | Twilight Wetlands (Overworld) |  |
| Fireweed | `dreamwoods:fireweed` | Lush Grassland (Overworld) |  |
| Florivyne | `dreamwoods:florivyne` | Fairy Garden (Overworld) | Climbing vine decoration on Giant Conifer trees (5% chance per trunk) |
| Foxglove | `dreamwoods:foxglove` | Dark Forest*, Elder Woods, Temperate Hemlock Rainforest, Thaumic Grove (Overworld) |  |
| Gagea | `dreamwoods:gagea` | Birch Forest*, Dark Forest*, Forest*, Golden Aspen Spinney, Northern Swamp, Old Growth Birch Forest*, Temperate Hemlock Rainforest, Weeping Grove, Wet Larch Forest (Overworld) |  |
| Gentian | `dreamwoods:gentian` | unknown — no worldgen, loot (other than itself), recipe or code source found in the jar |  |
| Giant Lilypad Pink Flower | `dreamwoods:giant_lilypad_pink_flower` | Not natural — crafted from a Giant Lilypad with Pink Flower (which generates in Flooded Rainforest, Jungle*, Roofed Tropical Forest) |  |
| Giant Lilypad White Flower | `dreamwoods:giant_lilypad_white_flower` | Not natural — crafted from a Giant Lilypad with White Flower (which generates in Flooded Rainforest, Jungle*, Roofed Tropical Forest) |  |
| Giant Lilypad With Pink Flower | `dreamwoods:giant_lilypad_with_pink_flower` | Flooded Rainforest, Jungle*, Roofed Tropical Forest (Overworld) | Aquatic |
| Giant Lilypad With White Flower | `dreamwoods:giant_lilypad_with_white_flower` | Flooded Rainforest, Jungle*, Roofed Tropical Forest (Overworld) | Aquatic |
| Green Canna | `dreamwoods:green_canna` | Flooded Rainforest, Jungle*, Sparse Jungle* (Overworld) |  |
| Ground Lily Pink | `dreamwoods:ground_lily_pink` | Arid Plains, Savanna Grove, Savanna Plateau*, Savanna*, Windswept Savanna* (Overworld) |  |
| Ground Lily White | `dreamwoods:ground_lily_white` | Arid Plains, Savanna Grove, Savanna Plateau*, Savanna*, Windswept Savanna* (Overworld) |  |
| Heather Pink | `dreamwoods:heather_pink` | Moor, Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Spruce Slopes, Taiga* (Overworld) |  |
| Heather Red | `dreamwoods:heather_red` | Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Ruby Maple Forest, Seasonal Taiga, Spruce Slopes, Taiga* (Overworld) |  |
| Heather White | `dreamwoods:heather_white` | Autumnal Hills, Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Snowy Taiga*, Spruce Slopes, Taiga*, Wet Larch Forest (Overworld) |  |
| Hollyhock Black | `dreamwoods:hollyhock_black` | Dark Forest*, Grim Woods, Lush Coniferous Forest (Overworld) |  |
| Hollyhock Lilac | `dreamwoods:hollyhock_lilac` | Elder Woods (Overworld) |  |
| Hollyhock Peach | `dreamwoods:hollyhock_peach` | Lush Coniferous Forest, Redwood Forest, Seasonal Grove (Overworld) |  |
| Hollyhock Pink | `dreamwoods:hollyhock_pink` | Blooming Grove, Cherry Grove*, Forest*, Lush Coniferous Forest, Poplar Grove, Thaumic Grove (Overworld) |  |
| Hollyhock White | `dreamwoods:hollyhock_white` | Autumnal Wood, Birch Forest*, Golden Aspen Spinney, Lush Coniferous Forest, Old Growth Birch Forest*, Redwood Forest, Temperate Hemlock Rainforest (Overworld) |  |
| Hyacinthus Pink | `dreamwoods:hyacinthus_pink` | Blooming Grove, Cherry Grove* (Overworld) |  |
| Hyacinthus White | `dreamwoods:hyacinthus_white` | Blooming Grove, Cherry Grove* (Overworld) |  |
| Hybiscus Blossom | `dreamwoods:hybiscus_blossom` | Thaumic Grove (Overworld) |  |
| Ice Orchid | `dreamwoods:ice_orchid` | Ice Grove (Overworld) |  |
| Iceter | `dreamwoods:iceter` | Snowy Pinelands (Overworld) |  |
| Icy Lilac | `dreamwoods:icy_lilac` | Ice Grove (Overworld) |  |
| Icy Pink Tulip | `dreamwoods:icy_pink_tulip` | Ice Grove (Overworld) |  |
| Icy Red Tulip | `dreamwoods:icy_red_tulip` | Ice Grove (Overworld) |  |
| Icy Rose Bush | `dreamwoods:icy_rose_bush` | Ice Grove (Overworld) |  |
| Icy White Tulip | `dreamwoods:icy_white_tulip` | Ice Grove (Overworld) |  |
| Icy Wildflowers | `dreamwoods:icy_wildflowers` | Ice Grove (Overworld) |  |
| Ipheion Blue | `dreamwoods:ipheion_blue` | Fairy Garden (Overworld) |  |
| Ipheion Pink | `dreamwoods:ipheion_pink` | Fairy Garden (Overworld) |  |
| Ipheion White | `dreamwoods:ipheion_white` | Fairy Garden (Overworld) |  |
| Jade Vine | `dreamwoods:jade_vine` | Flooded Rainforest, Jungle*, Roofed Tropical Forest (Overworld) | Climbing vine, grown on jungle-style trees |
| Jade Vine Red | `dreamwoods:jade_vine_red` | Lush Coniferous Forest (Overworld) |  |
| Lady Slipper | `dreamwoods:lady_slipper` | Dark Forest*, Elder Woods, Northern Swamp, Old Growth Swampland, Swamp*, Temperate Hemlock Rainforest (Overworld) |  |
| Lavender | `dreamwoods:lavender` | Flowering Fields (Overworld) |  |
| Lily | `dreamwoods:lily` | Calcite Plateau, Lush Coniferous Forest, Poplar Grove (Overworld) |  |
| Marsh Marigold | `dreamwoods:marsh_marigold` | Grim Woods, Northern Swamp, Old Growth Swampland, Swamp*, Temperate Hemlock Rainforest (Overworld) |  |
| Midnight Trillium | `dreamwoods:midnight_trillium` | Twilight Wetlands (Overworld) |  |
| Morning Glory | `dreamwoods:morning_glory` | Birch Forest*, Elder Woods, Forest*, Golden Aspen Spinney, Old Growth Birch Forest*, Weeping Grove (Overworld) |  |
| Night Blossom | `dreamwoods:night_blossom` | Twilight Wetlands (Overworld) |  |
| Orchid Black | `dreamwoods:orchid_black` | Flooded Rainforest, Roofed Tropical Forest (Overworld) |  |
| Orchid Pink | `dreamwoods:orchid_pink` | Flooded Rainforest, Jungle* (Overworld) |  |
| Orchid Red | `dreamwoods:orchid_red` | Jungle*, Roofed Tropical Forest, Sparse Jungle* (Overworld) |  |
| Orchid White | `dreamwoods:orchid_white` | Flooded Rainforest, Jungle*, Sparse Jungle* (Overworld) |  |
| Orchid Yellow | `dreamwoods:orchid_yellow` | Roofed Tropical Forest, Sparse Jungle* (Overworld) |  |
| Parrot Flower | `dreamwoods:parrot_flower` | Jungle* (Overworld) |  |
| Peacock Flower Pink | `dreamwoods:peacock_flower_pink` | Flooded Rainforest, Lush Coniferous Forest (Overworld) |  |
| Peacock Flower Red | `dreamwoods:peacock_flower_red` | Flooded Rainforest, Lush Coniferous Forest (Overworld) |  |
| Periwinkle | `dreamwoods:periwinkle` | Thaumic Grove (Overworld) |  |
| Pink Clematis | `dreamwoods:pink_clematis` | Blooming Grove (Overworld) |  |
| Pink Clover | `dreamwoods:pink_clover` | Poplar Fields (Overworld) |  |
| Purple Iris | `dreamwoods:purple_iris` | Thaumic Grove, Twilight Wetlands (Overworld) |  |
| Purple Rose Bush | `dreamwoods:purple_rose_bush` | Twilight Wetlands (Overworld) |  |
| Red Wildflowers | `dreamwoods:red_wildflowers` | Windswept Forest*, Windswept Hills* (Overworld) |  |
| River Lily | `dreamwoods:river_lily` | Savanna Grove, Savanna Plateau*, Savanna*, Windswept Savanna* (Overworld) |  |
| Scilla | `dreamwoods:scilla` | Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Ruby Maple Forest, Snowy Pinelands, Snowy Taiga*, Taiga* (Overworld) |  |
| Swamp Moonpuff | `dreamwoods:swamp_moonpuff` | Old Growth Swampland (Overworld) |  |
| Tansy | `dreamwoods:tansy` | Lush Grassland (Overworld) |  |
| Veronica | `dreamwoods:veronica` | Snowy Pinelands, Thaumic Grove (Overworld) |  |
| Water Hyacinth | `dreamwoods:water_hyacinth` | Bamboo Jungle*, Blooming Grove, Elder Woods, Mushroom Fields*, Redwood Forest, Thaumic Grove, Twilight Wetlands (Overworld) | Aquatic |
| Water Poppy | `dreamwoods:water_poppy` | Bayou, Mangrove Swamp* (Overworld) | Aquatic |
| White Comet Flower | `dreamwoods:white_comet_flower` | Dark Forest*, Elder Woods, Forest*, Grim Woods, Temperate Hemlock Rainforest, Weeping Grove (Overworld) |  |
| White Rose Bush | `dreamwoods:white_rose_bush` | Autumnal Wood, Elder Woods, Fir Forest, Forest*, Thaumic Grove (Overworld) |  |
| White Wildflowers | `dreamwoods:white_wildflowers` | Blooming Grove, Elder Woods (Overworld) |  |
| Yellow Wildflowers | `dreamwoods:yellow_wildflowers` | Bayou, Flooded Rainforest, Grim Woods, Mangrove Swamp*, Morass, Northern Swamp, Old Growth Swampland, Swamp*, Temperate Hemlock Rainforest, Weeping Grove, Wet Larch Forest (Overworld) |  |
| Chestnut Flowers | `dreamwoods:chestnut_flowers` | Forest* (Overworld) | Not a standalone flower. Sits on top of Chestnut tree leaves (`attached_to_leaves` decorator, 25%). Drops itself. Also a 10% drop from a Chestnut Sapling in a Botany Pot (pack loot). |
| Giant Hydrangea Flowers | `dreamwoods:hydrangea_flowers` | Fairy Garden (Overworld) | Leaf-type block placed on top of the giant Hydrangea trees. Drops itself. Also a 10% drop from a Hydrangea Blue Sapling in a Botany Pot (pack loot). |
| Karagana Flowers | `dreamwoods:karagana_flowers` | Savanna Grove, Savanna Plateau*, Savanna* (Overworld) | Hangs under Karagana tree leaves (25%). The Karagana bushes in Boskage have no flowers. Drops itself. Also a 10% drop from a Karagana Sapling in a Botany Pot (pack loot). |
| Medinilla Flowers | `dreamwoods:medinilla_flowers` | Fairy Garden (Overworld) | Hangs under Medinilla tree leaves (25%). Drops itself. Also a 10% drop from a Medinilla Sapling in a Botany Pot (pack loot). |
| Wisteria Flowers | `dreamwoods:wisteria_flowers` | Flowering Fields, Lush Grassland (Overworld) | Hangs under Wisteria tree leaves (35%). Drops itself. Also a 10% drop from a Wisteria Sapling in a Botany Pot (pack loot). |

## Enchanted

| Item | ID | Where it spawns / how to get it | Notes |
| ----------- | ----------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blood Poppy | `enchanted:blood_poppy` | **Not natural worldgen — Mutandis Extremis only** | Mutates a red or brown mushroom, requires a nearby `minecraft:sculk_shrieker` (Deep Dark/Ancient City) and the Extremis-tier kettle, weight 10. |

## Environmental

| Item | ID | Where it spawns / how to get it | Notes |
| ---------------------------------------------------- | ---------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------- |
| Bird of Paradise | `environmental:bird_of_paradise` | Jungle (`#minecraft:is_jungle`) | Also Atmospheric's Rainforest tag if present |
| Blue/Pink/Purple/White Delphinium | `environmental:*_delphinium` | Flower Forest | `patch_delphiniums`, 4-way random patch |
| Bluebell | `environmental:bluebell` | Dark Forest |  |
| Cartwheel | `environmental:cartwheel` | All Overworld biomes (`#minecraft:is_overworld`) | Rare — no biome restriction beyond dimension |
| Dianthus | `environmental:dianthus` | Marsh (Environmental's own biome) | `flower_dianthus` |
| Magenta/Orange/Pink/Purple/Red/White/Yellow Hibiscus | `environmental:*_hibiscus` | Jungle | Custom code feature `environmental:hibiscus_bush`; colour chosen at runtime |
| Red Lotus Flower | `environmental:red_lotus_flower` | Blossom Woods |  |
| Tasselflower | `environmental:tasselflower` | All Savanna-family biomes (`#minecraft:is_savanna`) |  |
| Violet | `environmental:violet` | All Taiga-family biomes |  |
| White Lotus Flower | `environmental:white_lotus_flower` | Blossom Valleys |  |

## Fintastic

| Item | ID | Where it spawns / how to get it | Notes |
| ------------ | ------------------------ | ------------------------------- | ----------------------------------------------------------------------- |
| Lotus Flower | `fintastic:lotus_flower` | Same as Lotus | Shares the same lotus cluster feature/placement as Lotus and Lotus Pad. |

## Hearth and Harvest

| Item | ID | Where it spawns / how to get it | Notes |
| -------------- | --------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Blue Mum | `hearthandharvest:blue_mum` | Plains, Forest, Flower Forest, Meadow (only 4 biomes, no tag needed). Rarity 1/120. | All 8 mum colors share 28 two-color weighted patch features (every unordered color pair once); each color appears in 7 of the 28. |
| Light Blue Mum | `hearthandharvest:light_blue_mum` | Same as Blue Mum |  |
| Orange Mum | `hearthandharvest:orange_mum` | Same as Blue Mum |  |
| Pink Mum | `hearthandharvest:pink_mum` | Same as Blue Mum |  |
| Purple Mum | `hearthandharvest:purple_mum` | Same as Blue Mum |  |
| Red Mum | `hearthandharvest:red_mum` | Same as Blue Mum |  |
| White Mum | `hearthandharvest:white_mum` | Same as Blue Mum |  |
| Yellow Mum | `hearthandharvest:yellow_mum` | Same as Blue Mum |  |

## HerbalBrews

| Item | ID | Where it spawns / how to get it | Notes |
| -------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Hibiscus | `herbalbrews:hibiscus` | `#minecraft:is_jungle` (Bamboo Jungle, Jungle, Sparse Jungle), Overworld. Rarity 1/33. | Drops hibiscus or tea blossom item, or itself. |
| Lavender | `herbalbrews:lavender` | `#minecraft:is_mountain` = Meadow, Frozen Peaks, Jagged Peaks, Stony Peaks, Snowy Slopes, Cherry Grove (exactly these 6). Rarity 1/33. | Drops lavender/lavender blossom/tea blossom, or itself. |

## Hexalia

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aegiflora | `hexalia:aegiflora` | **Not natural — Ritual Table craft only** | No placed_feature/biome_modifier anywhere. Degrades to Withered Aegiflora after absorbing 3 explosions, then dies. |
| Astrylis | `hexalia:astrylis` | **Not natural — Ritual Table craft only** | No placed_feature/biome_modifier. |
| Begonia | `hexalia:begonia` | Wild worldgen — Plains, Sunflower Plains, Overworld | `#hexalia:has_decorative_flowers` + `add_begonia` (vegetal_decoration, rarity 1/4). |
| Celestial Bloom | `hexalia:celestial_bloom` | Wild worldgen — Meadow, Flower Forest, Birch Forest, Old Growth Birch Forest, Overworld | Also a Mutandis-bridge instant-swap target: any vanilla tulip → celestial_bloom. |
| Dahlia | `hexalia:dahlia` | Wild worldgen — Meadow, Flower Forest, Birch Forest, Old Growth Birch Forest, Overworld |  |
| Grimshade | `hexalia:grimshade` | **Not natural — Ritual Table craft only (needs a Wither Rose)** | No placed_feature/biome_modifier. |
| Lavender | `hexalia:lavender` | Wild worldgen — Taiga, Old Growth Spruce Taiga, Snowy Taiga, Snowy Plains, Overworld |  |
| Lotus Flower | `hexalia:lotus_flower` | Wild worldgen — Swamp, Mangrove Swamp, Overworld | Also a Mutandis-bridge target: lily_pad → lotus_flower. |
| Lourdes | `hexalia:lourdes` | **Not natural — Ritual Table craft only** | No placed_feature/biome_modifier. |
| Morphora | `hexalia:morphora` | **Not natural — Ritual Table craft only** | No placed_feature/biome_modifier. |
| Nautilite | `hexalia:nautilite` | **Not natural — Ritual Table craft only** | No placed_feature/biome_modifier. |
| Nightshade Bush | `hexalia:nightshade_bush` | Wild worldgen — Dark Forest, Overworld |  |
| Spirit Bloom | `hexalia:spirit_bloom` | Wild worldgen — Swamp, Mangrove Swamp, Overworld | Also a Mutandis-bridge target: blue_orchid → spirit_bloom. |
| Windsong | `hexalia:windsong` | **Not natural — Ritual Table craft only** | No placed_feature/biome_modifier. |
| Witchweed | `hexalia:witchweed` | Wild worldgen — Meadow, Flower Forest, Birch Forest, Old Growth Birch Forest, Overworld | Also a Mutandis-bridge target: azure_bluet → witchweed. |
| Withered Aegiflora | `hexalia:withered_aegiflora` | **Not natural — decay stage of Aegiflora only** | Reached only when Aegiflora absorbs explosion charges. |
| Withered Celestial Bloom | `hexalia:withered_celestial_bloom` | **Not natural — decay stage of Celestial Bloom via Celestial Infusion** | Confirmed absent from the full placed_feature listing; each Ritual Brazier infusion degrades a captured bloom one step (Celestial Bloom → Withered → Dead Bush). |
| Cottonwood Catkin | `hexalia:cottonwood_catkin` | Swamp and Mangrove Swamp, plus every `#c:is_swamp` biome, all Overworld. Modded members: Dreamwoods' Bayou, Flooded Rainforest, Morass, Northern Swamp, Old Growth Swampland, Tundra and Weeping Grove; Regions Unexplored's Bayou, Old Growth Bayou, Fen, Fungal Fen and Marsh; Environmental's Marsh; Wetland Whimsy's Marsh. | Hangs under Cottonwood tree leaves, 3–4 per tree. The tree is rarity 1/25 and grows on dry land only. Drops itself. A Pestle & Mortar turns it into 2 String. The existing Cottonwood Sapling row lists only Swamp and Mangrove Swamp, but the tree uses this same tag. |

## Hollowmarch

| Item | ID | Where it spawns / how to get it | Notes |
| ----------- | ------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desert Lily | `hollowmarch:desert_lily` | #c:is_desert (all desert-type biomes), Overworld | Not a standalone vegetal_decoration feature — decorates the interiors of Hollowmarch's desert ruin structures (Desert Obelisk, Palm Haven, Sultan's Bazaar), placed via structure NBT. Exact in-NBT placement not independently verified (binary file). |

## Meadow

| Item | ID | Where it spawns / how to get it | Notes |
| ------------ | --------------------- | ------------------------------- | -------------------- |
| Alpine Poppy | `meadow:alpine_poppy` | Meadow | `flower_field_patch` |
| Delphinium | `meadow:delphinium` | Meadow |  |
| Enzian | `meadow:enzian` | Meadow |  |
| Fire Lily | `meadow:fire_lily` | Meadow |  |
| Saxifrage | `meadow:saxifrage` | Meadow |  |

## More Sniffer Flowers

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Torchewflower | `moresnifferflowers:torchewflower` | Not natural worldgen — the corrupted counterpart of Torchflower/Torchflower Aflame, per the mod's hardcoded `Corruptable.HARDCODED_BLOCK` map; appears when a Torchflower is caught by the Corruption spread near a Vivicus/Bobling source. |  |
| Torchflower (Aflame) | `moresnifferflowers:torchflower_aflame` | Not separately natural — a burning-state variant that any fully-grown vanilla Torchflower can spontaneously enter in direct sunlight, per this mod's `torchflower_conversion` config option (default: **true**). The base Torchflower itself has no wild worldgen spawn — it only comes from planting vanilla Torchflower Seeds (themselves Sniffer-dug). | Lang key displays simply as "Torchflower". |

## Mystic's Biomes

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------------ | ------------------------------------------------------- | --------------------------------- | ----------------------- |
| Aster | `mysticsbiomes:aster` | Autumnal Grove (replaces Taiga) |  |
| Desert Lily | `mysticsbiomes:desert_lily` | Lush Oasis |  |
| Lavender / Tall Lavender | `mysticsbiomes:lavender`, `mysticsbiomes:tall_lavender` | Lavender Meadow (replaces Meadow) |  |
| Milkweed | `mysticsbiomes:milkweed` | Lagoon |  |
| Saguaro Blossom | `mysticsbiomes:saguaro_blossom` | Lush Oasis | Grows on Saguaro Cactus |
| Sea Thrift | `mysticsbiomes:sea_thrift` | Lagoon |  |
| Wildflower | `mysticsbiomes:wildflower` | Lush Oasis |  |

## Regions Unexplored

| Item | ID | Where it spawns / how to get it | Notes |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Alpha Dandelion / Alpha Rose | `regions_unexplored:alpha_dandelion`, `regions_unexplored:alpha_rose` | Alpha Grove | Dedicated single-item patches |
| Aster | `regions_unexplored:aster` | Wisteria Grove and its variant biomes (Mauve Hills, Rocky Meadow) |  |
| Black/Blue/Brown/Cyan/Gray/Green/Light Blue/Light Gray/Lime/Magenta/Orange/Pink/Purple/Red/White/Yellow Snowbelle | `regions_unexplored:*_snowbelle` | White: Cold Boreal Taiga, Cold Deciduous Forest (natural). All other 15 colours: **Not natural** — crafted by combining any Snowbelle with the matching dye | Recipe `<color>_snowbelle` = dye + `#regions_unexplored:snowbelle` tag |
| Bleeding Heart | `regions_unexplored:bleeding_heart` | Flower Fields, Snowy Flowers pool (Frozen Pine Taiga/Frozen Tundra/Icy Heights/Spires) |  |
| Blue/Pink/Purple/Red/Yellow Lupine | `regions_unexplored:*_lupine` | Clover Plains |  |
| Corpse Flower | `regions_unexplored:corpse_flower` | Ancient Delta (Overworld cave biome, replaces Dripstone Caves) |  |
| Daisy | `regions_unexplored:daisy` | Widespread: Boreal/Cold Boreal/Old Growth/Old Growth Golden Boreal Taiga, Golden Boreal Taiga, Pine Taiga, Chalk Cliffs, Highland Fields | 8 biomes |
| Day Lily | `regions_unexplored:day_lily` | Magnolia Woodland |  |
| Felicia Daisy | `regions_unexplored:felicia_daisy` | Same Taiga-family set (via `azure_daisy`) + Highland Fields + Flower Fields |  |
| Fireweed | `regions_unexplored:fireweed` | Bamboo Forest, Wisteria Grove, Flower Fields (mixed pool) |  |
| Glistering Bloom | `regions_unexplored:glistering_bloom` | Glistering Meadow |  |
| Hibiscus | `regions_unexplored:hibiscus` | Rainforest, Sparse Rainforest, Tropics |  |
| Hyacinth Bloom / Hyacinth Flowers / Tall Hyacinth Stock | `regions_unexplored:hyacinth_*` | Hyacinth Deeps (replaces Deep Frozen Ocean, wt 50) | Special aquatic feature set |
| Hyssop | `regions_unexplored:hyssop` | Towering Cliffs | Distinct from "Cave Hyssop" which uses a different item |
| Mycotoxic Daisy | `regions_unexplored:mycotoxic_daisy` | Mycotoxic Undergrowth (Nether, replaces Nether Wastes) |  |
| Orange Coneflower | `regions_unexplored:orange_coneflower` | Silver Birch Forest (replaces Old Growth Birch Forest, wt 50) |  |
| Poppy Bush | `regions_unexplored:poppy_bush` | Poppy Fields; also Prairie/Barley Fields (`prairie_flowers`) and Flower Fields (mixed pool) |  |
| Purple Coneflower | `regions_unexplored:purple_coneflower` | Temperate Grove, Windswept Maple Forest |  |
| Salmon Poppy / Salmon Poppy Bush | `regions_unexplored:salmon_poppy*` | Poppy Fields (replaces Sunflower Plains/Flower Forest, wt 70) | Also Salmon Poppy Bush in Flower Fields mixed pool |
| Tsubaki | `regions_unexplored:tsubaki` | Magnolia Woodland | Also low-chance in Flower Fields |
| Waratah | `regions_unexplored:waratah` | Eucalyptus Forest | Also low-chance in Flower Fields' mixed pool |
| White/Black/Blue/Cyan/... Trillium — kept item is White Trillium & Wilting Trillium | `regions_unexplored:white_trillium` | Autumnal Maple Forest, Flower Fields (mixed pool) |  |
| Wilting Trillium | `regions_unexplored:wilting_trillium` | Ashen Woodland |  |
| Blue Magnolia Flowers | `regions_unexplored:blue_magnolia_flowers` | Rocky Reef (Overworld, replaces Warm Ocean, wt 50) | Grows on walls and ceilings like glow lichen, on stone, stone grass, jungle logs and palm logs. Needs shears to collect. Not placed in Magnolia Woodland or Willow Forest. Also crafted: 3 Blue Magnolia Leaves make 6. |
| Pink Magnolia Flowers | `regions_unexplored:pink_magnolia_flowers` | Rocky Reef (Overworld, replaces Warm Ocean, wt 50) | Same feature as Blue. Needs shears. Also crafted: 3 Pink Magnolia Leaves (Magnolia Woodland) make 6. |
| White Magnolia Flowers | `regions_unexplored:white_magnolia_flowers` | Rocky Reef (Overworld, replaces Warm Ocean, wt 50) | Same feature as Blue. Needs shears. Also crafted: 3 White Magnolia Leaves (Magnolia Woodland) make 6. |
| Cave Hyssop | `regions_unexplored:cave_hyssop` | Prismachasm (Overworld cave biome, special placement) | Not the same item as Hyssop. |
| Cobalt Earlight | `regions_unexplored:cobalt_earlight` | Blackstone Basin (Nether, replaces Crimson Forest, wt 60) | Also comes from the Cobalt Nylium bonemeal feature. |

## Ribbits

| Item | ID | Where it spawns / how to get it | Notes |
| ----------- | --------------------- | ------------------------------- | ------------------------------- |
| Swamp Daisy | `ribbits:swamp_daisy` | Same as Lush Lily Pad | Same mechanism, same structure. |

## Roots

| Item | ID | Where it spawns / how to get it | Notes |
| ---------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Stonepetal | `roots:stonepetal` | Overworld — any biome. | No kubejs override found for the `has_stonepetals` tag, so it's the full unmodified Overworld spread. |

## Serene Shrubbery

| Item | ID | Where it spawns / how to get it | Notes |
| ----------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Blanketflower | `serene_shrubbery:blanketflower_1_flower` | **Natural.** `beach`, `savanna`, `savanna_plateau`, `windswept_savanna`. Overworld. |  |
| Blue Frost Pansies | `serene_shrubbery:blue_frost_pansies` | Not natural — hybrid color, obtained only by breeding two wild-color Pansies of the same species adjacent to each other (the mod's Animal-Crossing-style breeding mechanic). |  |
| Blue Hydrangea | `serene_shrubbery:hydrangea` | **Natural.** `bamboo_jungle`, `beach`, `flower_forest`, `river`. Overworld. | Item id is unprefixed `hydrangea` for the blue variant. |
| Blue Liverwort | `serene_shrubbery:blue_liverwort` | **Natural.** `birch_forest`, `flower_forest`, `forest`, `meadow`, `old_growth_birch_forest`. Overworld. |  |
| Candy Mountain Foxglove | `serene_shrubbery:candy_mountain_foxglove` | Not natural — hybrid-only (breeding mechanic). |  |
| Double Blanketflower | `serene_shrubbery:blanketflower_double` | **Natural.** Same 4 biomes as Blanketflower. |  |
| Fireweed | `serene_shrubbery:fireweed` | **Natural.** `cherry_grove`, `flower_forest`, `forest`, `meadow`, `plains`. Overworld. |  |
| Golden Lupine | `serene_shrubbery:golden_lupine` | Not natural — hybrid-only (breeding mechanic). |  |
| Green Hydrangea | `serene_shrubbery:green_hydrangea` | Not natural — hybrid-only (breeding mechanic). |  |
| Halloween Foxglove | `serene_shrubbery:halloween_foxglove` | Not natural — hybrid-only; part of the seasonal "Halloween" palette. |  |
| Halloween Hydrangea | `serene_shrubbery:halloween_hydrangea` | Not natural — hybrid-only; Halloween palette. |  |
| Halloween Pansies | `serene_shrubbery:halloween_pansies` | Not natural — hybrid-only; Halloween palette. |  |
| Indigo Butterfly Bush | `serene_shrubbery:indigo_butterfly_bush` | **Natural.** `flower_forest`, `meadow`, `windswept_hills`, `snowy_plains`. Overworld. |  |
| Lavender Foxglove | `serene_shrubbery:lavender_foxglove` | Not natural — hybrid-only (breeding mechanic). |  |
| Manhattan Lights Lupine | `serene_shrubbery:manhattan_lights_lupine` | Not natural — hybrid-only (breeding mechanic). |  |
| Orange Crown Cactus | `serene_shrubbery:orange_crown_cactus` | **Natural.** `badlands`, `desert`, `eroded_badlands`, `savanna`, `savanna_plateau`, `windswept_savanna`, `wooded_badlands`. Overworld. |  |
| Orange Pansies | `serene_shrubbery:orange_pansies` | Not natural — hybrid-only (breeding mechanic). |  |
| Panola Pink Pansies | `serene_shrubbery:panola_pink_pansies` | Not natural — hybrid-only (breeding mechanic). |  |
| Peachy Foxglove | `serene_shrubbery:peach_foxglove` | **Natural.** `meadow`, `old_growth_pine_taiga`, `old_growth_spruce_taiga`, `snowy_taiga`, `taiga`, `windswept_hills`, `windswept_forest`. Overworld. |  |
| Pink Butterfly Bush | `serene_shrubbery:pink_butterfly_bush` | **Natural.** Same 5 biomes as Purple Butterfly Bush. |  |
| Pink Crown Cactus | `serene_shrubbery:pink_crown_cactus` | **Natural.** Same 7 biomes as Orange Crown Cactus. |  |
| Pink Hydrangea | `serene_shrubbery:pink_hydrangea` | Not natural — hybrid-only (breeding mechanic). |  |
| Pink Liverwort | `serene_shrubbery:white_liverwort` | **Natural.** Same 5 biomes as Blue Liverwort. | Item id `white_liverwort`, displayed as "Pink Liverwort" (id/name mismatch in the mod itself). |
| Pink Lupine | `serene_shrubbery:lupine_pink` | **Natural.** `snowy_plains`, `meadow`, `windswept_forest`, `windswept_hills`. Overworld. |  |
| Pink Pansies | `serene_shrubbery:pink_pansies` | Not natural — hybrid-only (breeding mechanic). |  |
| Purple Butterfly Bush | `serene_shrubbery:butterfly_bush` | **Natural.** `flower_forest`, `meadow`, `plains`, `sunflower_plains`, `windswept_hills`. Overworld. | Item id is `butterfly_bush` (unprefixed = the purple variant). |
| Purple Foxglove | `serene_shrubbery:purple_foxglove` | **Natural.** `meadow`, `old_growth_pine_taiga`, `old_growth_spruce_taiga`, `snowy_taiga`, `stony_peaks`, `taiga`, `windswept_forest`, `windswept_hills`. Overworld. |  |
| Purple Hydrangea | `serene_shrubbery:purple_hydrangea` | Not natural — hybrid-only (breeding mechanic). |  |
| Purple Liverwort | `serene_shrubbery:purple_liverwort` | **Natural.** Same 5 biomes as Blue Liverwort. |  |
| Purple Pansies | `serene_shrubbery:purple_pansies` | **Natural.** `flower_forest`, `forest`, `plains`, `dark_forest`, `meadow`. Overworld. |  |
| Quad Blanketflower | `serene_shrubbery:blanketflower_quad` | **Natural.** Same 4 biomes. |  |
| Red Hydrangea | `serene_shrubbery:red_hydrangea` | **Natural.** Same 4 biomes as Blue Hydrangea. |  |
| Red Pansies | `serene_shrubbery:red_pansies` | **Natural.** `flower_forest`, `forest`, `plains`, `dark_forest`. Overworld. |  |
| Sky Blue Lupine | `serene_shrubbery:sky_blue_lupine` | Not natural — hybrid-only (breeding mechanic). |  |
| Sunrise Foxglove | `serene_shrubbery:sunset_foxglove` | Not natural — hybrid-only (breeding mechanic). | Item id `sunset_foxglove`, displayed as "Sunrise Foxglove". |
| Sunrise Pansies | `serene_shrubbery:sunrise_pansies` | Not natural — hybrid-only (breeding mechanic). |  |
| Triple Blanketflower | `serene_shrubbery:blanketflower_triple` | **Natural.** Same 4 biomes. |  |
| Twinflower | `serene_shrubbery:twinflower` | **Natural.** `birch_forest`, `flower_forest`, `forest`, `old_growth_birch_forest`, `dark_forest`. Overworld. |  |
| Violet Lupine | `serene_shrubbery:purple_lupine` | **Natural.** Same 4 biomes as Pink Lupine (item id `purple_lupine` is the base/unprefixed lupine feature). |  |
| White Butterfly Bush | `serene_shrubbery:white_butterfly_bush` | **Natural.** `flower_forest`, `meadow`, `windswept_hills`, `snowy_plains`, `birch_forest`, `old_growth_birch_forest`. Overworld. |  |
| White Foxglove | `serene_shrubbery:white_foxglove` | **Natural.** `birch_forest`, `meadow`, `old_growth_pine_taiga`, `old_growth_spruce_taiga`, `snowy_taiga`, `taiga`, `windswept_forest`, `windswept_hills`, `old_growth_birch_forest`. Overworld. |  |
| White Hydrangea | `serene_shrubbery:white_hydrangea` | **Natural.** Same 4 biomes as Blue Hydrangea. |  |
| White Lupine | `serene_shrubbery:lupine_white` | **Natural.** Same 4 biomes as Pink Lupine. |  |
| White Pansies | `serene_shrubbery:white_pansies` | **Natural.** `flower_forest`, `forest`, `plains`, `birch_forest`, `old_growth_birch_forest`, `meadow`. Overworld. |  |
| Yellow Pansies | `serene_shrubbery:yellow_pansies` | **Natural.** `flower_forest`, `forest`, `plains`, `birch_forest`, `old_growth_birch_forest`. Overworld. |  |

## Supplementaries

| Item | ID | Where it spawns / how to get it | Notes |
| --------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wild Flax | `supplementaries:wild_flax` | **Natural.** Biome modifier targets `#supplementaries:has_wild_flax`. That tag isn't defined in any jar or datapack found in this pack (only a resolved snapshot exists in `dynamic-data-pack-cache/`, showing it currently resolves to `#minecraft:is_overworld` — effectively all Overworld biomes). Overworld. | Treat the "all Overworld biomes" scope with light caution since the authoritative source tag file couldn't be located, only its resolved runtime output. |

## The Bumblezone

| Item | ID | Where it spawns / how to get it | Notes |
| ------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crystalline Flower | `the_bumblezone:crystalline_flower` | Sugar Water Floor, Crystal Canyon, Pollinated Fields, Floral Meadow, Howling Constructs (The Bumblezone dimension) | 5 biomes; placed as part of the "Gazebuzz Cluster" hanging structure, not a scattered vegetation feature. It also appears inside a "subway" structure piece, but that structure is internal to the Bumblezone dimension. |

## The Twilight Forest

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Thorn Rose | `twilightforest:thorn_rose` | Thornlands | Part of the `twilightforest:thorns` feature — 50% of "leaf" nodes become a rose |

## Trails and Tales Plus

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| *_Petals (16 colors: Black/Blue/Brown/Cyan/Gray/Green/Light Blue/Light Gray/Lime/Magenta/Orange/Purple/Red/White/Yellow)* | `trailsandtalesplus:black_petals`, `trailsandtalesplus:blue_petals`, `trailsandtalesplus:brown_petals`, `trailsandtalesplus:cyan_petals`, `trailsandtalesplus:gray_petals`, `trailsandtalesplus:green_petals`, `trailsandtalesplus:light_blue_petals`, `trailsandtalesplus:light_gray_petals`, `trailsandtalesplus:lime_petals`, `trailsandtalesplus:magenta_petals`, `trailsandtalesplus:orange_petals`, `trailsandtalesplus:purple_petals`, `trailsandtalesplus:red_petals`, `trailsandtalesplus:white_petals`, `trailsandtalesplus:yellow_petals` | Not natural — no worldgen/sniffer route found. Crafted shapeless: dye + any other color of petal → new color (mirrors vanilla `pink_petals` mechanically, but is a pure dye-loop, never grown/found in the wild). | Same dye-loop pattern as Serene Shrubbery's hybrid flowers, but here it applies to every color, not just "rare" ones. |
| Cyan Rose | `trailsandtalesplus:cyan_rose` | Sniffer-dig item (same override file as above). | Converts back to cyan dye. |
| Glowing Torchflower | `trailsandtalesplus:glowing_torchflower` | Not natural worldgen — the fully-grown form of Glowing Torchflower Crop (see below); no biome/feature placement found. |  |
| Orange Protea | `trailsandtalesplus:orange_protea` | Sniffer-dig item (same override file as above). | Converts back to orange dye. |
| Pink Protea | `trailsandtalesplus:pink_protea` | Sniffer-dig item (same override file as above). | Converts back to pink dye. |
| Red Rose | `trailsandtalesplus:red_rose` | Sniffer-dig item (same override file as above). | Converts back to red dye. |
