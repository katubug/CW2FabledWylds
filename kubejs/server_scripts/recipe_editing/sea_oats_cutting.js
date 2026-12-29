// sea oats -> oats so they can go in oatmeal and friends
ServerEvents.recipes(event => {
	event.custom({
		type: 'farmersdelight:cutting',
		ingredients: [{ item: 'mysticsbiomes:sea_oats' }],
		result: [{ item: { count: 1, id: 'farm_and_charm:oat' } }],
		tool: [
			{ type: 'farmersdelight:item_ability', action: 'knife_dig' },
			{ tag: 'c:tools/knife' }
		]
	}).id('kubejs:cutting/oat_from_sea_oats')
})
