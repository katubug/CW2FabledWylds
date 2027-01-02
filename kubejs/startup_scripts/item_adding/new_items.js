// Renamed kjs to Cottage Witch
Platform.mods.kubejs.name = "Cottage Witch";

StartupEvents.registry('item', event => {

event.create('arcane_coin').displayName('Arcane Coin').tooltip('A coin infused with arcane energy.').maxStackSize(64).rarity('rare')
event.create('lunar_coin').displayName('Lunar Coin').tooltip('A coin infused with lunar energy.').maxStackSize(64)
event.create('solar_coin').displayName('Solar Coin').tooltip('A coin infused with solar energy.').maxStackSize(64)

	// spun from straw, for poppets
	event.create('golden_thread')
		.displayName('Golden Thread')
		.tooltip('Spun from Straw on a Spinning Wheel. No strange little men required.')

	event.create('golden_shears', 'shears').displayName('Golden Shears').maxDamage(32)

	event.create('pizza_sauce').displayName('Pizza Sauce')
	event.create('pizza_dough').displayName('Pizza Dough')

	event.create('hearth_recall')
		.displayName('Hearth Recall')
		.tooltip('Right click to use. Shift + right click to switch between Set and Teleport mode.')
		.unstackable()
		.glow(true)
		.rarity('rare')

	// used in server_scripts/block_item_interactions/instant_archive.js
	event.create('instant_archive')
		.displayName('Instant Archive')
		.tooltip('Right click the ground to set up a working storage system. Comes with a Primal Glyphstone!')
		.unstackable()
		.rarity('rare')

event.create('cheeseburger').food(food => {
    food
      .nutrition(6)
      .saturation(1)
      })

event.create('ultimate_cheeseburger').food(food => {
    food
      .nutrition(8)
      .saturation(2) 
      .removeEffect('minecraft:poison')
      })

// any cooked fish, see food_recipes.js
event.create('grilled_fish_plate').displayName('Grilled Fish Plate').maxStackSize(16).food(food => {
    food
      .nutrition(14)
      .saturation(0.75)
      .effect('farmersdelight:nourishment', 3600, 0, 1)
      .usingConvertsTo('minecraft:bowl')
      })

event.create('fish_sandwich').displayName('Fish Sandwich').food(food => {
    food
      .nutrition(8)
      .saturation(0.8)
      })

// strawberry cow drops, same stats as beef / steak / FD hamburger
event.create('strawberry_beef').displayName('Strawberry Beef').food(food => {
    food
      .nutrition(3)
      .saturation(0.3)
      })

event.create('strawberry_steak').displayName('Strawberry Steak').food(food => {
    food
      .nutrition(8)
      .saturation(0.8)
      })

event.create('strawberry_burger').displayName('Strawberry Burger').food(food => {
    food
      .nutrition(11)
      .saturation(0.8)
      })

	// [id, display name, tooltip]
	const keepsakes = [
		['ravens_quill', "Raven's Quill", 'Keepsake for completing the Witchery chapter.'],
		['pressed_herbarium', 'Pressed Herbarium', 'Keepsake for completing the Farming & Gardening chapter.'],
		['rainbow_fleece', 'Tuft of Rainbow Fleece', 'Keepsake for completing the Twilight Forest chapter.'],
		['bottled_starlight', 'Bottled Starlight', 'Keepsake for completing The End chapter.'],
		['patchwork_quilt', 'Patchwork Quilt', 'Keepsake for completing the Arts & Witchcrafts chapter.'],
		['wayfarers_knot', "Wayfarer's Knot", 'Keepsake for completing the Discovery chapter.'],
		['well_loved_collar', 'Well-Loved Collar', 'Keepsake for completing the Wildlife chapter.'],
		['blue_ribbon', 'Blue Ribbon', 'Keepsake for completing the Culinary Arts chapter.']
	]

	// cut pieces, sewn at the clothcrafting station (server_scripts/recipe_editing/sewing_armor.js)
	// [id, display name]
	const cutPieces = [
		['witch_hat_cut_pieces', 'Witch Hat Cut Pieces'],
		['witch_robe_cut_pieces', 'Witch Robe Cut Pieces'],
		['witch_boots_cut_pieces', 'Witch Boots Cut Pieces'],
		['silkweave_hood_cut_pieces', 'Silkweave Hood Cut Pieces'],
		['silkweave_mantle_cut_pieces', 'Silkweave Mantle Cut Pieces'],
		['silkweave_bindings_cut_pieces', 'Silkweave Bindings Cut Pieces'],
		['silkweave_footwraps_cut_pieces', 'Silkweave Footwraps Cut Pieces'],
		['ghostveil_cut_pieces', 'Ghostveil Cut Pieces'],
		['bogshade_boots_cut_pieces', 'Bogshade Boots Cut Pieces']
	]

	cutPieces.forEach(piece => {
		event.create(piece[0])
			.displayName(piece[1])
			.tooltip('Sew it together at a Clothcrafting Station!')
			.tag('kubejs:cut_pieces')
	})

	keepsakes.forEach(keepsake => {
		event.create(keepsake[0])
			.displayName(keepsake[1])
			.tooltip(keepsake[2])
			.unstackable()
			.rarity('epic')
			.glow(true)
			.fireResistant()
			.tag('kubejs:keepsakes')
	})

})

StartupEvents.registry('block', event => {


	// 2 wide, side half handled in server_scripts/new_mechanics/hestias_hearth.js
		event.create('hestias_hearth', 'cardinal')
		.displayName("Hestia's Hearth")
		.soundType('stone')
		.hardness(2)
		.resistance(1200)
		.lightLevel(0.8)
		.fullBlock(false)
		.notSolid()
		.opaque(false)
		.box(0, 0, 0, 16, 2, 16)
		.box(0, 2, 1, 16, 15, 16)
		.tagBlock('minecraft:mineable/pickaxe')
		.tagBlock('midnightthoughts:comfort_furniture')
		.item(item => item
			.rarity('epic')
			.glow(true)
			.fireResistant())

		event.create('hestias_hearth_side', 'cardinal')
		.displayName("Hestia's Hearth")
		.soundType('stone')
		.hardness(2)
		.resistance(1200)
		.fullBlock(false)
		.notSolid()
		.opaque(false)
		.box(0, 0, 0, 16, 2, 16)
		.box(0, 2, 1, 16, 15, 16)
		.tagBlock('minecraft:mineable/pickaxe')
		.noItem()
		.noDrops()

			
	//Cheeses?
	
	event.create('sheep_cheese_unripe', 'cardinal')
		.hardness(1)
		.displayName('Unripe Sheep Cheese')
		.fullBlock(false)
		.notSolid()
		.box(5, 0, 5, 11, 6, 11)

	event.create('grain_cheese_unripe', 'cardinal')
		.hardness(1)
		.displayName('Unripe Grain Cheese')
		.fullBlock(false)
		.notSolid()
		.box(4, 0, 4, 12, 5, 12)

	event.create('amethyst_cheese_unripe', 'cardinal')
		.hardness(1)
		.displayName('Unripe Amethyst Cheese')
		.fullBlock(false)
		.notSolid()
		.box(2, 0, 2, 14, 6, 14)

	event.create('buffalo_cheese_unripe', 'cardinal')
		.hardness(1)
		.displayName('Unripe Buffalo Cheese')
		.fullBlock(false)
		.notSolid()
		.box(4, 0, 4, 12, 4, 12)

	event.create('warped_cheese_unripe', 'cardinal')
		.hardness(1)
		.displayName('Unripe Warped Cheese')
		.fullBlock(false)
		.notSolid()
		.box(3, 0, 3, 13, 7, 13)
		

	//Emmu Blocks
	event.create('bat_wallpaper', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Bat Wallpaper')
		.tagBlock('minecraft:mineable/axe')

	event.create('skull_wallpaper', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Skull Wallpaper')
		.tagBlock('minecraft:mineable/axe')

	event.create('witch_cat_plushie')
		.soundType('wool')
		.fullBlock(false)
		.defaultCutout()
		.hardness(1.5)
		.displayName('Witch Cat Plushie')

	// pale oak bookshelf, vanillabackport doesnt have one
	// drops 3 books w/o silk touch, see kubejs/data/kubejs/loot_table/blocks
	event.create('pale_oak_bookshelf')
		.displayName('Pale Oak Bookshelf')
		.copyPropertiesFrom('minecraft:bookshelf')
		.soundType('wood')
		.hardness(1.5)
		.parentModel('minecraft:block/cube_column')
		.textures({ end: 'minecraft:block/pale_oak_planks', side: 'kubejs:block/pale_oak_bookshelf' })
		.tagBlock('minecraft:mineable/axe')
		.tagBlock('minecraft:enchantment_power_provider')
		.tagBoth('c:bookshelves')

	//all custom woodses
		let customWoods = [
			'acacia',
			'acacia_stripped',
			'birch',
			'birch_stripped',
			'cherry',
			'cherry_stripped',
			'crimson',
			'crimson_stripped',
			'dark_oak',
			'dark_oak_stripped',
			'jungle',
			'jungle_stripped',
			'mangrove',
			'mangrove_stripped',
			'oak',
			'oak_stripped',
			'pale_oak',
			'pale_oak_stripped',
			'spruce',
			'spruce_stripped',
			'warped',
			'warped_stripped'
		];
	
		for (const wood of customWoods){
			event.create(wood+'_carved_column')
			.soundType('wood')
			.hardness(2)
			.tagBlock('minecraft:mineable/axe')
			.tagBoth('minecraft:logs')
			.property(BlockProperties.AXIS)
			.fullBlock(true)
			.placementState((event) => event.set(BlockProperties.AXIS, event.clickedFace.axis))
		}
	
		let customParquets = [
			'acacia',
			'bamboo',
			'birch',
			'cherry',
			'crimson',
			'dark_oak',
			'jungle',
			'mangrove',
			'oak',
			'pale_oak',
			'spruce',
			'warped'
		];
	
		for (const parquet of customParquets){
			event.create(parquet+'_carved_parquet')
			.soundType('wood')
			.hardness(2)
			.tagBlock('minecraft:mineable/axe')
			.tagBoth('minecraft:logs')
			.property(BlockProperties.AXIS)
			.fullBlock(true)
		}
	
		
		// Carved Bamboo Mosaic
		event.create('bamboo_carved_mosaic')
		.soundType('wood')
		.hardness(2)
		.displayName('Bamboo Carved Mosaic')
		.tagBlock('minecraft:mineable/axe')
		.tagBoth('minecraft:logs')
		.fullBlock(true)
	
		// PREVIOUS
		// Carved Warped Logs
		event.create('carved_warped_1', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Vertical')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_2', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Horizontal')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_3', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Top')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_4', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Bottom')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_5', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Eerie')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_6', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Curve')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_7', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Unsettling')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_warped_8', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Warped Wood Head')
		.tagBlock('minecraft:mineable/axe')
	
	// Carved Acacia Logs
	event.create('carved_acacia_1', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Flower')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	event.create('carved_acacia_2', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Cross')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	event.create('carved_acacia_3', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Brace')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	event.create('carved_acacia_4', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Edge')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	event.create('carved_acacia_5', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Diamond')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	event.create('carved_acacia_6', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Lined')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	//TODO - rotation
	event.create('carved_acacia_7', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Corner')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	event.create('carved_acacia_8', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Acacia Wood Bracket')
		.tagBlock('minecraft:mineable/axe')
		.fullBlock(false)
		.opaque(false)
		.defaultCutout()
	
	// Carved Birch Logs
	event.create('carved_birch_1', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Horizontal')
		.tagBlock('minecraft:mineable/axe')
	
	//TODO - Rotation
	event.create('carved_birch_2', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood End Cap')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_birch_3', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Inlay')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_birch_4', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Arched')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_birch_5', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Embossed')
		.tagBlock('minecraft:mineable/axe')
	
	//TODO - Rotation
	event.create('carved_birch_6', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Corner')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_birch_7', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Fleur de Lis')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_birch_8', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Birch Wood Vertical')
		.tagBlock('minecraft:mineable/axe')
	
	// Carved Crimson Logs
	event.create('carved_crimson_1', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Vertical')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_crimson_2', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Horizontal')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_crimson_3', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Curve')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_crimson_4', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Celestial')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_crimson_5', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Lunar')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_crimson_6', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Rune Horizontal')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_crimson_7', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Rune Vertical')
		.tagBlock('minecraft:mineable/axe')
	
	//TODO - Rotation
	event.create('carved_crimson_8', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Crimson Wood Corner')
		.tagBlock('minecraft:mineable/axe')
	
	// Carved Dark Oak Logs
	event.create('carved_dark_oak_1', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Scales')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_dark_oak_2', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Clouds')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_dark_oak_3', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Dragon Horizontal')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_dark_oak_4', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Dragon Head')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_dark_oak_5', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Dragon Vertical')
		.tagBlock('minecraft:mineable/axe')
	
	//TODO - rotation
	event.create('carved_dark_oak_6', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Dragon Leg')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_dark_oak_7', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Dragon Tail')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_dark_oak_8', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Dark Oak Wood Oni')
		.tagBlock('minecraft:mineable/axe')
	
	// Carved Spruce Logs
	event.create('carved_spruce_1', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Eagle')
		.tagBlock('minecraft:mineable/axe')
	
	//TODO - Rotation
	event.create('carved_spruce_2', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Wing')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_spruce_3', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Talons')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_spruce_4', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Villager')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_spruce_5', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Paws')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_spruce_6', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Beast')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_spruce_7', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Horizontal')
		.tagBlock('minecraft:mineable/axe')
	
	event.create('carved_spruce_8', 'cardinal')
		.soundType('wood')
		.hardness(2)
		.displayName('Carved Spruce Wood Vertical')
		.tagBlock('minecraft:mineable/axe')

		
	})

// burns like a vanilla bookshelf
StartupEvents.postInit(event => {
	const $FireBlocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const $FireRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
	const $FireRL = Java.loadClass('net.minecraft.resources.ResourceLocation')
	$FireBlocks.FIRE.setFlammable($FireRegistries.BLOCK.get($FireRL.parse('kubejs:pale_oak_bookshelf')), 30, 20)
})
