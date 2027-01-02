// mod forgot these recipes. fridges left out on purpose, they eat whatever you store in them
ServerEvents.recipes(event => {
	event.shaped('cottagecomforts:white_stove', [
		'III',
		'IGI',
		'IFI'
	], {
		I: 'minecraft:iron_ingot',
		G: '#c:glass_panes',
		F: 'minecraft:furnace'
	}).id('kubejs:cottagecomforts/white_stove')

	event.shaped('cottagecomforts:towel_rack', [
		'NIN',
		'N N'
	], {
		I: 'minecraft:iron_ingot',
		N: 'minecraft:iron_nugget'
	}).id('kubejs:cottagecomforts/towel_rack')
})

// only the white one was dyeable
ServerEvents.tags('item', event => {
	['cream', 'pink', 'orange', 'yellow', 'sage', 'blue', 'purple', 'cyan'].forEach(color => {
		event.add('cottagecomforts:dyeable/stoves', `cottagecomforts:${color}_stove`)
	})
})
