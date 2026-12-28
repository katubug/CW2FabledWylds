---
navigation:
  title: Plants (grasses, vines, moss, aquatic, cave, bushes)
  parent: plant_spawn_locations/index.md
  position: 3
---

# Plants (grasses, vines, moss, aquatic, cave, bushes)

*384 entries*

## Vanilla / backports

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Azalea | `minecraft:azalea` | Lush Caves (Overworld); also grows atop Dreamwoods' "Azalea Bush" tree feature in Moor/Poplar Grove/Desert (see Blue/Orange/Red/Yellow Azalea Sapling above) |  |
| Bamboo | `minecraft:bamboo` | Jungle, Bamboo Jungle (Overworld); also Dreamwoods' Mushroom Fields bamboo patch | Lead-added (missed by keyword filter) |
| Big Dripleaf | `minecraft:big_dripleaf` | Morass, Thermal Springs (Dreamwoods), Lush Caves (Overworld) |  |
| Brain Coral | `minecraft:brain_coral` | Warm Ocean (Overworld) | Vanilla `coral_tree`/`coral_claw`/`coral_mushroom` features randomize coral type/colour purely in Java code — no per-species JSON block reference exists, so all 5 live coral types are equally "confirmed present", not individually distinguishable in the data |
| Brain Coral Fan | `minecraft:brain_coral_fan` | Warm Ocean (Overworld) | ditto |
| Bubble Coral | `minecraft:bubble_coral` | Warm Ocean (Overworld) | ditto |
| Bubble Coral Fan | `minecraft:bubble_coral_fan` | Warm Ocean (Overworld) | ditto |
| Bush | `minecraft:bush` | `#minecraft:is_hill`, `#minecraft:is_river`, Forest, Birch Forest, Old Growth Birch Forest, `#c:is_plains`/`#c:plains` (Overworld) | **Not vanilla** — VanillaBackport "Spring to Life" feature (`bushes = true`); very widespread across vanilla hill/river/plains/forest biomes; not present in Dreamwoods custom biomes |
| Cactus | `minecraft:cactus` | Arid Plains, Grassy Badlands (Dreamwoods), Badlands, Desert, Eroded Badlands, Wooded Badlands (Overworld) |  |
| Cactus Flower | `minecraft:cactus_flower` | Same biomes as Cactus above (desert/badlands family) (Overworld) | **Not vanilla** — VanillaBackport "Spring to Life" (`cactus_flowers = true`); added wherever the vanilla cactus patch feature is already present |
| Chorus Flower | `minecraft:chorus_flower` | End Highlands (The End) |  |
| Chorus Plant | `minecraft:chorus_plant` | End Highlands (The End) |  |
| Crimson Roots | `minecraft:crimson_roots` | Crimson Forest, Soul Sand Valley, Warped Forest (Nether) |  |
| Dead Brain Coral | `minecraft:dead_brain_coral` | Not natural via biome vegetation | Well-established vanilla mechanic: dead coral generates as decoration inside Ocean Ruins (warm) structures / from live coral dying out of water, not placed directly by biome decoration features |
| Dead Brain Coral Fan | `minecraft:dead_brain_coral_fan` | Not natural via biome vegetation | ditto |
| Dead Bubble Coral | `minecraft:dead_bubble_coral` | Not natural via biome vegetation | ditto |
| Dead Bubble Coral Fan | `minecraft:dead_bubble_coral_fan` | Not natural via biome vegetation | ditto |
| Dead Bush | `minecraft:dead_bush` | 30 biomes (Overworld) — Arid Plains, Autumnal Hills, Autumnal Wood, Bayou + 26 more, incl. Badlands family, Desert |  |
| Dead Fire Coral | `minecraft:dead_fire_coral` | Not natural via biome vegetation | ditto |
| Dead Fire Coral Fan | `minecraft:dead_fire_coral_fan` | Not natural via biome vegetation | ditto |
| Dead Horn Coral | `minecraft:dead_horn_coral` | Not natural via biome vegetation | ditto |
| Dead Horn Coral Fan | `minecraft:dead_horn_coral_fan` | Not natural via biome vegetation | ditto |
| Dead Tube Coral | `minecraft:dead_tube_coral` | Not natural via biome vegetation | ditto |
| Dead Tube Coral Fan | `minecraft:dead_tube_coral_fan` | Not natural via biome vegetation | ditto |
| Fern | `minecraft:fern` | 35 biomes (Overworld) — Autumnal Hills, Autumnal Wood, Blooming Grove, Boskage + 31 more |  |
| Fire Coral | `minecraft:fire_coral` | Warm Ocean (Overworld) | ditto |
| Fire Coral Fan | `minecraft:fire_coral_fan` | Warm Ocean (Overworld) | ditto |
| Firefly Bush | `minecraft:firefly_bush` | `#minecraft:is_beach`, `#is_river`, `#is_taiga`, `#is_forest`, `#is_ocean`, `#is_savanna`, `#is_hill`, `#is_jungle`, `#is_badlands`, `#c:is_plains`, Mushroom Fields, Mangrove Swamp, plus separately all Swamp-tagged biomes (near-water variant) (Overworld) | **Not vanilla** — VanillaBackport "Spring to Life" (`firefly_bushes = true`); extremely broad vanilla-biome coverage, absent from Dreamwoods biomes |
| Flowering Azalea | `minecraft:flowering_azalea` | Lush Caves (Overworld) | Lead-added |
| Glow Lichen | `minecraft:glow_lichen` | All Overworld biomes (cave walls/ceilings underground; 53 of 53 vanilla Overworld biomes list the feature) | Verified against the 1.21.1 jar's biome files |
| Hanging Roots | `minecraft:hanging_roots` | Lush Caves (Overworld) |  |
| Horn Coral | `minecraft:horn_coral` | Warm Ocean (Overworld) | ditto |
| Horn Coral Fan | `minecraft:horn_coral_fan` | Warm Ocean (Overworld) | ditto |
| Kelp | `minecraft:kelp` | Tropical River (Dreamwoods), Cold Ocean, Deep Cold Ocean, Deep Lukewarm Ocean, Deep Ocean, Lukewarm Ocean, Ocean (Overworld) | Procedural feature type (`minecraft:kelp`), block implied not JSON-declared; confirmed present via feature-reference reachability |
| Large Fern | `minecraft:large_fern` | 28 biomes (Overworld) — Autumnal Hills, Autumnal Wood, Bayou, Elder Woods + 24 more |  |
| Leaf Litter | `minecraft:leaf_litter` | Forest, Dark Forest, Wooded Badlands (Overworld) | **Not vanilla** — VanillaBackport "Spring to Life" (`leaf_litter = true`) |
| Lily Pad | `minecraft:lily_pad` | Bayou, Fairy Garden, Northern Swamp, Old Growth Swampland, Thaumic Grove, Tropical River (Dreamwoods) + more | Aquatic |
| Mangrove Propagule | `minecraft:mangrove_propagule` | Mangrove Swamp (Overworld) |  |
| Mangrove Roots | `minecraft:mangrove_roots` | 7 biomes (Overworld) — Boskage, Grim Woods, Moor, Northern Swamp, Poplar Grove (Dreamwoods), Desert(!), + 1 more | Desert hit looks unusual; not further investigated in this pass |
| Moss Block / Moss Carpet | `minecraft:moss_block`, `minecraft:moss_carpet` | Lush Caves, Mangrove Swamp (Overworld) | Lead-added (vanilla data; not checked for Dreamwoods additions) |
| Muddy Mangrove Roots | `minecraft:muddy_mangrove_roots` | Bayou, Flooded Rainforest, Morass, Twilight Wetlands (Dreamwoods), Mangrove Swamp (Overworld) |  |
| Nether Sprouts | `minecraft:nether_sprouts` | Bayou (Dreamwoods, reused decoratively), Warped Forest (Overworld) |  |
| Nether Wart | `minecraft:nether_wart` | Not natural via biome decoration | Vanilla mechanic: pre-planted inside Nether Fortress structure rooms and obtained from fortress chest loot; not a biome vegetation feature |
| Pale Hanging Moss | `minecraft:pale_hanging_moss` | Pale Garden (Overworld, rare) | **Not vanilla** — VanillaBackport, tree decorator on Pale Oak trunks in the Pale Garden biome |
| Pale Moss Block | `minecraft:pale_moss_block` | Overworld — Pale Garden biome (added by the VanillaBackport mod jar via TerraBlender, per project notes; enabled in config). that `vegetation_patch` feature's `ground_state` is `minecraft:pale_moss_block`. | Also has a `pale_moss_patch_bonemeal` configured feature, i.e. bonemealing existing pale moss block spreads more of it, same as vanilla moss. |
| Pale Moss Carpet | `minecraft:pale_moss_carpet` | Same source as Pale Moss Block — it's the `vegetation_feature` of that same `pale_moss_patch`/`pale_moss_vegetation` configured feature (a weighted pick: 25 pale_moss_carpet / 25 short_grass / 10 tall_grass on top of the moss ground). | — |
| Pink Petals | `minecraft:pink_petals` | Twilight Wetlands (Dreamwoods), Cherry Grove (Overworld) |  |
| Pitcher Plant | `minecraft:pitcher_plant` | Flooded Rainforest (Overworld) |  |
| Sea Pickle | `minecraft:sea_pickle` | Warm Ocean (Overworld) | Procedural feature type, block implied not JSON-declared |
| Seagrass | `minecraft:seagrass` | Ocean, Deep Ocean, Cold/Deep Cold Ocean, Lukewarm/Deep Lukewarm Ocean, Warm Ocean, River, Swamp, Mangrove Swamp (Overworld) | Vanilla list (lead-verified); Dreamwoods water biomes may add more |
| Short Dry Grass | `minecraft:short_dry_grass` | Desert (regular); Badlands (rare variant) (Overworld) | **Not vanilla** — VanillaBackport "Spring to Life" (`dry_grass = true`) |
| Short Grass | `minecraft:short_grass` | 106 biomes (Overworld) — nearly ubiquitous across Dreamwoods and vanilla land biomes |  |
| Small Dripleaf | `minecraft:small_dripleaf` | Morass, Thermal Springs (Dreamwoods), Lush Caves (Overworld) |  |
| Spore Blossom | `minecraft:spore_blossom` | Lush Caves (Overworld) |  |
| Sugar Cane | `minecraft:sugar_cane` | 102 biomes (Overworld) — extremely widespread wherever shoreline/freshwater decoration runs |  |
| Tall Dry Grass | `minecraft:tall_dry_grass` | Desert (regular); Badlands (rare variant) (Overworld) | Same feature family as Short Dry Grass |
| Tall Grass | `minecraft:tall_grass` | 31 biomes (Overworld) — Alpine Fields, Arid Plains, Bayou, Elder Woods + 27 more |  |
| Tube Coral | `minecraft:tube_coral` | Warm Ocean (Overworld) | ditto |
| Tube Coral Fan | `minecraft:tube_coral_fan` | Warm Ocean (Overworld) | ditto |
| Twisting Vines | `minecraft:twisting_vines` | Warped Forest (Nether) | Procedural feature type |
| Vine | `minecraft:vine` | Flooded Rainforest, Jungle Bushland, Jungle Shore, Roofed Tropical Forest (Dreamwoods), Bamboo Jungle, Jungle, Lush Caves, Sparse Jungle (Overworld) | Procedural feature type (`minecraft:vines`) |
| Warped Roots | `minecraft:warped_roots` | Twilight Wetlands (Dreamwoods, reused decoratively), Warped Forest (Overworld / Nether) |  |
| Weeping Vines | `minecraft:weeping_vines` | Crimson Forest (Nether) | Procedural feature type |
| Wheat | `minecraft:wheat` | Not natural | Only grown from Wheat Seeds on farmland; no wild spawn |

## Better End

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Amber Grass | `betterend:amber_grass` | Amber Land (End) |  |
| Amber Moss | `betterend:amber_moss` | Amber Land (End) | biome's surface/top-layer block (code surface rule, not a scattered feature) |
| Amber Moss Path | `betterend:amber_moss_path` | Amber Land (End) | trodden-path variant of Amber Moss |
| Blooming Cooksonia | `betterend:blooming_cooksonia` | Flower Islets, Glowing Grasslands, Waterfall Ponds (End) |  |
| Blue Vine Fur | `betterend:blue_vine_fur` | Foggy Mushroomland (End) | part of the code-driven `betterend:blue_vine_feature` |
| Bubble Coral | `betterend:bubble_coral` | Foggy Mushroomland, Megalake, Megalake Grove, Waterfall Ponds (End) |  |
| Bulb Moss | `betterend:bulb_moss` | Amber Land (End) |  |
| Bulb Vine | `betterend:bulb_vine` | Blossoming Spires (End) |  |
| Bushy Grass | `betterend:bushy_grass` | Blossoming Spires (End) |  |
| Cave Bush | `betterend:cave_bush` | Lush Aurora Cave (End cave biome) | floor decoration in the Java `cave_chunk_populator` feature |
| Cave Grass | `betterend:cave_grass` | Lush Aurora Cave (End cave biome) | same populator |
| Cave Moss | `betterend:cave_moss` | Lush Aurora Cave (End cave biome) | biome's surface/ceiling material (code) |
| Cave Moss Path | `betterend:cave_moss_path` | Lush Aurora Cave (End cave biome) | trodden-path variant |
| Chorus Grass | `betterend:chorus_grass` | Chorus Forest (End) |  |
| Chorus Nylium | `betterend:chorus_nylium` | Chorus Forest (End) |  |
| Chorus Nylium Path | `betterend:chorus_nylium_path` | Chorus Forest (End) | trodden-path variant |
| Clawfern | `betterend:clawfern` | Dragon Graveyards (End) |  |
| Creeping Moss | `betterend:creeping_moss` | Flower Islets, Foggy Mushroomland, Glowing Grasslands, Megalake, Megalake Grove, Neon Oasis, Waterfall Ponds (End) | 7 biomes |
| Crystal Grass | `betterend:crystal_grass` | Crystal Mountains (End) |  |
| Crystal Moss | `betterend:crystal_moss` | Crystal Mountains (End) | biome's primary surface material (code) |
| Crystal Moss Cover | `betterend:crystal_moss_cover` | Crystal Mountains (End) | scattered decoration feature (`CRYSTAL_MOSS_COVER`) |
| Crystal Moss Path | `betterend:crystal_moss_path` | Crystal Mountains (End) | trodden-path variant |
| Cyan Moss | `betterend:cyan_moss` | Foggy Mushroomland, Umbrella Jungle (End) |  |
| Dense Vine | `betterend:dense_vine` | Foggy Mushroomland (End) |  |
| End Moss | `betterend:end_moss` | Foggy Mushroomland (primary surface material), also an alternate surface state in Crystal Mountains (End) |  |
| End Moss Path | `betterend:end_moss_path` | Foggy Mushroomland, Crystal Mountains (End) | trodden-path variant |
| Jungle Fern | `betterend:jungle_fern` | Umbrella Jungle (End) |  |
| Jungle Grass | `betterend:jungle_grass` | Umbrella Jungle (End) |  |
| Jungle Moss | `betterend:jungle_moss` | Umbrella Jungle (End) |  |
| Jungle Moss Path | `betterend:jungle_moss_path` | Umbrella Jungle (End) | trodden-path variant |
| Jungle Vine | `betterend:jungle_vine` | Umbrella Jungle (End) |  |
| Murkweed | `betterend:murkweed` | Shadow Forest (End) |  |
| Needlegrass | `betterend:needlegrass` | Shadow Forest (End) |  |
| Neon Cactus | `betterend:neon_cactus` | Neon Oasis (End) |  |
| Pink Moss | `betterend:pink_moss` | Blossoming Spires (End) |  |
| Pink Moss Path | `betterend:pink_moss_path` | Blossoming Spires (End) | trodden-path variant |
| Shadow Grass | `betterend:shadow_grass` | Shadow Forest (End) |  |
| Shadow Grass Path | `betterend:shadow_grass_path` | Shadow Forest (End) | trodden-path variant |
| Shadow Plant | `betterend:shadow_plant` | Shadow Forest (End) |  |
| Tail Moss | `betterend:tail_moss` | Chorus Forest, Shadow Forest (End) |  |
| Twisted Moss | `betterend:twisted_moss` | Blossoming Spires (End) |  |
| Twisted Umbrella Moss | `betterend:twisted_umbrella_moss` | Flower Islets, Glowing Grasslands, Umbrella Jungle (End) |  |
| Twisted Umbrella Moss Tall | `betterend:twisted_umbrella_moss_tall` | Umbrella Jungle (End) |  |
| Twisted Vine | `betterend:twisted_vine` | Shadow Forest (End) |  |
| Umbrella Moss | `betterend:umbrella_moss` | Flower Islets, Foggy Mushroomland, Glowing Grasslands, Megalake, Megalake Grove, Neon Oasis, Waterfall Ponds (End) | 7 biomes |
| Umbrella Moss Tall | `betterend:umbrella_moss_tall` | Flower Islets, Foggy Mushroomland, Megalake, Megalake Grove, Neon Oasis, Waterfall Ponds (End) | 6 biomes |
| Vaiolush Fern | `betterend:vaiolush_fern` | Flower Islets, Glowing Grasslands (End) |  |

## Better Nether

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Black Bush | `betternether:black_bush` | Magma Land, Nether Grasslands, Nether Swampland, Nether Swampland Terraces, Old Swampland, Poor Nether Grasslands, Soul Plain, Wart Forest, Wart Forest Edge (Nether) | 9 biomes |
| Black Vine | `betternether:black_vine` | Nether Jungle, Nether Swampland, Nether Swampland Terraces, Old Swampland, Old Warped Woods (Nether) | 5 biomes |
| Blooming Vine | `betternether:blooming_vine` | Nether Jungle, Nether Swampland, Nether Swampland Terraces, Old Swampland (Nether) |  |
| Bone Grass | `betternether:bone_grass` | Bone Reef, Nether Mushroom Forest, Nether Mushroom Forest Edge, Old Fungiwoods (Nether) |  |
| Egg Plant | `betternether:egg_plant` | Nether Jungle (Nether) |  |
| Feather Fern | `betternether:feather_fern` | Bone Reef, Nether Jungle, Nether Swampland, Nether Swampland Terraces, Old Swampland (Nether) |  |
| Gloomgrass | `betternether:gloomgrass` | Gloomwood (Nether) |  |
| Gloomsculk Vine | `betternether:gloomsculk_vine` | Gloomwood (Nether) |  |
| Gloomwisp Vine | `betternether:gloomwisp_vine` | Gloomwood (Nether) |  |
| Golden Vine | `betternether:golden_vine` | Crimson Glowing Woods, Crimson Pinewood, Magma Land, Nether Jungle (Nether) |  |
| Jungle Grass | `betternether:jungle_grass` | Nether Jungle (Nether) |  |
| Jungle Moss | `betternether:jungle_moss` | Nether Jungle, Upside Down Forest, Upside Down Forest Cleared (Nether) |  |
| Jungle Plant | `betternether:jungle_plant` | Nether Jungle, Nether Mushroom Forest, Nether Mushroom Forest Edge, Old Fungiwoods (Nether) |  |
| Magma Flower | `betternether:magma_flower` | Magma Land, Nether Grasslands, Nether Jungle, Poor Nether Grasslands (Nether) |  |
| Moss Cover | `betternether:moss_cover` | Upside Down Forest, Upside Down Forest Cleared (Nether) |  |
| Mushroom Grass | `betternether:mushroom_grass` | Bone Reef, Upside Down Forest, Upside Down Forest Cleared (Nether) | biome floor surface material (code), confirmed via decompiled `BoneReef`/`UpsideDownForest(Cleared)` |
| Nether Cactus | `betternether:nether_cactus` | Gravel Desert (Nether) |  |
| Nether Grass | `betternether:nether_grass` | Nether Grasslands, Poor Nether Grasslands (Nether) |  |
| Nether Moss | `betternether:netherrack_moss` | Nether Grasslands, Nether Mushroom Forest Edge, Upside Down Forest (Nether) | surface material (code), confirmed via decompiled biome classes |
| Nether Reed Stem | `betternether:nether_reed_stem` | Bone Reef, Nether Grasslands, Nether Jungle, Nether Swampland, Nether Swampland Terraces, Old Swampland, Poor Nether Grasslands, Sulfuric Bone Reef (Nether) | 8 biomes; the natural growing reed block (not the crafted reed furniture) |
| Pale Gloomgrass | `betternether:pale_gloomgrass` | Gloomwood (Nether) |  |
| Sepian Bone Grass | `betternether:sepia_bone_grass` | Nether Mushroom Forest, Nether Mushroom Forest Edge, Old Fungiwoods, Sulfuric Bone Reef (Nether) |  |
| Sepian Mushroom Grass | `betternether:sepia_mushroom_grass` | Sulfuric Bone Reef (Nether) | surface material (code) |
| Soul Grass | `betternether:soul_grass` | Soul Plain, Wart Forest Edge (Nether) |  |
| Swamp Grass | `betternether:swamp_grass` | Nether Swampland, Nether Swampland Terraces, Old Swampland (Nether) |  |
| Swampland Grass | `betternether:swampland_grass` | Nether Swampland, Old Swampland (Nether) | noise-patched surface material (code), distinct block from Swamp Grass above |
| Wall Moss | `betternether:wall_moss` | Crimson Glowing Woods, Crimson Pinewood, Nether Grasslands, Nether Jungle, Nether Swampland, Nether Swampland Terraces, Old Fungiwoods, Old Swampland (Nether) | 8 biomes |
| Whispering Gourd Seeds | `betternether:whispering_gourd_vine` | Nether — Upside Down Forest / Upside Down Forest (Cleared). | Block id is `whispering_gourd_vine` but the en_us lang key for it is literally "Whispering Gourd Seeds" (the fruiting `whispering_gourd` block is separate and is "Whispering Gourd"). No kubejs override found for this feature/biome. |

## Cluttered

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Deep Willow Vines | `cluttered:willow_vines` | Not natural — tied to the same never-placed Willow tree. No crafting recipe found. | Renamed via the same kubejs lang override. Obtainable in-world only by shearing a manually-placed instance. |

## Colorful Azaleas

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Black Flowering Azalea | `colorfulazaleas:black_flowering_azalea` | Not natural | Crafted: shapeless recipe, any `#c:flowering_azaleas` + `minecraft:black_dye` → this block. |
| Blue Flowering Azalea | `colorfulazaleas:blue_flowering_azalea` | Not natural | Same dye recipe pattern (blue_dye). |
| Brown Flowering Azalea | `colorfulazaleas:brown_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Cyan Flowering Azalea | `colorfulazaleas:cyan_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Gray Flowering Azalea | `colorfulazaleas:gray_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Green Flowering Azalea | `colorfulazaleas:green_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Light Blue Flowering Azalea | `colorfulazaleas:light_blue_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Light Gray Flowering Azalea | `colorfulazaleas:light_gray_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Lime Flowering Azalea | `colorfulazaleas:lime_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Magenta Flowering Azalea | `colorfulazaleas:magenta_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Orange Flowering Azalea | `colorfulazaleas:orange_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Pink Flowering Azalea | `colorfulazaleas:pink_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Purple Flowering Azalea | `colorfulazaleas:purple_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Red Flowering Azalea | `colorfulazaleas:red_flowering_azalea` | Not natural | Same dye recipe pattern. |
| White Flowering Azalea | `colorfulazaleas:white_flowering_azalea` | Not natural | Same dye recipe pattern. |
| Yellow Flowering Azalea | `colorfulazaleas:yellow_flowering_azalea` | Not natural | Same dye recipe pattern. |

## Delight o' Flight

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Wild Lotus | `delighto_flight:wild_lotus` | Swamp biomes, Overworld. Rarity 1/20. | Drops lotus seeds. |

## Dreamwoods

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Bayou Roots | `dreamwoods:bayou_roots` | Bayou (Overworld) |  |
| Big Fern | `dreamwoods:big_fern` | Bayou, Morass, Temperate Hemlock Rainforest, Twilight Wetlands, Wet Larch Forest (Overworld) |  |
| Big Fern Dry | `dreamwoods:big_fern_dry` | Fall Snowy Grove (Overworld) |  |
| Big Fern Frozen | `dreamwoods:big_fern_frozen` | Ice Grove (Overworld) |  |
| Big Fern Orange | `dreamwoods:big_fern_orange` | Autumnal Wood, Fall Fruitfull Grove (Overworld) |  |
| Big Fern Red | `dreamwoods:big_fern_red` | Ruby Maple Forest (Overworld) |  |
| Big Fern Swampy | `dreamwoods:big_fern_swampy` | Dark Forest*, Old Growth Swampland, Swamp* (Overworld) |  |
| Big Fern Taiga | `dreamwoods:big_fern_taiga` | Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Taiga* (Overworld) |  |
| Big Fern Temperate | `dreamwoods:big_fern_temperate` | Birch Forest*, Elder Woods, Fir Forest, Lush Coniferous Forest, Old Growth Birch Forest*, Redwood Forest, Snowy Forest, Snowy Pinelands, Snowy Taiga* (Overworld) |  |
| Big Fern Yellow | `dreamwoods:big_fern_yellow` | Golden Aspen Spinney, Seasonal Grove (Overworld) |  |
| Cattail | `dreamwoods:cattail` | Alpine Fields, Autumnal Hills, Autumnal Wood, Bamboo Jungle*, Birch Forest*, Blooming Grove, Boskage, Calcite Plateau, Cherry Grove*, Dark Forest*, Fall Fruitfull Grove, Fir Forest, Flooded Rainforest, Flower Forest*, Flowering Fields, Forest*, Golden Aspen Spinney, Grassy Shore, Grim Woods, Jungle Bushland, Jungle*, Lush Coniferous Forest, Lush Grassland, Lush Meadow, Mangrove Swamp*, Meadow*, Moor, Morass, Mushroom Fields*, Northern Swamp, Old Growth Birch Forest*, Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Old Growth Swampland, Plains*, Poplar Fields, Poplar Grove, Poplar Slopes, Prairie, Redwood Forest, River*, Roofed Tropical Forest, Ruby Maple Forest, Savanna Grove, Savanna Plateau*, Savanna*, Seasonal Grove, Seasonal Taiga, Sparse Jungle*, Spinney, Spruce Lowlands, Spruce Slopes, Sunflower Plains*, Swamp*, Taiga*, Temperate Hemlock Rainforest, Tropical River, Tundra, Twilight Wetlands, Weeping Grove, Wet Larch Forest, Windswept Forest*, Windswept Hills*, Windswept Savanna*, Wooded Badlands*, Wooded Slopes (Overworld) |  |
| Desert Grass | `dreamwoods:desert_grass` | Arid Plains (Overworld) |  |
| Dry Cattail | `dreamwoods:dry_cattail` | Fall Snowy Grove, Snowy Forest, Snowy Pinelands, Snowy Plains*, Snowy Taiga* (Overworld) |  |
| Dry Grass | `dreamwoods:dry_grass` | Grassy Shore (Overworld) |  |
| Dry Grass Low | `dreamwoods:dry_grass_low` | Grassy Shore (Overworld) |  |
| Duckweed | `dreamwoods:duckweed` | Bayou, Flooded Rainforest, Grassy Shore, Grim Woods, Mangrove Swamp*, Morass, Northern Swamp, Old Growth Swampland, Swamp*, Temperate Hemlock Rainforest, Weeping Grove, Wet Larch Forest (Overworld) | Aquatic |
| Eldertwine | `dreamwoods:eldertwine` | Elder Woods (Overworld) |  |
| Emberfall Vine | `dreamwoods:emberfall_vine` | Dark Forest* (Overworld) |  |
| Emperor Lilypad | `dreamwoods:emperor_lilypad` | Morass (Overworld) | Aquatic |
| Frozen Bush | `dreamwoods:frozen_bush` | Fall Snowy Grove, Snowy Forest, Snowy Plains*, Snowy Taiga*, Tundra (Overworld) |  |
| Giant Grass | `dreamwoods:giant_grass` | Fairy Garden, Lush Meadow (Overworld) |  |
| Giant Horsetail | `dreamwoods:giant_horsetail` | Mushroom Fields* (Overworld) | Top segment drops the Horsetail Sapling |
| Giant Lilypad | `dreamwoods:giant_lilypad` | Flooded Rainforest, Jungle*, Roofed Tropical Forest (Overworld) | Aquatic |
| Ground Moss | `dreamwoods:ground_moss` | Birch Forest*, Calcite Plateau, Dark Forest*, Fir Forest, Golden Aspen Spinney, Jungle Shore, Moor, Old Growth Birch Forest*, Roofed Tropical Forest, Temperate Hemlock Rainforest, Thermal Springs, Tundra, White Shore (Overworld) |  |
| Hybiscus Vine | `dreamwoods:hybiscus_vine` | Thaumic Grove (Overworld) |  |
| Maple Bush | `dreamwoods:maple_bush` | Ruby Maple Forest (Overworld) |  |
| Moss Crimson | `dreamwoods:moss_crimson` | Tundra (Overworld) |  |
| Moss Green | `dreamwoods:moss_green` | Northern Swamp, Tundra (Overworld) |  |
| Moss Orange | `dreamwoods:moss_orange` | Tundra (Overworld) |  |
| Moss Silver | `dreamwoods:moss_silver` | Tundra (Overworld) |  |
| Moss Yellow | `dreamwoods:moss_yellow` | Tundra (Overworld) |  |
| Night Blossom Vine | `dreamwoods:night_blossom_vine` | Twilight Wetlands (Overworld) |  |
| Pampas Grass | `dreamwoods:pampas_grass` | Jungle Bushland, Savanna Grove, Savanna Plateau*, Savanna*, Windswept Savanna* (Overworld) |  |
| Passion Flower Vine | `dreamwoods:passion_flower_vine` | Flooded Rainforest, Jungle* (Overworld) |  |
| Reeds | `dreamwoods:reeds` | Alpine Fields, Autumnal Hills, Autumnal Wood, Birch Forest*, Blooming Grove, Boskage, Calcite Plateau, Cherry Grove*, Dark Forest*, Desert*, Elder Woods, Fairy Garden, Fall Fruitfull Grove, Fall Snowy Grove, Fir Forest, Flower Forest*, Flowering Fields, Forest*, Golden Aspen Spinney, Grassy Shore, Grim Woods, Ice Grove, Lush Coniferous Forest, Lush Grassland, Lush Meadow, Meadow*, Moor, Old Growth Birch Forest*, Old Growth Pine Taiga*, Old Growth Spruce Taiga*, Plains*, Poplar Fields, Poplar Grove, Poplar Slopes, Prairie, Redwood Forest, River*, Ruby Maple Forest, Seasonal Taiga, Snowy Forest, Snowy Pinelands, Snowy Plains*, Snowy Taiga*, Spinney, Spruce Lowlands, Spruce Slopes, Sunflower Plains*, Temperate Hemlock Rainforest, Thaumic Grove, Thermal Springs, Tropical River, Tundra, Twilight Wetlands, Weeping Grove, Wet Larch Forest, Windswept Forest*, Windswept Gravelly Hills*, Windswept Hills*, Wooded Slopes (Overworld) | Dreamwoods' sugar-cane-a-like decoration |
| Reindeer Moss | `dreamwoods:reindeer_moss` | Northern Swamp, Snowy Pinelands, Tundra (Overworld) |  |
| Small Cacti | `dreamwoods:small_cacti` | Arid Plains, Grassy Badlands, Wooded Badlands* (Overworld) |  |
| Spanish Moss | `dreamwoods:spanish_moss` | Bayou (Overworld) |  |
| Swamp Moonpuff Vine | `dreamwoods:swamp_moonpuff_vine` | Old Growth Swampland (Overworld) |  |
| Trumpet Vine | `dreamwoods:trumpet_vine` | Not natural — only appears on Dreamwoods oak variants that no biome or sapling ever places | Lead-verified 2026-09-26 |
| Wheat Grass | `dreamwoods:wheat_grass` | Prairie (Overworld) | Decorative grass, not the farmable wheat crop |
| White Clover | `dreamwoods:white_clover` | Poplar Fields (Overworld) |  |
| White Flowering Vine | `dreamwoods:white_flowering_vine` | Poplar Grove (Overworld) |  |
| Willow Vine | `dreamwoods:willow_vine` | Autumnal Wood, Fir Forest, Redwood Forest, Temperate Hemlock Rainforest (Overworld) |  |

## Enchanted

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Ember Moss | `enchanted:ember_moss` | **Not natural worldgen — Mutandis mutation of Snowbell** | Requires adjacent netherrack/crimson_nylium/warped_nylium, weight 10. Snowbell itself is a planted crop from grass-drop seeds, so this is a two-step chain. Self-spreads onto adjacent grass/dirt/sand once one block exists. |
| Glint Weed | `enchanted:glint_weed` | **Not natural worldgen — Mutandis mutation of cave vines** | Requires adjacent `enchanted:rowan_leaves`/`rowan_log`, weight 10; self-spreads on grass/dirt/sand. |
| Spanish Moss | `enchanted:spanish_moss` | **Not natural worldgen — Mutandis mutation of Vine** | Requires adjacent `minecraft:glow_lichen` or an existing Spanish Moss block (self-propagating). Vine generates in Jungle/Swamp; glow_lichen in caves/Lush Caves — the two need to intersect. |

## Environmental

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Cattail | `environmental:cattail` | River, Swamp, Mangrove Swamp |  |
| Cup Lichen | `environmental:cup_lichen` | All Taiga-family biomes (`#minecraft:is_taiga`) | Also placed directly in Environmental's Pine Barrens biomes |
| Duckweed | `environmental:duckweed` | Swamp; also Marsh (Environmental's own biome) |  |
| Giant Tall Grass | `environmental:giant_tall_grass` | Jungle, Plains (`#c:is_plains`), Savanna | Three separate biome_modifiers |
| Mycelium Sprouts | `environmental:mycelium_sprouts` | Mushroom Fields |  |

## Farm & Charm

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Wild Barley | `farm_and_charm:wild_barley` | River, Plains, Sunflower Plains, `#minecraft:is_savanna` (Savanna, Savanna Plateau, Windswept Savanna). Rarity 1/40. | Drops barley (food), barley seeds, or itself. |
| Wild Beetroots | `farm_and_charm:wild_beetroots` | `#farm_and_charm:spawns_wild_crops` = Plains, Swamp, Meadow, Sunflower Plains, River, `#minecraft:is_forest`, `#minecraft:is_taiga`. Rarity 1/39. | Drops vanilla beetroot/beetroot seeds — a reskinned vanilla beetroot, not a farm_and_charm food. |
| Wild Carrots | `farm_and_charm:wild_carrots` | Same tag as above. Rarity 1/44. | Drops vanilla carrot only (self-seeding). |
| Wild Corn | `farm_and_charm:wild_corn` | Plains, `#minecraft:is_savanna`, `#minecraft:is_badlands`. Rarity 1/39. | **Pack-overridden loot table**: drops `hearthandharvest:corn_kernels`/`corn` instead of any native item — cross-linked to Hearth & Harvest. |
| Wild Emmer | `farm_and_charm:wild_emmer` | River, Plains, Sunflower Plains, `#minecraft:is_forest`. Rarity 1/36. | Drops vanilla wheat/wheat seeds. |
| Wild Lettuce | `farm_and_charm:wild_lettuce` | Same `spawns_wild_crops` tag. Rarity 1/47. | Drops lettuce/lettuce seeds. |
| Wild Nettle | `farm_and_charm:wild_nettle` | `#farm_and_charm:spawns_wild_flowers` = `#minecraft:is_forest`, Swamp, Mangrove Swamp. Rarity 1/34. | Herb (nettle tea); drops only itself, no separate seed/food item. |
| Wild Oat | `farm_and_charm:wild_oat` | Meadow, `#minecraft:is_taiga`. Rarity 1/44. | Drops oat/oat seeds. |
| Wild Potatoes | `farm_and_charm:wild_potatoes` | Meadow, `#minecraft:is_taiga`, `#minecraft:is_forest`. Rarity 1/33. | Drops vanilla potato/poisonous potato. |
| Wild Ribwort | `farm_and_charm:wild_ribwort` | Same `spawns_wild_flowers` tag as Wild Nettle. Rarity 1/41. | Herb (ribwort tea); drops only itself. |
| Wild Strawberries | `farm_and_charm:wild_strawberries` | Plains, Meadow, Sunflower Plains, River, `#minecraft:is_forest`, `#minecraft:is_taiga`, `#minecraft:is_savanna`, `#minecraft:is_jungle`. Rarity 1/47. | Drops strawberry/strawberry seeds; farmed crop separately gets a 5% bonus drop of a modded strawberry item (irrelevant to this block's own sourcing). |

## Farmer's Delight

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Onion | `farmersdelight:onion` | Temperate Overworld (`#minecraft:is_overworld` minus Lush Caves/Mushroom Fields, temperature 0.4–0.9) via Wild Onion. Rarity 1/120. | Self-seeding (tagged `minecraft:villager_plantable_seeds` directly) — no separate seed item, like vanilla carrot/potato. |
| Rice | `farmersdelight:rice` | Wild Rice block-break drop; also farmed. | Self-seeding, same exception as Onion. |
| Sandy Shrub | `farmersdelight:sandy_shrub` | Beach, Snowy Beach — filler/companion block inside the Wild Beetroots (Sea Beet) patch feature. | Without shears, 12.5% chance to yield beetroot seeds; with shears drops itself. |
| Tomato Shrub (Wild Tomatoes) | `farmersdelight:wild_tomatoes` | `#c:is_hot/overworld` minus `#c:is_wet` (vanilla members: Desert, Badlands family, Savanna family, Jungle family, Mushroom Fields, Stony Peaks, Warm Ocean; modded biomes tagged into it also count). Rarity 1/100. | Drops tomato/tomato seeds; companion filler block is dead bush. |
| Wild Beetroots (Sea Beet) | `farmersdelight:wild_beetroots` | Beach, Snowy Beach. Rarity 1/30. | Drops vanilla beetroot/beetroot seeds; shares its feature with Sandy Shrub. |
| Wild Cabbage | `farmersdelight:wild_cabbages` | Beach, Snowy Beach. Rarity 1/30. | Drops cabbage/cabbage seeds. |
| Wild Carrot | `farmersdelight:wild_carrots` | Temperate Overworld (as Onion). Rarity 1/120. | Drops vanilla carrot only. |
| Wild Onion | `farmersdelight:wild_onions` | Same temperate-overworld tag. Rarity 1/120. | Drops onion directly, or rarely vanilla allium. |
| Wild Potato | `farmersdelight:wild_potatoes` | Cold Overworld (`#minecraft:is_overworld` minus `#c:is_underground`, temperature 0.1–0.3). Rarity 1/100. | Drops vanilla potato. |
| Wild Rice | `farmersdelight:wild_rice` | `#c:is_wet/overworld` minus underground (vanilla members: Swamp, Mangrove Swamp, Jungle family, Beach, Lush/Dripstone Caves; modded biomes tagged into it also count). Rarity 1/20. | Drops rice or itself. |

## Fintastic

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Aquatic Moss Carpet | `fintastic:aquatic_moss_carpet` | Overworld — any Jungle, any Swamp, or any biome tagged `#c:is_lush` (e.g. Lush Caves). That feature's `aquatic_moss_vegetation` is a weighted pick including `aquatic_moss_carpet` (weight 25) alongside `aquatic_moss_phyllid` and vanilla seagrass. | Also independently craftable (a recipe exists), but the biome-tag placement above is the natural source. |
| Aquatic Moss Phyllid | `fintastic:aquatic_moss_phyllid` | #minecraft:is_jungle + #c:is_swamp + #c:is_lush, Overworld (underwater) | Placed as a 60%-chance decoration on top of naturally-generating Aquatic Moss patches (`add_aquatic_moss` → `aquatic_moss_placed`). |
| Duckweed | `fintastic:duckweed` | #c:is_swamp (all swamps), Overworld | `add_duckweed` biome_modifier → `duckweed_placed` (top_layer_modification step). |
| Hornwort | `fintastic:hornwort` | minecraft:river only, Overworld | Only 1 biome, named directly rather than via tag. |
| Lotus | `fintastic:lotus` | #c:is_swamp + #minecraft:is_jungle (+ modded `atmospheric:rainforest` if present, not installed here), Overworld | `add_lotus` biome_modifier, `OCEAN_FLOOR_WG` heightmap, count 4/chunk. |
| Lotus Pad | `fintastic:lotus_pad` | Same as Lotus | Same shared feature. |
| Sea Grapes (plant) | `fintastic:sea_grapes_plant` | Not placed directly by worldgen | One of 5 weighted outcomes (~13%) when bone-mealing an existing, naturally-growing Green Algae patch in freshwater biomes — not its own scattered feature. |

## Hearth and Harvest

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Blueberries | `hearthandharvest:blueberries` | Temperate Overworld (`#minecraft:is_overworld` minus Lush Caves/Mushroom Fields, temp 0.4–0.9), via a wild bush that spawns already mature. Rarity 1/50. | Uses Farmer's Delight's `wild_crop` feature type. No seeds tag at all — may be wild-foraging-only, unlike most other fruit here. |
| Cherry | `hearthandharvest:cherry` | Cherry Grove (Overworld): Fruiting Cherry Trees, 0–1 per chunk | Hangs from naturally grown Fruiting Cherry leaves; pick by hand or knock down with a projectile for 1–3. Also a 2% drop from vanilla cherry leaves without shears. About 1 in 20 ripe pickings adds a Sweet Cherry (`environmental:cherries`). |
| Green Grapes | `hearthandharvest:green_grapes` | Wild Green Grapes block-break drop; also farmed. | Self-seeding (`minecraft:villager_plantable_seeds` directly), no separate seed item. |
| Peanut | `hearthandharvest:peanut` | Wild Peanuts block-break drop; also farmed. | Self-seeding, no separate seed item. |
| Raspberry | `hearthandharvest:raspberry` | Same temperate-overworld mechanic as Blueberries. Rarity 1/50. | No seeds tag — same wild-foraging-only caveat as Blueberries. |
| Red Grapes | `hearthandharvest:red_grapes` | Wild Red Grapes block-break drop; also farmed. | Self-seeding, no separate seed item. |
| Wild Cotton | `hearthandharvest:wild_cotton` | `#c:is_dry/overworld` (vanilla members: Desert, Badlands family, Savanna family; modded biomes tagged into it also count). Rarity 1/120. | Drops cotton/cotton seeds. |
| Wild Green Grapes | `hearthandharvest:wild_green_grapes` | `#c:is_hot/overworld` (vanilla members: Desert, Badlands family, Savanna family, Jungle family, Mushroom Fields, Stony Peaks, Warm Ocean; modded biomes tagged into it also count). Rarity 1/120. | Drops green grapes. |
| Wild Peanuts | `hearthandharvest:wild_peanuts` | `#c:is_temperate/overworld` (vanilla members: Plains, Sunflower Plains, Forest, Birch/Flower/Dark Forest, Cherry Grove, Meadow, Swamp, Mangrove Swamp, Beach, Ocean; modded biomes tagged into it also count). Rarity 1/120. | Drops peanut; filler block is Farmer's Delight's sandy shrub. |
| Wild Red Grapes | `hearthandharvest:wild_red_grapes` | `#c:is_cold/overworld` (vanilla members: Taiga family, Snowy Plains/Taiga/Slopes, Grove, Ice Spikes, Windswept Hills/Forest, peaks, cold/frozen oceans; modded biomes tagged into it also count). Rarity 1/120. | Drops red grapes. |
| Wild Hops | `hearthandharvest:wild_hops` | `#minecraft:is_forest` in the Overworld, excluding Lush Caves and Mushroom Fields. Vanilla members: Forest, Flower Forest, Birch Forest, Old Growth Birch Forest, Dark Forest, Grove. Backport members: Pale Garden, Dappled Forest. Plus about 35 modded forests from Dreamwoods, Regions Unexplored, Environmental and Autumnity (Maple Forest). Rarity 1/120. | Uses Farmer's Delight's `wild_crop` feature. Breaking it drops 1–3 Hops (Fortune adds more). Shears or Silk Touch give the Wild Hops block, which you plant on a trellis. |

## HerbalBrews

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Wild Coffee | `herbalbrews:wild_coffee_plant` | Same `#minecraft:is_jungle` tag as Hibiscus. Rarity 1/44. | Drops coffee beans. |
| Wild Rooibos | `herbalbrews:wild_rooibos_plant` | `#minecraft:is_savanna` (Savanna, Savanna Plateau, Windswept Savanna). Rarity 1/44. | Drops rooibos leaf. |
| Wild Yerba Mate | `herbalbrews:wild_yerba_mate_plant` | Same `#minecraft:is_mountain` tag as Lavender. Rarity 1/44. | Drops yerba mate leaf. |

## Hexalia

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Ancient Seed | `hexalia:ancient_seed` | **Not a plant — Jungle Temple loot only (code-injected)** | Hardcoded 35% chance added to the built-in Jungle Temple loot table via Architectury's loot event API; only used as a Ritual Table ingredient, never planted. |
| Ghost Fern | `hexalia:ghost_fern` | Wild worldgen — Dark Forest, Overworld | Also a Mutandis-bridge target: fern → ghost_fern. |
| Heartseed | `hexalia:heartseed` | **Not a plant — Ritual-crafted taming item** | Right-click an untamed tameable animal to instantly tame it; no worldgen presence, not planted. |
| Mandrake | `hexalia:mandrake` | Wild **and** farmed — Meadow, Flower Forest, Birch Forest, Old Growth Birch Forest | Wild feature via `#hexalia:has_floral_vegetation`; also grown from seeds on farmland (pack override makes the mature crop also drop Hexerei Mandrake). |
| Rabbage | `hexalia:rabbage` | **Not natural — farmed only, no wild spawn** | No worldgen of any kind. Seeds come from a Ritual Table recipe or Herbalist Hut chest loot. |
| Saltsprout | `hexalia:saltsprout` | Wild worldgen — Desert, Badlands, Savanna, Windswept Savanna, Overworld | Also a Mutandis-bridge target: cactus → saltsprout. |
| Siren Kelp | `hexalia:siren_kelp` | Wild worldgen — all 9 ocean biome variants, Overworld | Also a Mutandis-bridge target: kelp → siren_kelp. |
| Sunfire Tomato | `hexalia:sunfire_tomato` | Wild **and** farmed — Desert, Badlands, Savanna, Windswept Savanna | Wild feature via `has_dry_biome_vegetation`; also farmed from seeds. |
| Wild Mandrake | `hexalia:wild_mandrake` | Meadow, Flower Forest, Birch Forest, Old Growth Birch Forest, and Regions Unexplored's Silver Birch Forest and Wisteria Grove (Overworld). Rarity 1/10. | Placed via `#hexalia:has_floral_vegetation`. This is the wild block behind the existing Mandrake row. Breaking it always drops Mandrake Seeds, never the block, even with Silk Touch. |

## Hexerei

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Belladonna Plant | `hexerei:belladonna_plant` | Wild worldgen — Swamp-tagged biomes (`#c:is_swamp`: Swamp + Mangrove Swamp), Overworld | A `simple_random_selector` feature picks 1 of \{yellow_dock_bush, mugwort_bush, belladonna_plant, mandrake_plant\} per placement. |
| Flowering Lily Pad | `hexerei:flowering_lily_pad` | Overworld — any Swamp biome (`#c:is_swamp` tag). That placed feature runs a `random_patch` of the block on world-surface heightmap. | Distinct block from `regions_unexplored:flowering_lily_pad` below — both mods add their own lily pad. |
| Mandrake Plant | `hexerei:mandrake_plant` | Wild worldgen — same swamp pool | Same shared feature. |
| Mugwort Bush | `hexerei:mugwort_bush` | Wild worldgen — same swamp pool | Same shared feature. |
| Willow Vines | `hexerei:willow_vines` | **Likely natural, moderate confidence only** | No standalone biome_modifier/placed_feature/recipe exists; most likely baked directly into the willow tree's NBT structure templates alongside the tree, but this wasn't independently confirmed by opening the binary NBT. |
| Yellow Dock Bush | `hexerei:yellow_dock_bush` | Wild worldgen — same swamp pool | Same shared feature. |

## Hollowmarch

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Petrified Azalea | `hollowmarch:petrified_azalea` | Same as Desert Lily | Same desert structure set, no dedicated worldgen feature. |

## Meadow

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Eriophorum | `meadow:eriophorum` | Meadow | `eriophorum_field_patch` |
| Small Fir | `meadow:small_fir` | Meadow | `small_fir_patch` |
| Tall Eriophorum | `meadow:tall_eriophorum` | Meadow | Same patch as Eriophorum |

## More Sniffer Flowers

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Corrupted Grass | `moresnifferflowers:corrupted_grass` | Unknown — no `configured_feature`/`placed_feature`/biome modifier, no recipe, no loot-table source found. Not covered by the mod's data-driven `Corruptable` block datamap, which only pairs terrain blocks (logs, leaves, deepslate, dirt, `grass_block`, stone) — short-grass/tall-grass/nether-wart equivalents are absent from it. | Likely appears via the mod's Corruption-spread mechanic (Bobling/Corrupted Sludge infecting terrain near a Vivicus tree) through a code path not confirmed in the data files checked. |
| Corrupted Tall Grass | `moresnifferflowers:corrupted_tall_grass` | Unknown — same reasoning as Corrupted Grass. |  |
| Corrupted Wart | `moresnifferflowers:corrupted_wart` | Unknown — same reasoning as Corrupted Grass; a `CorruptedWartBlock` class exists but no data-driven placement/corruption pairing was found for it. |  |
| Giant Nether Wart | `moresnifferflowers:giant_netherwart` | Not natural — a "Giant Crop" Bonmeel output. Apply a Jar of Bonmeel to a fully-grown 3×3 grid of Nether Wart to create this block. |  |

## Mystic's Biomes

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Beach Grass / Tall Beach Grass | `mysticsbiomes:beach_grass`, `mysticsbiomes:tall_beach_grass` | Lagoon (replaces Beach) |  |
| Desert Grass / Tall Desert Grass | `mysticsbiomes:desert_grass`, `mysticsbiomes:tall_desert_grass` | Lush Oasis (replaces Desert) |  |
| Saguaro Cactus | `mysticsbiomes:saguaro_cactus` | Lush Oasis | `patch_saguaro_cactus` |
| Lavender Blossoms | `mysticsbiomes:lavender_blossoms` | Lavender Meadow (Overworld, replaces Meadow) | **A leaves block, not a flower.** It's the foliage of Lavender Blossom trees. Shears or Silk Touch drop it. Otherwise it drops a Lavender Blossom Sapling (5%) and sticks. |
| Pink Cherry Blossoms | `mysticsbiomes:pink_cherry_blossoms` | Bamboo Blossom Forest (Overworld, replaces Snowy Taiga) | Leaves of Pink Cherry trees (`trees_cherry`: 20% chance plus the default). Shears or Silk Touch drop it. Otherwise it drops a sapling (5%) and sticks. |
| White Cherry Blossoms | `mysticsbiomes:white_cherry_blossoms` | Bamboo Blossom Forest (Overworld, replaces Snowy Taiga) | Leaves of White Cherry trees (`trees_cherry`, 50%). Same drops as Pink. |
| Strawberry Blossoms | `mysticsbiomes:strawberry_blossoms` | Strawberry Fields (Overworld, replaces Sunflower Plains) | Leaves of Strawberry Blossom trees. Shears or Silk Touch drop it. Otherwise it drops a sapling (5%) and sticks. |

## Nether Depths Upgrade

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Crimson Kelp | `netherdepthsupgrade:crimson_kelp` | All Nether biomes (`#minecraft:is_nether`) at y 1–39, with an extra higher-density pass restricted to Crimson Forest | code feature (`netherdepthsupgrade:crimson_kelp_feature`) added via NeoForge `add_features` biome modifiers; block set (kelp/kelp_plant/kelp_block) mirrors vanilla ocean kelp, strongly implying it grows in lava |
| Crimson Seagrass | `netherdepthsupgrade:crimson_seagrass` | All Nether biomes at y 1–39 (5 height variants: simple/short/slightly-less-short/mid/tall), with an extra tall-variant density pass restricted to Crimson Forest | same mechanism as Crimson Kelp |
| Warped Kelp | `netherdepthsupgrade:warped_kelp` | All Nether biomes at y 1–39, with an extra higher-density pass restricted to Warped Forest | mirrors Crimson Kelp |
| Warped Seagrass | `netherdepthsupgrade:warped_seagrass` | All Nether biomes at y 1–39 (5 height variants), with an extra tall-variant density pass restricted to Warped Forest | mirrors Crimson Seagrass |

## Quark

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Chorus Twist | `quark:chorus_twist` | **Natural.** Quark's "Chorus Vegetation" module (enabled), **The End**: End Highlands 100% chance, End Midlands 20% chance, other End biomes 0% per this pack's config. | Decorative chorus-plant growth, not the vanilla Chorus Plant/Flower. |
| Chorus Weeds | `quark:chorus_weeds` | **Natural.** Same feature/biomes as Chorus Twist. | The mod's own JEI hint text ("uncommon spawns in the barrens of the outer end") describes Quark's *default* behavior — this pack's actual config (0% in non-Highlands/Midlands End biomes) overrides that. |
| Cut Vines | `quark:cut_vine` | Not natural worldgen — obtained by **shearing a vanilla Vine block** (Quark's "Shear Vines" tweak, enabled). | The underlying vanilla Vine generates normally (jungles, swamps, etc.); Cut Vine itself has no separate spawn. |
| Glow Lichen Growth | `quark:glow_lichen_growth` | **Natural.** Same Glimmering Weald biome, placed on deepslate faces near air pockets deep underground. | JEI hint: "Found in the rare Glimmering Weald biome deep underground." |

## Regions Unexplored

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Acacia Shrub | `regions_unexplored:acacia_shrub` | Baobab Savanna, Dry Bushland, Outback |  |
| Ashen Grass | `regions_unexplored:ashen_grass` | Ashen Woodland |  |
| Ashen Shrub | `regions_unexplored:ashen_shrub` | Ashen Woodland |  |
| Birch Shrub | `regions_unexplored:birch_shrub` | Windswept Maple Forest (replaces Windswept Forest) |  |
| Blackwood Shrub | `regions_unexplored:blackwood_shrub` | Blackwood Taiga |  |
| Bladed Grass / Bladed Tall Grass | `regions_unexplored:bladed_grass`, `regions_unexplored:bladed_tall_grass` | Ancient Delta | Same feature |
| Brimsprout | `regions_unexplored:brimsprout` | Infernal Holt (Nether, replaces Basalt Deltas) |  |
| Brimwood Shrub | `regions_unexplored:brimwood_shrub` | Infernal Holt | Own dedicated feature |
| Cattail | `regions_unexplored:cattail` | Fen (replaces Swamp), Muddy River (replaces River) |  |
| Cherry Shrub | `regions_unexplored:cherry_shrub` | Bamboo Forest (replaces Bamboo Jungle, wt 100) |  |
| Clover | `regions_unexplored:clover` | Clover Plains (replaces Plains) |  |
| Cobalt Roots | `regions_unexplored:cobalt_roots` | Blackstone Basin (Nether, replaces Crimson Forest) |  |
| Cypress Shrub | `regions_unexplored:cypress_shrub` | Bayou, Old Growth Bayou |  |
| Dark Oak Shrub | `regions_unexplored:dark_oak_shrub` | Blackwood Taiga |  |
| Dead Pine Shrub | `regions_unexplored:dead_pine_shrub` | Fen (replaces Swamp), Towering Cliffs |  |
| Dead Shrub | `regions_unexplored:dead_shrub` | Marsh |  |
| Dead Steppe Shrub | `regions_unexplored:dead_steppe_shrub` | Steppe (own climate niche), Outback (replaces Desert) |  |
| Deepslate Prismoss | `regions_unexplored:deepslate_prismoss` | Prismachasm (Overworld cave biome) | Placed via a surface generation rule, not a vegetation feature |
| Dorcel | `regions_unexplored:dorcel` | Infernal Holt |  |
| Duckweed | `regions_unexplored:duckweed` | Fen, Marsh (both replace Swamp) |  |
| Eucalyptus Shrub | `regions_unexplored:eucalyptus_shrub` | Eucalyptus Forest |  |
| Flowering Lily Pad | `regions_unexplored:flowering_lily_pad` | Overworld — Bayou, Old Growth Bayou. |  |
| Flowering Shrub | `regions_unexplored:flowering_shrub` | Overworld — Flower Forest. Via Lithostitched `lithostitched:add_features` injecting `regions_unexplored:vanilla_changes/shrub_group/flower_forest`, a `lithostitched:weighted_selector` where `flowering_shrub` has weight 6 vs. oak/birch shrub. | Not present in any other shrub_group biome file (forest, taiga, jungle, etc. only get oak/birch/regional wood shrubs). |
| Frozen Grass | `regions_unexplored:frozen_grass` | Frozen Pine Taiga, Icy Heights, Spires |  |
| Glister Bulb | `regions_unexplored:glister_bulb` | Glistering Meadow (Nether, replaces Soul Sand Valley) |  |
| Glistering Fern | `regions_unexplored:glistering_fern` | Nether — Glistering Meadow (RU biome, `dimension: minecraft:the_nether`, `enabled: true`, replaces Soul Sand Valley). | — |
| Glistering Ivy | `regions_unexplored:glistering_ivy` | Nether — Glistering Meadow, same mechanism as fern. | — |
| Glistering Sprout | `regions_unexplored:glistering_sprout` | Nether — Glistering Meadow, same mechanism. | — |
| Glistering Wart | `regions_unexplored:glistering_wart` | **Not natural — no obtain route found.** | Checked the entire jar for `glistering_wart`: only blockstate/model/lang/loot-table/tool-tag entries exist. No `configured_feature`/`placed_feature`, no crafting recipe, no structure reference, and it is not a growth stage of `glistering_sprout` (both blockstates have zero block-state properties, so there's no age/stage relationship). Appears to be an unused or reserved block as of this jar version. |
| Golden Larch Shrub | `regions_unexplored:golden_larch_shrub` | same 3 Taiga biomes |  |
| Grass Sprouts | `regions_unexplored:grass_sprouts` | Baobab Savanna, Blackwood Taiga, Steppe |  |
| Joshua Shrub | `regions_unexplored:joshua_shrub` | Joshua Desert |  |
| Jungle Shrub | `regions_unexplored:jungle_shrub` | Rainforest, Sparse Rainforest, Rocky Reef, Tropics | Also vanilla Jungle/Bamboo Jungle via `vanilla_changes` |
| Kapok Shrub | `regions_unexplored:kapok_shrub` | Rainforest, Sparse Rainforest |  |
| Kapok Vines | `regions_unexplored:kapok_vines` | unknown — no configured/placed feature references it; only loot table found. Likely a code-level tree decorator on Kapok trees, unconfirmed |  |
| Larch Shrub | `regions_unexplored:larch_shrub` | Boreal Taiga, Cold Boreal Taiga, Old Growth Boreal Taiga, Old Growth Golden Boreal Taiga |  |
| Lavender Wisteria Shrub | `regions_unexplored:lavender_wisteria_shrub` | Wisteria Grove |  |
| Lavender Wisteria Vines | `regions_unexplored:lavender_wisteria_vines` | Wisteria Grove | Hangs from the large Wisteria tree variant |
| Magnolia Shrub / Pink / White Magnolia Shrub | `regions_unexplored:*magnolia_shrub` | Magnolia Woodland |  |
| Mallow | `regions_unexplored:mallow` | Dry Bushland, Joshua Desert, Outback (replaces Desert) |  |
| Mangrove Shrub | `regions_unexplored:mangrove_shrub` | Mangrove Swamp (vanilla biome) |  |
| Maple Leaf Litter (+ Orange/Red/Silver Birch/Enchanted Birch variants) | `regions_unexplored:*_leaf_litter` | dropped as noise (leaf litter, not a plant item) | see "Dropped from input" |
| Maple Shrub / Orange / Red Maple Shrub | `regions_unexplored:*maple_shrub` | Autumnal Maple Forest, Maple Forest |  |
| Mycotoxic Grass | `regions_unexplored:mycotoxic_grass` | Mycotoxic Undergrowth | Also spreads via bonemeal on Mycotoxic Nylium (95% weight vs 5% Yellow Bioshroom) |
| Mycotoxic Moss | `regions_unexplored:mycotoxic_moss` | unknown — no configured/placed feature, biome, or bonemeal entry references it; only a loot table exists |  |
| Oak Shrub | `regions_unexplored:oak_shrub` | Maple Forest, Old Growth Forest, Orchard, Windswept Maple Forest |  |
| Palm Shrub | `regions_unexplored:palm_shrub` | Rainforest, Rocky Reef, Sparse Rainforest, Tropics |  |
| Pine Shrub | `regions_unexplored:pine_shrub` | Fen, Frozen Pine Taiga, Fungal Fen, Icy Heights, Mountains, Pine Slopes, Pine Taiga, Towering Cliffs |  |
| Prismoss / Prismoss Sprout | `regions_unexplored:prismoss`, `regions_unexplored:prismoss_sprout` | Prismachasm |  |
| Redstone Bud | `regions_unexplored:redstone_bud` | Overworld (underground) — Redstone Caves, Redstone Abyss cave biomes. Feature `regions_unexplored:patch/redstone_bud` listed directly in both biomes' feature lists; placement uses an `environment_scan`/`has_sturdy_face` to stick to ceilings/walls. `redstone_caves` is `special_enabled: true` in config. |  |
| Redstone Bulb | `regions_unexplored:redstone_bulb` | Same two biomes as Redstone Bud (Redstone Caves, Redstone Abyss), via `regions_unexplored:patch/redstone_bulb`. | Flagging in case you'd rather treat this one as a mineral/decoration than a plant. |
| Redwood Shrub | `regions_unexplored:redwood_shrub` | Redwoods, Sparse Redwoods |  |
| Saguaro Cactus / Saguaro Cactus Flower | `regions_unexplored:saguaro_cactus`, `regions_unexplored:saguaro_cactus_flower` | Saguaro Desert (replaces Desert, wt 50) |  |
| Sandy Grass | `regions_unexplored:sandy_grass` | Grassy Beach, Joshua Desert, Saguaro Desert |  |
| Sandy Tall Grass | `regions_unexplored:sandy_tall_grass` | unknown — no worldgen feature references it directly (only `sandy_grass` does); likely grows by aging/bonemealing Sandy Grass the way vanilla short grass becomes tall grass, unconfirmed |  |
| Small Desert Shrub | `regions_unexplored:small_desert_shrub` | Dry Bushland, Joshua Desert, Outback, Steppe |  |
| Spanish Moss | `regions_unexplored:spanish_moss` | unknown — no configured/placed feature or biome_modifier references it; only a loot table and the `replaceable_blocks` tag exist. Possibly placed via hardcoded Java tree decorator not expressed in JSON |  |
| Spruce Shrub | `regions_unexplored:spruce_shrub` | Cold Deciduous Forest, Maple Forest, Shrubland (replaces Plains), Spires |  |
| Steppe Grass / Steppe Tall Grass | `regions_unexplored:steppe_grass`, `regions_unexplored:*_tall_grass` | Steppe, Outback |  |
| Steppe Shrub | `regions_unexplored:steppe_shrub` | unknown — no worldgen feature found; only tags (grass/replaceable/compostable) and a loot table |  |
| Tassel | `regions_unexplored:tassel` | Chalk Cliffs, Orchard, Silver Birch Forest |  |
| Windswept Grass | `regions_unexplored:windswept_grass` | Grassland (replaces Plains) |  |
| Wisteria Branch | `regions_unexplored:wisteria_branch` | Overworld — Wisteria Grove, Mauve Hills, Rocky Meadow. | Not the same as the hanging `*_wisteria_vines` (a separate `hanging_vines` decorator on the same trees) — `wisteria_branch` is the falling/attached branch decoration specifically. |

## Ribbits

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Lush Lily Pad | `ribbits:giant_lilypad` | #c:is_swamp (Swamp, Mangrove Swamp), Overworld | Decorates the Ribbit Village structure; placed via the mod's own custom vegetation-feature code tied to village generation, not the standard biome vegetal_decoration step — only appears near/in Ribbit Villages. |

## Roots

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Assorted Seeds | `roots:assorted_seeds` | **Not natural — crafted food item, not a plant** | Any 4 `#c:seeds` items → 4x assorted seeds; a cooking ingredient, not plantable. |
| Aubergine | `roots:aubergine` | Wild **and** farmed | Dropped by breaking the wild `wild_aubergine` block, or harvested from a farmed crop. |
| Cloud Berry | `roots:cloud_berry` | **Not natural worldgen — Pyre ritual craft only** | `lightning_rod + sugar + leaves + wool + logs → 2x cloud_berry`. Plantable on ordinary farmland afterward. |
| Cooked Seeds | `roots:cooked_seeds` | **Not natural — cooked food item, not a plant** | Smelted/smoked from Assorted Seeds. |
| Creeping Grove Moss | `roots:creeping_grove_moss` | **Not natural worldgen — spreads via Grove Spores item** | Right-clicking Grove Spores places it only adjacent to an existing patch or near water; no configured_feature/placed_feature exists for it. |
| Dewgonia | `roots:dewgonia` | **Not natural worldgen — Pyre ritual craft only** | `water_bucket + clay + seagrass + sugar_cane + kelp → 2x dewgonia`. Plantable afterward. |
| Grove Moss | `roots:grove_moss` | Byproduct of breaking Creeping/Hanging Grove Moss | Not itself a worldgen block or a plantable seed. |
| Hanging Grove Moss | `roots:hanging_grove_moss` | Wild worldgen — effectively all Overworld biomes (`#roots:has_hanging_moss` resolves to `#minecraft:is_overworld`) | Custom ceiling-hanging placement feature, like vines. |
| Inferno Bulb | `roots:inferno_bulb` | **Not natural worldgen — Pyre ritual craft only** | `magma_cream + netherracks + coals + stick + brick → 2x inferno_bulb`. Plantable afterward. |
| Moonglow | `roots:moonglow` | **Not natural worldgen — Pyre ritual craft only** | `blue_orchid + glass + silver/iron nuggets + grove_moss → moonglow + 2x moonglow_seeds` (guaranteed). |
| Pereskia | `roots:pereskia` | **Not natural worldgen — Pyre ritual craft only** | `poppy + sugar + apple + redstone + aubergine → pereskia + 2x pereskia_bulb` (guaranteed). |
| Spiritleaf | `roots:spiritleaf` | **Not natural worldgen — Runic Block transmutation of mature Beetroots** | Using a Runic tool on fully-grown vanilla beetroots converts the crop block; 60% chance of also yielding spiritleaf alongside guaranteed seeds. |
| Stalicripe | `roots:stalicripe` | **Not natural worldgen — Pyre ritual craft only** | `glow_lichen + tuff + deepslate_cobblestones + flint + raw_iron → 2x stalicripe`. Plantable afterward. |
| Wild Roots (block) | `roots:wild_roots` | Wild worldgen — broad forest/taiga/jungle/savanna/swamp coverage + underground (all Overworld), via two biome_modifiers | This is the true wild-generating form; breaking it drops 1–3 Wildroot (item) plus a mossy-variant chance of Grove Spores. |
| Wildewheet | `roots:wildewheet` | **Not natural worldgen — Runic Block transmutation of mature Wheat** | Runic tool on fully-grown vanilla wheat → guaranteed wildewheet seeds + 60% chance of wildewheet. |

## Supplementaries

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Flax | `supplementaries:flax` | Not natural — a farmed crop grown from planted Flax Seeds; the wild/natural form is Wild Flax, above. |  |

## The Twilight Forest

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Blackberry Bush | `twilightforest:blackberry_bush` | Dense Forest, Dense Mushroom Forest, Firefly Forest, Mushroom Forest, Swamp |  |
| Blightberry / Duskberry / Skyberry / Stingberry Bush | `twilightforest:*_bush` | Twilight Forest — only inside **Dark Towers** | Not in any biome feature list |
| Blueberry Bush | `twilightforest:blueberry_bush` | Dense Forest, Forest, Highlands, Mushroom Forest, Snowy Forest |  |
| Burnt Thorns | `twilightforest:burnt_thorns` | Not natural | right-clicking (or channeling via `releaseUsing`) the Lamp of Cinders item on a `BROWN_THORNS` or `GREEN_THORNS` block converts it in place to `BURNT_THORNS`. No worldgen feature or biome_modifier places it directly. |
| Clover Patch | `twilightforest:clover_patch` | unknown — same situation as Moss Patch |  |
| Green Thorns | `twilightforest:green_thorns` | Twilight Forest dimension — Thornlands biome, but **only** as a Final Castle structure decoration, not from the general `ThornFeature` bramble growth. Decompiled `FinalCastleFoundation13ComponentThorns.makeThornBranch` places `TFBlocks.GREEN_THORNS` for the branch offshoots of the thorn-vines it wraps around the castle's foundation towers. | Structure-locked: you'll only find it near/on the Final Castle, not in ordinary Thornlands terrain. |
| Huge Lily Pad / Huge Water Lily | `twilightforest:huge_lily_pad`, `twilightforest:huge_water_lily` | Swamp |  |
| Huge Stalk | `twilightforest:huge_stalk` | Not natural | this is the Twilight Forest "magic beanstalk" — a player plants a Giant's magic bean, and a block-entity ticker grows the `huge_stalk` column upward over time toward the Cloud/Giant area. Not placed by any worldgen feature. |
| Maloberry Bush | `twilightforest:maloberry_bush` | Snowy Forest | Only biome that has it |
| Moss Patch | `twilightforest:moss_patch` | unknown — no configured/placed feature references it; only a loot table and a soup recipe. Possibly scattered by the code-driven Hollow Log/Stump/Grove Ruins generators, unconfirmed |  |
| Raspberry Bush | `twilightforest:raspberry_bush` | Clearing, Dense Forest, Mushroom Forest, Swamp |  |
| Thorns (brown_thorns) | `twilightforest:brown_thorns` | Twilight Forest dimension — Thornlands biome. also separately used as the thorn-vine wrapping decoration on the Final Castle structure's foundation towers. | en_us lang name for this block is literally "Thorns" (not "Brown Thorns"). |
| Torchberry Plant | `twilightforest:torchberry_plant` | Nearly all Twilight Forest surface biomes (Clearing, Dark Forest(+Center), Dense Forest, Dense Mushroom Forest, Enchanted Forest, Fire Swamp, Firefly Forest, Forest, Glacier, Mushroom Forest, Oak Savannah, Snowy Forest, Spooky Forest, Swamp, Underground) | Essentially ubiquitous |
| ~~Minoshroom Boss Spawner~~ / ~~Minoshroom Trophy~~ | `twilightforest:—` | Dropped as noise (boss-fight utility blocks, not plants) |  |

## Trails and Tales Plus

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Cherry Vines | `trailsandtalesplus:cherry_vine` | Not natural worldgen — crafted shapeless from 1× vanilla `minecraft:cherry_leaves` → 6× Cherry Vines. | The source leaves come from naturally-generating vanilla Cherry Grove trees. |
| Pitcher Pod | `trailsandtalesplus:pitcher_pod` | Not natural worldgen — this mod's own reimplementation of Pitcher Pod, crafted 1:3 from `trailsandtalesplus:pitcher_block` (the topmost segment of a grown Pitcher Plant crop). | Distinct namespace from vanilla `minecraft:pitcher_pod`. |
| White Cherry Vines | `trailsandtalesplus:white_cherry_vine` | Not natural worldgen — crafted shapeless from 1× White Cherry Leaves → 6× White Cherry Vines. | Source leaves come from the mod's own naturally-generating White Cherry tree (see above). |

## Wetland Whimsy

| Item | ID | Where it spawns / how to get it | Notes |
|---|---|---|---|
| Cordgrass | `wetland_whimsy:cordgrass` | **Natural.** `minecraft:swamp` (via `cordgrass_patch`, added by the `swamp_vegetation` biome modifier) and **Marsh** (via `super_thick_cordgrass_patch`, part of the biome's own feature list). Overworld. |  |
| Pennywort | `wetland_whimsy:pennywort` | **Natural.** `minecraft:swamp` only (via `pennywort_patch`, added by the `swamp_vegetation` biome modifier). Overworld. | Not present in the Marsh biome's own feature list, despite the vault note describing it as "Marsh flora" — the actual placed-feature data only wires it into vanilla Swamp. |
