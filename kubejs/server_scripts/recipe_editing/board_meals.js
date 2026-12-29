// foods that moved from the crafting table to the snack assembly board (5 items max)
// [table recipe to drop, result, count, ingredients]
const BOARD_MEALS = [
	['meadow:cheese_roll', 'meadow:cheese_roll', 8,
		['#c:bread_or_bun', '#c:bread_or_bun', '#c:bread_or_bun', '#c:bread_or_bun', '#c:cheese']],
	['farmersdelight:hamburger', 'farmersdelight:hamburger', 1,
		['#c:bread_or_bun', 'farmersdelight:beef_patty', '#c:foods/leafy_green', '#c:crops/tomato', '#c:crops/onion']],
	['twilightdelight:ghast_burger', 'twilightdelight:ghast_burger', 1,
		['#c:bread_or_bun', 'twilightforest:experiment_115', '#c:crops/beetroot', '#c:foods/tomato', '#c:foods/onion']],
	['twilightdelight:hydra_burger', 'twilightdelight:hydra_burger', 1,
		['#c:bread_or_bun', '#twilightdelight:hydra_meat', '#c:foods/leafy_green', '#c:foods/tomato', '#c:foods/onion']],
	['mynethersdelight:crafting/nether_burger', 'mynethersdelight:nether_burger', 1,
		['#c:bread_or_bun', 'mynethersdelight:cooked_loin', 'minecraft:twisting_vines', 'minecraft:crimson_fungus', ['minecraft:warped_fungus', 'minecraft:crimson_fungus']]],
	['hearthandharvest:taco', 'hearthandharvest:taco', 1,
		['hearthandharvest:tortilla', 'farmersdelight:beef_patty', '#c:foods/cheese', 'farmersdelight:tomato', 'farmersdelight:cabbage_leaf']],
	['hearthandharvest:meat_pizza_from_cheese_pizza', 'hearthandharvest:meat_pizza', 1,
		['hearthandharvest:cheese_pizza', '#c:foods/cooked_meat', '#c:foods/cooked_meat', '#c:foods/cooked_meat']],
	['hearthandharvest:pizza_from_cheese_pizza', 'hearthandharvest:pizza', 1,
		['hearthandharvest:cheese_pizza', '#c:foods/cooked_meat', '#c:foods/vegetable', '#c:mushrooms']],
	['hearthandharvest:veggie_pizza_from_cheese_pizza', 'hearthandharvest:veggie_pizza', 1,
		['hearthandharvest:cheese_pizza', '#c:foods/vegetable', '#c:foods/vegetable', '#c:mushrooms']],
	// new, nothing to drop
	[null, 'kubejs:pizza_dough', 1,
		['farmersdelight:wheat_dough', 'farmersdelight:wheat_dough', 'enchanted:garlic']],
	// trimmed to fit
	['twilightdelight:aurora_snowflake_crystal_dumplings', 'twilightdelight:aurora_snowflake_crystal_dumplings', 1,
		['#twilightdelight:aurora_blocks', 'twilightdelight:fragile_snowflake', 'farmersdelight:wheat_dough', 'minecraft:amethyst_shard', 'minecraft:snow']],
	['twilightdelight:naga_skewers', 'twilightdelight:naga_skewers', 1,
		['#twilightdelight:naga_cooked', 'minecraft:carrot', 'minecraft:baked_potato', '#c:rods/wooden']]
]

const boardIngredient = i => {
	if (Array.isArray(i)) return i.map(boardIngredient)
	return i.startsWith('#') ? { tag: i.slice(1) } : { item: i }
}

ServerEvents.recipes(event => {
	// not snacks, these have crafting table recipes already
	event.remove([
		{ id: 'farm_and_charm:cutting_board_assembly/rope' },
		{ id: 'farm_and_charm:cutting_board_assembly/compost' },
		{ id: 'farm_and_charm:cutting_board_assembly/chicken_nest' }
	])

	BOARD_MEALS.forEach(meal => {
		if (meal[0]) event.remove({ id: meal[0] })
		event.custom({
			type: 'farm_and_charm:cutting_board_assembly',
			ingredients: meal[3].map(boardIngredient),
			result: { id: meal[1], count: meal[2] }
		}).id(`kubejs:board/${meal[1].split(':')[1]}`)
	})
})
