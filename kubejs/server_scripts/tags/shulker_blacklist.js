// libjf only checks this tag for shulkers, so everything that holds stuff goes here
const DYE_COLORS = ['coral', 'umber', 'canary', 'wasabi', 'sacramento', 'sky', 'blurple', 'lavender', 'sangria', 'rose']

ServerEvents.tags('item', event => {
	event.add('libjf:shulker_boxes_illegal',
		'#c:shulker_boxes',
		'lootr:lootr_shulker',
		'sophisticatedstorage:shulker_box',
		'sophisticatedstorage:copper_shulker_box',
		'sophisticatedstorage:iron_shulker_box',
		'sophisticatedstorage:gold_shulker_box',
		'sophisticatedstorage:diamond_shulker_box',
		'sophisticatedstorage:netherite_shulker_box',
		'sophisticatedbackpacks:backpack',
		'sophisticatedbackpacks:copper_backpack',
		'sophisticatedbackpacks:iron_backpack',
		'sophisticatedbackpacks:gold_backpack',
		'sophisticatedbackpacks:diamond_backpack',
		'sophisticatedbackpacks:netherite_backpack',
		'#create:toolboxes',
		'#create:packages',
		'create:minecart_contraption',
		'create:furnace_minecart_contraption',
		'create:chest_minecart_contraption',
		'luggage:luggage',
		'luggage:ender_luggage',
		'starcatcher:fish_crate',
		'the_bumblezone:honey_cocoon',
		'supplementaries:safe',
		// these were only blocked when full, tag can't tell
		'supplementaries:sack',
		'supplementaries:quiver',
		'twilightforest:travellers_belt'
	)

	// delicate dyes ones aren't in the create tag
	DYE_COLORS.forEach(color => event.add('libjf:shulker_boxes_illegal', `create:${color}_toolbox`))
})
