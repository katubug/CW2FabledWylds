// more stuff that mixes in the crafting bowl. 4 slots max, and no two bowl recipes can share the same items
const SUGAR_OR_HONEY = ['minecraft:sugar', 'minecraft:honey_bottle']
const ICE_CREAM = {
	milk: null,
	apple: 'minecraft:apple',
	sweet_berry: 'minecraft:sweet_berries',
	glow_berry: 'minecraft:glow_berries',
	rice: 'farmersdelight:rice',
	lantern_fruit: 'trailandtales_delight:lantern_fruit',
	crystal_crabapple: 'trailandtales_delight:crystal_crabapple',
	sour_crystal_crabapple: 'trailandtales_delight:unripe_crystal_crabapple'
}

const BOWL_RECIPES = [
	// id, result, count, ingredients
	['wheat_dough', 'farmersdelight:wheat_dough', 3, ['#c:flours/wheat', '#c:flours/wheat', '#c:water_bottles', 'farm_and_charm:yeast']],
	['batter', 'hearthandharvest:batter', 1, ['#c:drinks/milk', '#c:flours', 'minecraft:bowl']],
	['pie_crust', 'farmersdelight:pie_crust', 1, ['#c:flour', '#c:flour', '#c:flour', '#c:drinks/milk']],
	['pie_crust_from_butter', 'farmersdelight:pie_crust', 2, ['#c:flours/wheat', '#c:flours/wheat', '#c:butter']],
	['tortilla', 'hearthandharvest:tortilla', 2, ['#c:dusts/salt', '#c:flours', '#c:water_bottles']],
	['ghast_dough', 'mynethersdelight:ghast_dough', 2, ['#c:eggs', '#c:eggs', 'mynethersdelight:ghasmati', 'mynethersdelight:ghasmati']],
	['trail_mix', 'hearthandharvest:trail_mix', 1, ['hearthandharvest:roasted_peanuts', 'hearthandharvest:raisins', 'minecraft:cocoa_beans', '#c:seeds']],
	// salads, bowl goes in like on the table
	['mixed_salad', 'farmersdelight:mixed_salad', 1, ['#c:foods/leafy_green', '#c:crops/tomato', '#c:crops/beetroot', 'minecraft:bowl']],
	['nether_salad', 'farmersdelight:nether_salad', 1, ['minecraft:crimson_fungus', 'minecraft:warped_fungus', 'minecraft:bowl']],
	['ham_salad', 'delighto_flight:ham_salad', 1, ['delighto_flight:cloud_berries', 'delighto_flight:thunder_fruit', 'farmersdelight:smoked_ham', 'minecraft:bowl']],
	['lotus_root_salad', 'delighto_flight:lotus_root_salad', 1, ['delighto_flight:lotus_root_slice', 'delighto_flight:lotus_root_slice', 'delighto_flight:lotus_root_slice', 'minecraft:bowl']],
	['sea_grape_salad', 'fintastic:sea_grape_salad', 1, ['fintastic:sea_grapes', 'fintastic:sea_grapes', 'fintastic:sea_grapes', 'minecraft:bowl']],
	['ghast_salad', 'mynethersdelight:ghast_salad', 1, ['#c:foods/raw_ghast', { type: 'neoforge:difference', base: { tag: 'c:foods/vegetable' }, subtracted: { item: 'minecraft:melon_slice' } }, '#c:crops/carrot', 'minecraft:bowl']],
	['ancient_salad', 'tuttasdelights:ancient_salad', 1, ['minecraft:torchflower', ['minecraft:torchflower', 'minecraft:torchflower_seeds'], ['minecraft:torchflower', 'minecraft:torchflower_seeds'], 'minecraft:bowl']],
	['beet_and_egg_salad', 'tuttasdelights:beet_and_egg_salad', 1, ['#c:crops/beetroot', '#c:crops/beetroot', '#c:foods/boiled_egg', 'minecraft:bowl']],
	['creeper_salad', 'tuttasdelights:creeper_salad', 1, ['#c:gunpowders', 'tuttasdelights:mint_lettuce', 'tuttasdelights:mint_lettuce', 'minecraft:bowl']]
]

Object.keys(ICE_CREAM).forEach(k => {
	let ing = [SUGAR_OR_HONEY, 'trailandtales_delight:pottery_bowl', '#c:milk']
	if (ICE_CREAM[k]) ing.push(ICE_CREAM[k])
	BOWL_RECIPES.push([`${k}_ice_cream_mix`, `trailandtales_delight:${k}_ice_cream_mix`, 1, ing])
})

const toIngredient = i => {
	if (Array.isArray(i)) return i.map(toIngredient)
	if (typeof i != 'string') return i
	return i.startsWith('#') ? { tag: i.slice(1) } : { item: i }
}

ServerEvents.recipes(event => {
	BOWL_RECIPES.forEach(r => {
		event.custom({
			type: 'farm_and_charm:crafting_bowl',
			ingredients: r[3].map(toIngredient),
			result: { id: r[1], count: r[2] }
		}).id(`kubejs:crafting_bowl/${r[0]}`)
	})
})

// same stuff in the create mixer. the ones with a shapeless table recipe already work there (allowShapelessInMixer), so just the bowl-only ones
// 'milk' / 'water' = 250mb of fluid
const MIXER_RECIPES = [
	['wheat_dough', 'farmersdelight:wheat_dough', 3, ['#c:flours/wheat', '#c:flours/wheat', 'farm_and_charm:yeast', 'water']],
	['pie_crust', 'farmersdelight:pie_crust', 1, ['#c:flour', '#c:flour', '#c:flour', 'milk']],
	['pie_crust_from_butter', 'farmersdelight:pie_crust', 2, ['#c:flours/wheat', '#c:flours/wheat', '#c:butter']],
	['tortilla', 'hearthandharvest:tortilla', 2, ['#c:dusts/salt', '#c:flours', 'water']],
	['butter', 'farm_and_charm:butter', 2, ['#c:dusts/salt', 'milk']],
	['mozzarella', 'farm_and_charm:mozzarella', 6, ['milk', 'water']],
	['oatmeal_with_strawberries', 'farm_and_charm:oatmeal_with_strawberries', 2, ['#farm_and_charm:oat', '#farm_and_charm:strawberry', 'milk']],
	['farmer_salad', 'farm_and_charm:farmer_salad', 2, ['#c:foods/tomato', '#c:crops/onion', '#c:foods/cabbage', 'farm_and_charm:lettuce']],
	['cake_dough', 'bakery:cake_dough', 1, ['#c:flours/wheat', 'minecraft:sugar', '#c:cooking_eggs', 'milk']],
	['sweet_dough', 'bakery:sweet_dough', 4, ['#c:flours/wheat', '#c:syrups', '#c:cooking_eggs', 'water']],
	['pizza_sauce', 'kubejs:pizza_sauce', 1, ['#c:foods/tomato', '#c:foods/tomato', '#fabled_wylds:cooking_herbs', '#c:dusts/salt']]
]

const toMixerIngredient = i => {
	if (i == 'milk') return { type: 'neoforge:tag', amount: 250, tag: 'c:milk' }
	if (i == 'water') return { type: 'neoforge:tag', amount: 250, tag: 'c:water' }
	return toIngredient(i)
}

ServerEvents.recipes(event => {
	MIXER_RECIPES.forEach(r => {
		event.custom({
			type: 'create:mixing',
			ingredients: r[3].map(toMixerIngredient),
			results: [{ id: r[1], count: r[2] }]
		}).id(`kubejs:mixing/${r[0]}`)
	})
})
