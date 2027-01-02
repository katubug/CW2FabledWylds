ServerEvents.tags('item', event => {
	// roots dropped its fd knife tags
	event.add('farmersdelight:tools/knives',
		'roots:copper_knife',
		'roots:golden_knife',
		'roots:silver_knife',
		'roots:wooden_knife'
	)

	// piglin_loved is what the magician tarot checks
	;['minecraft:piglin_loved', 'minecraft:enchantable/durability', 'minecraft:enchantable/mining'].forEach(tag => {
		event.add(tag, 'kubejs:golden_shears')
	})

	//hexerei sage seeds
	event.add('c:seeds',
		'hexerei:sage_seeds'
	)

	//pigeons eat any seeds
	event.add('reanimal:pigeon_food', '#c:seeds')

	//animals that would eat these seeds is silly
	event.remove('c:seeds', [
		'mowziesmobs:foliaath_seed',
		'moresnifferflowers:dawnberry_vine_seeds',
		'moresnifferflowers:ambush_seeds',
		'moresnifferflowers:bonmeelia_seeds',
		'moresnifferflowers:dyespria_seeds'
	])

	//modded crops for animals
	event.add('minecraft:chicken_food', '#c:seeds')
	event.add('minecraft:parrot_food', '#c:seeds')
	event.add('livestock:parrot_food', '#c:seeds')

	event.add('minecraft:cat_food', ['#c:foods/raw_fish', 'fintastic:raw_fish'])
	event.add('minecraft:ocelot_food', ['#c:foods/raw_fish', 'fintastic:raw_fish'])
	// livestock's own lists are cod/salmon only
	event.add('livestock:cat_food', '#minecraft:cat_food')
	event.add('livestock:ocelot_food', '#minecraft:ocelot_food')
	// troughs have no pig list, camel one gets it in
	event.add('livestock:camel_food', 'hearthandharvest:corn')

	event.add('minecraft:rabbit_food', ['delighto_flight:moon_rabbish', 'hexalia:rabbage', 'farm_and_charm:lettuce', 'farmersdelight:cabbage_leaf'])
	event.add('minecraft:pig_food', ['hexalia:rabbage', 'hexalia:sunfire_tomato', 'delighto_flight:moon_rabbish', 'farm_and_charm:lettuce'])

	let grains = ['farm_and_charm:oat', 'farm_and_charm:barley']
	event.add('minecraft:cow_food', grains)
	event.add('minecraft:sheep_food', grains)
	event.add('minecraft:goat_food', grains)
	event.add('minecraft:llama_food', grains)
	event.add('minecraft:horse_food', grains)
	event.add('environmental:yak_food', grains)

	event.add('minecraft:fox_food', '#c:foods/berry')
	event.add('livestock:fox_food', '#minecraft:fox_food')

	event.add('reanimal:kiwi_food', '#c:seeds')
	event.add('reanimal:ostrich_food', '#c:seeds')
	event.add('reanimal:toucan_food', ['#c:seeds', '#c:foods/berry', '#c:foods/fruit'])
	event.add('reanimal:red_panda_food', '#c:foods/berry')
	event.add('crittersandcompanions:red_panda_tempt_items', '#c:foods/berry')
	event.add('environmental:deer_food', '#c:foods/berry')
	event.add('cnb:little_grebe_food', '#c:foods/raw_fish')
	event.add('wetland_whimsy:crane_food', ['#c:seeds', 'wetland_whimsy:crawfish'])
	event.add('icys-better-horses:horse_snacks', ['#c:foods/berry', 'farm_and_charm:oat', 'farm_and_charm:barley'])
	event.add('minecraft:panda_food', 'mysticsbiomes:spring_bamboo')
	event.add('livestock:panda_food', 'mysticsbiomes:spring_bamboo')
	event.add('crittersandcompanions:red_panda_food', 'mysticsbiomes:spring_bamboo')
	event.add('reanimal:red_panda_food', 'mysticsbiomes:spring_bamboo')
	event.add('autumnity:turkey_food', '#c:seeds')
	event.add('crittersandcompanions:ferret_food', '#c:foods/raw_chicken')

	// supplementaries still uses better end's old mod id
	event.add('supplementaries:flower_box_plantable',
		'betterend:bushy_grass',
		'betterend:amaranita_fur',
		'betterend:amber_grass',
		'betterend:blue_vine_fur',
		'betterend:cave_grass',
		'betterend:chorus_grass',
		'betterend:crystal_grass',
		'betterend:filalux',
		'betterend:filalux_wings',
		'betterend:glowing_pillar_leaves',
		'betterend:jungle_grass',
		'betterend:lucernia_outer_leaves',
		'betterend:mossy_glowshroom_fur',
		'betterend:murkweed',
		'betterend:needlegrass',
		'betterend:neon_cactus',
		'betterend:shadow_plant',
		'betterend:small_jellyshroom',
		'betterend:tenanea_outer_leaves',
		'betterend:twisted_umbrella_moss',
		'betterend:twisted_umbrella_moss_tall',
		'betterend:vaiolush_fern'
	)

	//witch hat tagging
	event.add('minecraft:small_flowers',
		'betterend:small_amaranita_mushroom',
		'betterend:aeridium',
		'betterend:lamellarium',
		'betterend:bolux_mushroom',
		'betterend:lutebus',
		'betterend:blooming_cooksonia',
		'betterend:salteago',
		'betterend:fracturn',
		'betterend:clawfern',
		'betterend:globulagus',
		'betterend:orango',
		'betterend:flamaea',
		'betterend:inflexia',
		'betterend:flammalix',
		'minecraft:cactus_flower',
		'delighto_flight:lotus_flower',
		'hollowmarch:desert_lily',
		'regions_unexplored:salmon_poppy',
		'regions_unexplored:saguaro_cactus_flower',
		'regions_unexplored:cave_hyssop',
		'regions_unexplored:cobalt_earlight',
		'serene_shrubbery:twinflower',
		'the_bumblezone:crystalline_flower',
		'trailsandtalesplus:cyan_rose',
		'trailsandtalesplus:red_rose',
		'hexalia:wild_mandrake',
		'hexalia:cottonwood_catkin',
		'tombstone:thornveil',
		'dreamwoods:chestnut_flowers',
		'dreamwoods:karagana_flowers',
		'minecraft:brown_mushroom',
		'minecraft:red_mushroom',
		'minecraft:crimson_fungus',
		'minecraft:warped_fungus',
		'cluttered:blue_roundhead',
		'cluttered:fly_agaric',
		'delighto_flight:clear_cloudshroom',
		'delighto_flight:rainy_cloudshroom',
		'delighto_flight:thunder_cloudshroom',
		'dreamwoods:pink_shroom',
		'hexalia:dreamshroom',
		'quark:glow_shroom',
		'regions_unexplored:blue_bioshroom',
		'regions_unexplored:green_bioshroom',
		'regions_unexplored:pink_bioshroom',
		'regions_unexplored:yellow_bioshroom',
		'roots:bafflecap',
		'wetland_whimsy:fellcap_mushroom'
	)

	//all shears in both tags, snow golem quest uses the plural one
	event.add('c:tools/shears',
		'minecraft:shears',
		'betternether:cincinnasite_shears',
		'reliquary:shears_of_winter',
		'roots:runic_shears',
		'roots:wooden_shears'
	)

	event.add('c:tools/shear',
		'minecraft:shears',
		'betternether:cincinnasite_shears',
		'reliquary:shears_of_winter',
		'roots:runic_shears',
		'roots:wooden_shears'
	)

	//acorns to tags
	event.add('fabled_wylds:acorns',
		'crittersandcompanions:acorn'
	)

	//Sunfire tomato is a tomato
	event.add('c:crops/tomato', 'hexalia:sunfire_tomato')
	event.add('c:foods/tomato', 'hexalia:sunfire_tomato')

	//limestone stuff
	event.add('quark:stone_tool_materials',
		'dawnoftimebuilder:puuc_limestone',
		'dawnoftimebuilder:cobbled_limestone',
		'meadow:limestone')

	event.add('c:stones',
		'dawnoftimebuilder:puuc_limestone',
		'dawnoftimebuilder:cobbled_limestone',
		'meadow:limestone')

		event.add('create:stone_types/limestone', 'dawnoftimebuilder:puuc_limestone', 'dawnoftimebuilder:cobbled_limestone', 'meadow:limestone')


	// Golden Things for Tarot
	// the magician card actually checks piglin_loved
	event.add('minecraft:piglin_loved', ['enchanted:golden_chalk', 'minecraft:golden_spear', 'betterend:golden_hammer', 'reliquary:mercy_cross', 'reliquary:magicbane'])


	//Creeper Drop Music Discs
	event.add('minecraft:creeper_drop_music_discs',
		'the_bumblezone:music_disc_knowing_renren',
		'the_bumblezone:music_disc_bee_ware_of_the_temple',
		'the_bumblezone:music_disc_bee_laxing_with_the_hom_bees',
		'the_bumblezone:music_disc_la_bee_da_loca',
		'the_bumblezone:music_disc_honey_bee_rat_faced_boy',
		'the_bumblezone:music_disc_flight_of_the_bumblebee_rimsky_korsakov',
		'spawn:music_disc_rot',
		'quark:music_disc_endermosh',
		'the_bumblezone:music_disc_a_last_first_last',
		'the_bumblezone:music_disc_life_renren',
		'the_bumblezone:music_disc_radiance_renren'
	)

	//Spider Silk is String
	event.add('forge:string',
		'crittersandcompanions:silk'
	)
	event.add('c:strings', 'crittersandcompanions:silk') // fishing rods use this one

	//Candles!
	event.add('minecraft:candles',
		'hexerei:candle',
		'supplementaries:candle_holder',
		'supplementaries:candle_holder_white',
		'supplementaries:candle_holder_green',
		'supplementaries:candle_holder_lime',
		'supplementaries:candle_holder_yellow',
		'supplementaries:candle_holder_orange',
		'supplementaries:candle_holder_red',
		'supplementaries:candle_holder_brown',
		'supplementaries:candle_holder_black',
		'supplementaries:candle_holder_gray',
		'supplementaries:candle_holder_light_gray',
		'supplementaries:candle_holder_cyan',
		'supplementaries:candle_holder_light_blue',
		'supplementaries:candle_holder_blue',
		'supplementaries:candle_holder_purple',
		'supplementaries:candle_holder_magenta',
		'supplementaries:candle_holder_pink'
	)



	//Salts
	event.add('c:salts',
		'hearthandharvest:salt'
	)

	//copper and netherite fit fantasy mounts too
	event.add('fantasy:mount_armor',
		'minecraft:copper_horse_armor',
		'minecraft:netherite_horse_armor'
	)

	// weavers clothes lost mending and unbreaking in 1.7. their own tag misses some
	event.add('minecraft:enchantable/durability', [
		'#weaversparadise:enchantable_clothing',
		'weaversparadise:pompon_hat',
		'weaversparadise:cap',
		'weaversparadise:ushanka',
		'weaversparadise:cotton_skirt',
		'weaversparadise:wool_t_shirt',
		'weaversparadise:sweater',
		'weaversparadise:wool_crop_top_long_sleeved',
		'weaversparadise:wool_crop_top_short_sleeved',
		'weaversparadise:wool_cold_shoulder_top',
		'weaversparadise:wool_hoodie',
		'weaversparadise:wool_vest'
	])

	// #money in jei / rs search
	event.add('fabled_wylds:money', '#numismatics:coins', '#numismatics:cards', '#numismatics:id_cards')

	// crafted from a feather, should still count as one
	event.add('c:feathers', 'mgn_witch_hat:raven_feather')
	// hexerei 0.6 crows and owls drop these, untagged. 0.5 doesn't have them and a missing id kills the tag
	;['hexerei:crow_feather', 'hexerei:owl_feather'].forEach(id => {
		if (Item.exists(id)) event.add('c:feathers', id)
	})

})
