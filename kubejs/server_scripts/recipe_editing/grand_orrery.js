// starstruck never gives this one a recipe. planet mobile is a quest reward
ServerEvents.recipes(event => {
	event.shaped('wildskies:grand_orrery', [
		'SGS',
		'GOG',
		'PPP'
	], {
		S: 'wildskies:star_shard',
		G: 'minecraft:gold_block',
		O: 'wildskies:orrery',
		P: '#minecraft:planks'
	}).id('kubejs:wildskies/grand_orrery')
})
