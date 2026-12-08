ServerEvents.tags('item', event => {

	//hexerei sage seeds
	event.add('c:seeds',
		'hexerei:sage_seed'
	)

	//pigeons eat any seeds
	event.add('reanimal:pigeon_food', '#c:seeds')

	//witch hat tagging
	event.add('minecraft:small_flowers',
		'betterend:small_amaranita_mushroom',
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
	event.add('tarotcards:golden',
		'farmersdelight:golden_knife'
	)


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
	event.add('c:strings', 'crittersandcompanions:silk') // fishing rods use this one (FB-037)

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

})
