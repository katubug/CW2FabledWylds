ServerEvents.tags('block', event => {

	// needs a proper tool but shears didn't count
	event.add('minecraft:mineable/shear', 'betternether:agave')

	//pancakes
	    event.add('fabled_wylds:pancakes', 'autumnity:pancake', 'delighto_flight:cloud_berry_pancake_tower', 'farm_and_charm:oat_pancake_block', 'supplementaries:pancake')

	//Hot Blocks
	let hotBlocks = [
		'glassential:glass_lava_lamp_tinted',
		'decorative_blocks:soul_brazier',
		'glassential:glass_lava_lamp',
		'mynethersdelight:nether_stove',
		'cnb:cinder_furnace',
		'betternether:cincinnasite_forge',
		'minecraft:campfire',
		'minecraft:soul_campfire',
		'dawnoftimebuilder:irori_fireplace',
		'betternether:netherite_fire_bowl_soul',
		'meadow:stove_tiles_lid',
		'meadow:stove_tiles_wood',
		'meadow:stove_tiles',
		'twilightdelight:maze_stove',
		'trailandtales_delight:mud_stove',
		'farmersdelight:stove',
		'farm_and_charm:stove',
		'handcrafted:oven',
		'betternether:bricks_fire_bowl_soul',
		'betternether:netherite_fire_bowl',
		'betternether:cincinnasite_fire_bowl_soul',
		'betternether:cincinnasite_fire_bowl',
		'betternether:bricks_fire_bowl',
		'decorative_blocks:brazier',
		'decorative_blocks:soul_brazier',
		'glassential:glass_lava_lamp',
		'minecraft:magma_block',
		'glassential:glass_lava_lamp_tinted'
	]

	for (const block of hotBlocks) {
		event.add('create:passive_boiler_heaters', block);
		event.add('farmersdelight:heat_sources', block);
		event.add('meadow:allows_cooking', block);
		event.add('bakery:allows_cooking', block);
		event.add('farm_and_charm:allows_cooking', block);
		event.add('mynethersdelight:letios_flames', block);
		event.add('amendments:cauldron_heat_source', block);
		event.add('hexerei:heat_sources', block);
	}

	//Waystones need a Netherite pickaxe to break
	event.add('neoforge:needs_netherite_tool', '#waystones:waystones')

	//Field Guide doesn't see these as plants
	event.add('fieldguide:plants',
		'dreamwoods:gray_bark_shroom',
		'dreamwoods:glimmering_bluecap',
		'dreamwoods:shiitake',
		'dreamwoods:twilight_bark_shroom',
		'dreamwoods:chicken_of_the_woods',
		'dreamwoods:beefsteak_fungus',
		'dreamwoods:bog_glimmer',
		'dreamwoods:swamp_moonpuff',
		'dreamwoods:hydrangea_pink_flowers',
		'dreamwoods:hydrangea_white_flowers',
		'dreamwoods:icy_wisteria_flowers',
		'dreamwoods:willow_vine',
		'dreamwoods:spanish_moss',
		'dreamwoods:ground_moss',
		'dreamwoods:giant_horsetail',
		'wetland_whimsy:aria_mushroom_block'
	)

	//scan the whole mushroom
	event.add('fieldguide:multiblock_scan',
		'wetland_whimsy:aria_mushroom_block'
	)

	// hen nests were snapping diagonal fences
	event.add('diagonalblocks:never_blocks_diagonal_connections', [
		'livestock:twig_nest',
		'livestock:farm_nest',
		'livestock:parrot_nest'
	])

	// diagonal windows eats connected textures on these
	event.add('diagonalwindows:non_diagonal_windows', [
		/^hexerei:.*window_pane$/,
		/^create:.*_window_pane$/,
		/^create:.*framed_glass_pane$/
	])

	// little joys dig spots only dig on shovel blocks
	event.add('minecraft:mineable/shovel', 'minecraft:moss_block')

	// had no tool tag, dropped nothing
	event.add('minecraft:mineable/pickaxe', 'hexerei:charred_bone_block')

	// raked gravel counts as road for via romana
	event.add('via_romana:path_block', 'supplementaries:raked_gravel', 'dawnoftimebuilder:straight_raked_gravel', 'dawnoftimebuilder:curved_raked_gravel')

	// more path-ish blocks for via romana
	event.add('via_romana:path_block', [
		'dawnoftimebuilder:stepping_stones',
		'dawnoftimebuilder:rammed_dirt',
		'farm_and_charm:packed_dirt',
		'farm_and_charm:trampled_packed_dirt',
		'mowziesmobs:raked_sand',
		'mowziesmobs:red_raked_sand'
	])
})
