ServerEvents.tags('item', event => {

	// delicious in maze, replaceInput breaks the compound ingredient
	event.add('fabled_wylds:maze_mushrooms',
		'minecraft:brown_mushroom',
		'minecraft:red_mushroom',
		'twilightforest:mushgloom'
	)

	//Raw Bacon
	event.add('farm_and_charm:raw_bacon',
		'farmersdelight:bacon'
	)

		//pasta
	event.add('farm_and_charm:pasta',
		'farmersdelight:raw_pasta'
	)

	// Pearls for Pearl Necklaces etc
	event.add('c:pearls',
		'crittersandcompanions:pearl',
		'starcatcher:pearl'
	)

	event.add('c:dusts/salt',
		'hearthandharvest:salt',
		'hexalia:salt'
	)

	// dawn of time carpets, for the altar
	event.add('minecraft:wool_carpets', '#minecraft:carpets')

	// any glowshroom, for the cluttered terrariums
	event.add('fabled_wylds:glowshrooms',
		'quark:glow_shroom',
		'betterend:mossy_glowshroom_sapling',
		'mushroomquest:blue_glowshroom_item',
		'mushroomquest:green_glowshroom_item',
		'mushroomquest:pink_glowshroom_item'
	)

	// livestock land salting
	event.add('c:salt',
		'hearthandharvest:salt'
	)

	// only thing in here was nuked
	event.add('c:flour',
		'hearthandharvest:flour'
	)

	// Eyes tags for Enderman Overhaul recipes plus an FTB Filter system quest
	event.add('c:eyes',
		'endrem:evil_eye',
		'endrem:cursed_eye',
		'endrem:rogue_eye',
		'endrem:old_eye',
		'endrem:nether_eye',
		'endrem:lost_eye',
		'endrem:corrupted_eye',
		'endrem:cold_eye',
		'endrem:black_eye',
		'endrem:guardian_eye',
		'endrem:magical_eye',
		'endrem:wither_eye',
		'endrem:witch_eye',
		'endrem:undead_eye',
		'endrem:exotic_eye',
		'endrem:cryptic_eye',
		'endrem:fishing_eye',
		'endrem:potato_eye',
		'endrem:trial_eye',
		'endrem:sculk_eye',
		'endrem:ominous_eye'
	)

	//Strawberry tagging for Bakery Recipes
	event.add('c:fruits/strawberries',
		'mysticsbiomes:sweet_strawberry')

	// Organic materials for Compost Recipe
	event.add('c:compost',
		'farmersdelight:organic_compost', 
		'farm_and_charm:compost',
		'farmersdelight:tree_bark',
		'minecraft:rotten_flesh',
		'mysticsbiomes:maple_leaf_pile',
		'mysticsbiomes:orange_maple_leaf_pile',
		'mysticsbiomes:yellow_maple_leaf_pile',
		'regions_unexplored:maple_leaf_pile',
		'regions_unexplored:red_maple_leaf_pile',
		'regions_unexplored:orange_maple_leaf_pile',
		'regions_unexplored:enchanted_birch_leaf_pile',
		'regions_unexplored:silver_birch_leaf_pile'
	)

	// Dirt for Compost Recipe
	event.add('c:dirt',
		'minecraft:dirt',
		'minecraft:coarse_dirt',
		'minecraft:rooted_dirt',
		'minecraft:podzol',
		'regions_unexplored:ashen_dirt',
		'regions_unexplored:peat_dirt',
		'regions_unexplored:peat_coarse_dirt',
		'regions_unexplored:silt_dirt',
		'regions_unexplored:silt_coarse_dirt',
		'farm_and_charm:packed_dirt')


	//Jam Tagging
	event.add('c:jams',
		'bakery:strawberry_jam',
		'bakery:sweetberry_jam',
		'bakery:glowberry_jam',
		'bakery:apple_jam',
		'hearthandharvest:cherry_jam'
	)

	//marble (dot marble is nuked)
	event.add('fabled_wylds:marble',
		'cluttered:raw_marble',
		'cluttered:marble_polished',
		'tombstone:white_marble',
		'tombstone:blue_marble',
		'tombstone:carmin_marble',
		'tombstone:dark_marble',
		'tombstone:green_marble'
	)

	event.add('fabled_wylds:marble_slabs',
		'cluttered:marble_slab',
		'tombstone:white_marble_slab',
		'tombstone:blue_marble_slab',
		'tombstone:carmin_marble_slab',
		'tombstone:dark_marble_slab',
		'tombstone:green_marble_slab'
	)

	//cheese wheels for fondue
	event.add('meadow:cheese_wheels',
		'meadow:sheep_cheese_wheel',
		'meadow:grain_cheese_wheel',
		'meadow:amethyst_cheese_wheel',
		'meadow:buffalo_cheese_wheel',
		'meadow:warped_cheese_wheel',
		'hearthandharvest:cheese_wheel',
		'hearthandharvest:goat_cheese_wheel'
	)

	//honey and syrup for dough
	event.add('c:syrups',
		'hearthandharvest:syrup_bottle',
		'minecraft:honey_bottle'
	)

	//chocolate for pancakes
	event.add('supplementaries:chocolate_bars',
		'bakery:chocolate_truffle'
	)
	event.add('c:foods/chocolate',
		'bakery:chocolate_truffle'
	)

	//Needles for spinning
	event.add('c:needles',
		'weaversparadise:needle',
		'enchanted:bone_needle'
	)

	//Silk for Spinning
	event.add('c:silk_fibers',
		'betterend:silk_fiber',
		'hexalia:silk_fiber'
	)

	//Barley
	event.add('c:crops/barley',
		'regions_unexplored:barley'
	)

	//Sea Crystals
	event.add('c:sea_crystals',
		'mermod:sea_crystal',
		'mermod:deep_sea_crystal_modifier',
		'minecraft:prismarine_crystals'
	)

	//Terrestrial Crystals
	event.add('c:terrestrial_crystals',
		'minecraft:amethyst_shard'
	)

	//Syrups
	event.add('supplementaries:pancake_syrup',
		'hearthandharvest:syrup_bottle'
	)

	//Glowberry jams
	event.add('c:glowberry_jam',
		'bakery:glowberry_jam'
	)

	//strawberries
	event.add('c:strawberries',
		'mysticsbiomes:sweet_strawberry'
	)

	event.add('c:fruits/strawberries',
		'farm_and_charm:strawberry'
	)

	event.add('c:dough',
		'farmersdelight:wheat_dough',
		'bakery:sweet_dough'
	)

	// no sweet dough pasta
	event.remove('farm_and_charm:dough', '#c:dough')
	event.add('farm_and_charm:dough',
		'farmersdelight:wheat_dough'
	)

	event.add('farm_and_charm:strawberry',
		'mysticsbiomes:sweet_strawberry'
	)

	//bun tag to bun

	event.add('c:bread_or_bun',
		'bakery:bun'
	)

	event.add('c:cheese',
		'hearthandharvest:cheese_slice',
		'hearthandharvest:goat_cheese_slice'
	)

	event.add('c:cheese_slices',
		'hearthandharvest:cheese_slice',
		'hearthandharvest:goat_cheese_slice',
		'meadow:sheep_cheese_slice',
		'meadow:grain_cheese_slice',
		'meadow:amethyst_cheese_slice',
		'meadow:buffalo_cheese_slice',
		'meadow:warped_cheese_slice',
		'trailandtales_delight:cheese_slice'
	)

	event.add('twilightforest:kobold_pacification_breads',
		'bakery:braided_bread',
		'bakery:crusty_bread',
		'bakery:toast',
		'bakery:baguette',
		'bakery:bread',
		'autumnity:pumpkin_bread',
		'farm_and_charm:farmers_bread',
		'hearthandharvest:corn_bread',
		'roots:wildewheet_bread',
		'delighto_flight:cloud_bread',
		'mynethersdelight:slices_of_bread',
		'reliquary:glowing_bread'
	)

	event.add('c:bread_or_bun',
		'minecraft:bread',
		'bakery:braided_bread',
		'bakery:crusty_bread',
		'bakery:toast',
		'bakery:baguette',
		'bakery:bread'
	)

	event.add('c:cooking_eggs',
		'minecraft:egg',
		'minecraft:blue_egg',
		'minecraft:brown_egg',
		'environmental:duck_egg',
		'mysticsbiomes:pink_egg',
		'mysticsbiomes:orange_egg',
		'mysticsbiomes:yellow_egg',
		'mysticsbiomes:lime_egg',
		'mysticsbiomes:cyan_egg',
		'mysticsbiomes:purple_egg',
		'autumnity:turkey_egg',
		'reanimal:pigeon_egg',
		'reanimal:crocodile_egg',
		'reanimal:kiwi_egg',
		'reanimal:ostrich_egg',
		'reanimal:toucan_egg',
		'reanimal:vulture_egg',
		'reanimal:penguin_egg'
	)

	// or the egg replaceInput eats every strider egg recipe
	event.remove('c:eggs', 'mynethersdelight:strider_egg')

	// strider eggs only, no eating turtles
	event.remove('mynethersdelight:boiled_egg_candidate', 'minecraft:turtle_egg')

	//re:animal birds are poultry
	event.add('c:foods/raw_chicken',
		'reanimal:raw_pigeon_meat',
		'reanimal:raw_kiwi_meat',
		'reanimal:raw_ostrich_meat'
	)
	event.add('c:raw_chicken',
		'reanimal:raw_pigeon_meat',
		'reanimal:raw_kiwi_meat',
		'reanimal:raw_ostrich_meat'
	)
	event.add('c:foods/cooked_chicken',
		'reanimal:cooked_pigeon_meat',
		'reanimal:cooked_kiwi_meat',
		'reanimal:cooked_ostrich_meat'
	)

	//other re:animal meats
	event.add('c:foods/raw_meat',
		'reanimal:raw_capybara_meat',
		'reanimal:raw_crocodile_meat',
		'reanimal:raw_giraffe_meat',
		'reanimal:raw_hedgehog_meat',
		'reanimal:raw_hippopotamus_meat',
		'reanimal:raw_seal_meat'
	)
	event.add('c:foods/cooked_meat',
		'reanimal:cooked_capybara_meat',
		'reanimal:cooked_crocodile_meat',
		'reanimal:cooked_giraffe_meat',
		'reanimal:cooked_hedgehog_meat',
		'reanimal:cooked_hippopotamus_meat',
		'reanimal:cooked_seal_meat'
	)

	event.add('c:foods', 'kubejs:pickled_aubergine', 'kubejs:pickled_chanterelles', 'kubejs:salted_milkcaps', 'kubejs:pickled_eggs', 'kubejs:century_eggs')

	//strawberry cow meat works as beef
	event.add('c:foods/raw_beef', 'kubejs:strawberry_beef')
	event.add('c:foods/raw_meat', 'kubejs:strawberry_beef')
	event.add('c:raw_beef', 'kubejs:strawberry_beef')
	event.add('c:foods/cooked_beef', 'kubejs:strawberry_steak')
	event.add('c:foods/cooked_meat', 'kubejs:strawberry_steak')
	event.add('c:cooked_beef', 'kubejs:strawberry_steak')

	//pikafishing + fintastic bits count as fish (fintastic's own tags are in the old path)
	event.add('c:foods/raw_fish',
		'pikafishing:raw_fish_fillet',
		'pikafishing:raw_crab_meat',
		'pikafishing:raw_crustacean_tail',
		'pikafishing:raw_tentacle',
		'fintastic:raw_fish'
	)
	event.add('c:foods/cooked_fish',
		'pikafishing:cooked_fish_fillet',
		'pikafishing:cooked_crab_meat',
		'pikafishing:cooked_crustacean_tail',
		'pikafishing:cooked_tentacle',
		'fintastic:cooked_fish'
	)

	//Clovers
	event.add('c:clover',
		'regions_unexplored:clover', 
		'twilightforest:clover_patch'
	)

	//Nut Butters
	event.add('c:nut_butter',
		'hearthandharvest:peanut_butter'
	)

	//H&H Jelly to Tag
	event.add('c:jams',
		'hearthandharvest:grape_jam', 
		'hearthandharvest:blueberry_jam', 
		'hearthandharvest:raspberry_jam'
	)

	//Vanilla Beds
	event.add('c:simple_beds',
		'minecraft:white_bed',
		'minecraft:light_gray_bed',
		'minecraft:gray_bed',
		'minecraft:black_bed',
		'minecraft:brown_bed',
		'minecraft:red_bed',
		'minecraft:orange_bed',
		'minecraft:yellow_bed',
		'minecraft:lime_bed',
		'minecraft:green_bed',
		'minecraft:cyan_bed',
		'minecraft:light_blue_bed',
		'minecraft:blue_bed',
		'minecraft:purple_bed',
		'minecraft:magenta_bed',
		'minecraft:pink_bed',
		'delicate_dyes:coral_bed',
		'delicate_dyes:umber_bed',
		'delicate_dyes:canary_bed',
		'delicate_dyes:wasabi_bed',
		'delicate_dyes:sacramento_bed',
		'delicate_dyes:sky_bed',
		'delicate_dyes:blurple_bed',
		'delicate_dyes:lavender_bed',
		'delicate_dyes:sangria_bed',
		'delicate_dyes:rose_bed'
	)

	event.add('fabled_wylds:thread', 'crittersandcompanions:silk', 'plushie_buddies:thread', 'twilightforest:red_thread', 'kubejs:golden_thread')

	// the mods' own herb tags have belladonna and tree leaves in them
	event.add('fabled_wylds:cooking_herbs', 'hexerei:sage', 'hexerei:dried_sage', 'hexerei:mugwort_leaves', 'hexerei:dried_mugwort_leaves')
	
    event.add('fabled_wylds:sweeteners', 'hearthandharvest:syrup_bottle', 'roots:cactus_syrup', 'hearthandharvest:sugar_cubes', 'minecraft:sugar', 'the_bumblezone:sugar_water_bottle', 'minecraft:honey_bottle')

    event.add('fabled_wylds:sulfur', 'betterend:crystalline_sulphur', 'minecraft:sulfur')

    event.add('fabled_wylds:magical_logs', '#enchanted:rowan_logs', 'hexerei:stripped_willow_log', 'hexerei:willow_log', 'hexerei:witch_hazel_log', 'hexerei:stripped_witch_hazel_log', 'hexerei:mahogany_log', 'hexerei:stripped_mahogany_log')

    event.add('fabled_wylds:roots_spells', 'roots:acid_cloud', 'roots:aqua_bubble', 'roots:dandelion_winds', 'roots:decay', 'roots:desaturate', 'roots:disarm', 'roots:extension', 'roots:sylvan_light', 'roots:geas', 'roots:rose_thorns', 'roots:petal_shell', 'roots:nondetection', 'roots:magnetism', 'roots:light_drifter', 'roots:life_drain', 'roots:jaunt', 'roots:harvest', 'roots:growth_infusion', 'roots:saturate', 'roots:shatter', 'roots:sky_soarer')

    // root beer
    event.add('fabled_wylds:roots', 'minecraft:hanging_roots', 'twilightforest:liveroot', 'twilightforest:root_strand', 'moresnifferflowers:flavorful_roots', 'betterend:amber_root_raw')

    event.add('fabled_wylds:bone_needles', 'tombstone:bone_needle', 'enchanted:bone_needle', 'enchanted:icy_needle')

	// mushroom species, either mod's version works in the mushroom dishes
	event.add('fabled_wylds:morels', 'mushroomquest:true_morel', 'dreamwoods:morels')
	event.add('fabled_wylds:chicken_of_the_woods', 'mushroomquest:chickenofthe_woods', 'dreamwoods:chicken_of_the_woods')
	event.add('fabled_wylds:chanterelles', 'mushroomquest:golden_chanterelle', 'dreamwoods:chanterelle')
	event.add('fabled_wylds:boletes', 'mushroomquest:penny_bun', 'mushroomquest:bay_bolete', 'dreamwoods:bolete')
	event.add('fabled_wylds:shiitake', 'mushroomquest:shiitake', 'dreamwoods:shiitake')
	event.add('fabled_wylds:beefsteak_fungi', 'mushroomquest:beefsteak_fungus', 'dreamwoods:beefsteak_fungus')
	event.add('fabled_wylds:parasols', 'mushroomquest:parasol_mushroom', 'dreamwoods:shaggy_parasol')
	event.add('fabled_wylds:veiled_ladies', 'mushroomquest:veiled_lady', 'dreamwoods:veiled_lady')
	event.add('fabled_wylds:truffles', 'mushroomquest:black_truffle', 'environmental:truffle')

	// safe mushroom quest ones count as cooking mushrooms. no poison or bad-raw ones
	event.add('c:mushrooms',
		'mushroomquest:true_morel',
		'mushroomquest:henofthe_woods',
		'mushroomquest:golden_chanterelle',
		'mushroomquest:penny_bun',
		'mushroomquest:bay_bolete',
		'mushroomquest:birch_bolete',
		'mushroomquest:lions_mane',
		'mushroomquest:oyster_mushroom',
		'mushroomquest:king_trumpet',
		'mushroomquest:matsutake',
		'mushroomquest:black_truffle',
		'mushroomquest:shiitake',
		'mushroomquest:enoki',
		'mushroomquest:nameko',
		'mushroomquest:portobello',
		'mushroomquest:wood_hedgehog',
		'mushroomquest:hornof_plenty',
		'mushroomquest:yellow_foot',
		'mushroomquest:saffron_milkcap',
		'mushroomquest:lobster_mushroom',
		'mushroomquest:caesars_mushroom',
		'mushroomquest:cauliflower_fungus',
		'mushroomquest:beefsteak_fungus',
		'mushroomquest:wine_cap',
		'mushroomquest:wood_ears',
		'mushroomquest:golden_oyster',
		'mushroomquest:honey_mushroom',
		'mushroomquest:horse_mushroom',
		'mushroomquest:meadow_mushroom',
		'mushroomquest:beech_mushrooms',
		'mushroomquest:chestnut_mushroom',
		'mushroomquest:pheasant_back',
		'mushroomquest:fairy_ring_mushroom',
		'mushroomquest:coral_tooth_fungus',
		'mushroomquest:slippery_jack',
		'mushroomquest:candy_cap',
		'mushroomquest:the_prince'
	)
})
