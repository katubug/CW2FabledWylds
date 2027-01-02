// recipes for the mushroom dishes in startup_scripts/item_adding/mushroom_foods.js
// species tags (fabled_wylds:morels etc) are in tags/for_recipes.js

const MUSH_BOWL = { id: 'minecraft:bowl', count: 1 }

const mushIng = i => {
	if (Array.isArray(i)) return i.map(mushIng)
	return i.startsWith('#') ? { tag: i.slice(1) } : { item: i }
}

// fd cooking pot won't take [a, b] lists, needs a compound ingredient
const mushPotIng = i => Array.isArray(i)
	? { type: 'neoforge:compound', children: i.map(mushIng) }
	: mushIng(i)

// fresh or dried both work
const MUSH_MORELS = ['#fabled_wylds:morels', 'kubejs:dried_morels']
const MUSH_BOLETES = ['#fabled_wylds:boletes', 'kubejs:dried_porcini']
const MUSH_MEDLEY = ['mushroomquest:hornof_plenty', 'mushroomquest:wood_hedgehog', 'mushroomquest:yellow_foot']

// [result, count, ingredients]
const MUSH_POT = [
	['creamy_morel_pasta', 1, ['#c:foods/pasta', MUSH_MORELS, '#c:drinks/milk', 'enchanted:garlic']],
	['porcini_risotto', 1, ['#c:crops/rice', MUSH_BOLETES, '#c:butter', '#c:crops/onion', '#c:cheese_slices']],
	['matsutake_rice', 1, ['mushroomquest:matsutake', '#c:crops/rice', '#c:crops/rice', 'minecraft:dried_kelp']],
	['truffle_pasta', 1, ['#c:foods/pasta', 'kubejs:truffle_butter', '#c:cheese_slices', 'enchanted:garlic']],
	['shiitake_ramen', 1, ['#c:foods/pasta', '#fabled_wylds:shiitake', ['#fabled_wylds:shiitake', 'mushroomquest:enoki', 'mushroomquest:nameko'], '#c:eggs', 'minecraft:dried_kelp']],
	['foragers_medley', 1, [MUSH_MEDLEY, MUSH_MEDLEY, MUSH_MEDLEY, '#c:butter']],
	['lobster_mushroom_bisque', 1, ['mushroomquest:lobster_mushroom', '#c:drinks/milk', '#c:butter', '#c:crops/onion', '#c:foods/tomato']],
	['shaggy_mane_soup', 1, ['mushroomquest:shaggy_mane', '#c:drinks/milk', '#c:crops/onion', '#c:butter']],
	['hot_and_sour_soup', 1, ['mushroomquest:wood_ears', '#c:eggs', 'roots:vinegar', '#mynethersdelight:hot_spice']],
	['cauliflower_fungus_noodle_soup', 1, ['mushroomquest:cauliflower_fungus', '#c:foods/pasta', '#c:crops/carrot', '#c:crops/onion']]
]

// stove has 3 slots
const MUSH_STOVE = [
	['cotw_nuggets', 3, ['#fabled_wylds:chicken_of_the_woods', '#c:flours', '#c:eggs']],
	['woodland_pot_pie', 1, ['farmersdelight:pie_crust', '#fabled_wylds:chicken_of_the_woods', '#c:crops/carrot']],
	['maitake_tempura', 2, ['mushroomquest:henofthe_woods', '#c:flours', '#c:eggs']],
	['chanterelle_omelette', 1, ['#fabled_wylds:chanterelles', '#c:eggs', '#c:butter']],
	['lions_mane_crab_cakes', 2, ['mushroomquest:lions_mane', '#c:flours', '#c:eggs']],
	['fried_oyster_mushrooms', 2, ['mushroomquest:oyster_mushroom', '#c:flours', '#c:eggs']],
	['truffle_fries', 2, ['kubejs:truffle_butter', '#c:crops/potato', '#c:crops/potato']],
	['puffball_schnitzel', 3, ['mushroomquest:giant_puffball', '#c:flours', '#c:eggs']],
	['breaded_parasol_caps', 2, ['#fabled_wylds:parasols', '#c:flours', '#c:eggs']]
]

const MUSH_ROASTER = [
	['roasted_maitake_steak', 1, ['mushroomquest:henofthe_woods', '#c:butter', 'enchanted:garlic', '#fabled_wylds:cooking_herbs']],
	['lions_mane_steak', 1, ['mushroomquest:lions_mane', '#c:butter', 'enchanted:garlic', '#fabled_wylds:cooking_herbs']],
	['king_trumpet_scallops', 1, ['mushroomquest:king_trumpet', 'mushroomquest:king_trumpet', '#c:butter', 'enchanted:garlic']]
]

// snack board, 2-5 items
const MUSH_BOARD = [
	['morels_on_toast', 1, ['bakery:toast', MUSH_MORELS, '#c:butter']],
	['chanterelle_butter_toast', 1, ['bakery:toast', '#fabled_wylds:chanterelles', '#c:butter']],
	['forest_chicken_sandwich', 1, ['#c:bread_or_bun', 'mushroomquest:grilled_chicken_of_the_woods', '#c:foods/leafy_green', '#c:foods/tomato']],
	['beefsteak_carpaccio', 1, ['#fabled_wylds:beefsteak_fungi', '#c:dusts/salt', '#c:cheese_slices', '#c:foods/leafy_green']]
]

ServerEvents.recipes(event => {
	MUSH_POT.forEach(r => {
		event.custom({
			type: 'farmersdelight:cooking',
			ingredients: r[2].map(mushPotIng),
			result: { id: 'kubejs:' + r[0], count: r[1] },
			container: MUSH_BOWL,
			experience: 1.0,
			cookingtime: 200,
			recipe_book_tab: 'meals'
		}).id('kubejs:mushroom_foods/' + r[0])
	})

	MUSH_STOVE.forEach(r => {
		event.custom({
			type: 'farm_and_charm:stove',
			ingredients: r[2].map(mushIng),
			result: { id: 'kubejs:' + r[0], count: r[1] },
			experience: 0.5,
			requiresLearning: false
		}).id('kubejs:mushroom_foods/' + r[0])
	})

	MUSH_ROASTER.forEach(r => {
		event.custom({
			type: 'farm_and_charm:roaster',
			ingredients: r[2].map(mushIng),
			container: MUSH_BOWL,
			result: { id: 'kubejs:' + r[0], count: r[1] },
			requiresLearning: false,
			experience: 0.5
		}).id('kubejs:mushroom_foods/' + r[0])
	})

	MUSH_BOARD.forEach(r => {
		event.custom({
			type: 'farm_and_charm:cutting_board_assembly',
			ingredients: r[2].map(mushIng),
			result: { id: 'kubejs:' + r[0], count: r[1] }
		}).id('kubejs:mushroom_foods/' + r[0])
	})

	// drying rack
	event.custom({
		type: 'hexerei:drying_rack',
		input: { tag: 'fabled_wylds:morels' },
		output: { id: 'kubejs:dried_morels' },
		dryingTime: 1200
	}).id('kubejs:mushroom_foods/dried_morels')
	event.custom({
		type: 'hexerei:drying_rack',
		input: { tag: 'fabled_wylds:boletes' },
		output: { id: 'kubejs:dried_porcini' },
		dryingTime: 1200
	}).id('kubejs:mushroom_foods/dried_porcini')

	// meadow cooking cauldron
	event.custom({
		type: 'meadow:cooking',
		ingredients: [MUSH_BOLETES, '#c:crops/onion', '#c:crops/potato', '#c:dusts/salt'].map(mushIng),
		liquid: { id: 'meadow:water', amount: 1 },
		container: 'minecraft:bowl',
		crafting_duration: 60,
		result: { id: 'kubejs:porcini_soup', count: 2 }
	}).id('kubejs:mushroom_foods/porcini_soup')

	// tea kettle. effect field is required, the drink's real effects come from the item
	event.custom({
		type: 'herbalbrews:kettle_brewing',
		experience: 0.8,
		fluid_amount: 10,
		heat_amount: 50,
		ingredients: [{ item: 'mushroomquest:lions_mane' }, { item: 'minecraft:sugar' }, { item: 'minecraft:glass_bottle' }],
		result: { id: 'kubejs:lions_mane_tea' },
		effect: 'minecraft:haste',
		effect_duration: 4800,
		crafting_duration: 20
	}).id('kubejs:mushroom_foods/lions_mane_tea')

	event.custom({
		type: 'herbalbrews:kettle_brewing',
		experience: 0.8,
		fluid_amount: 10,
		heat_amount: 50,
		ingredients: [{ item: 'hexerei:dried_jasmine_leaves' }, { item: 'herbalbrews:dried_green_tea' }, { item: 'minecraft:glass_bottle' }],
		result: { id: 'kubejs:jasmine_tea' },
		effect: 'farmersdelight:comfort',
		effect_duration: 4800,
		crafting_duration: 20
	}).id('kubejs:jasmine_tea')

	// crafting bowl, nothing else in the bowl takes a truffle
	event.custom({
		type: 'farm_and_charm:crafting_bowl',
		ingredients: [{ tag: 'fabled_wylds:truffles' }, { tag: 'c:butter' }, { tag: 'c:dusts/salt' }],
		result: { id: 'kubejs:truffle_butter', count: 2 }
	}).id('kubejs:mushroom_foods/truffle_butter')

	// dreamwoods one grills like the mushroom quest one
	event.smelting('mushroomquest:grilled_chicken_of_the_woods', 'dreamwoods:chicken_of_the_woods').xp(1).cookingTime(600).id('kubejs:mushroom_foods/grilled_cotw_smelting')
	event.smoking('mushroomquest:grilled_chicken_of_the_woods', 'dreamwoods:chicken_of_the_woods').xp(1).cookingTime(400).id('kubejs:mushroom_foods/grilled_cotw_smoking')
	event.campfireCooking('mushroomquest:grilled_chicken_of_the_woods', 'dreamwoods:chicken_of_the_woods').xp(1).cookingTime(600).id('kubejs:mushroom_foods/grilled_cotw_campfire')
})
