ServerEvents.recipes(event => {

	event.smelting('supplementaries:ash', 'minecraft:cooked_beef')

	//bucket only recipes that should take milk bottles too
	event.replaceInput([
		{ id: /^trailandtales_delight:.*ice_cream_mix$/ },
		{ id: 'cluttered:berry_cake' },
		{ id: 'cluttered:heart_cake' }
	], '#c:buckets/milk', '#c:milk')

	//Cookpot Needed for Cooking Frame
	event.shaped('meadow:cooking_frame', [
		'SSS',
		'SCS',
		'SFS'
	], {
		S: 'minecraft:stick',
		C: 'meadow:cookpot',
		F: 'minecraft:campfire'
	})

	//Witchy Compost
	event.shapeless(
		Item.of('farmersdelight:organic_compost', 2),
		[
			'#c:dirt',
			'#supplementaries:straw',
			'#supplementaries:straw',
			'minecraft:bone_meal',
			'minecraft:bone_meal',
			'#c:compost',
			'#c:compost',
			'#c:compost',
			'#c:compost'
		]
	)

	//Slime Balls
	event.shapeless(
		Item.of('minecraft:slime_ball'),
		['#c:dyes/lime',
			'farmersdelight:wheat_dough'
		]
	)

	//Dough is in the crafting bowl now (bowl_recipes.js)

	//Goat milk bottles back into a bucket (fd already does cow milk)
	event.shapeless(
		Item.of('hearthandharvest:goat_milk_bucket'),
		[
			'minecraft:bucket',
			'hearthandharvest:goat_milk_bottle',
			'hearthandharvest:goat_milk_bottle',
			'hearthandharvest:goat_milk_bottle',
			'hearthandharvest:goat_milk_bottle'
		]
	).id('kubejs:goat_milk_bucket_from_bottles')

	// drying recipes
	event.custom({
		type: 'hexerei:drying_rack',
		input: [{
			item: 'herbalbrews:green_tea_leaf'
		}],
		output: {
			id: 'herbalbrews:dried_green_tea'
		},
		dryingTime: 600
	})

	event.custom({
		type: 'hexerei:drying_rack',
		input: [{
			item: 'trailandtales_delight:cherry_petal'
		}],
		output: {
			id: 'trailandtales_delight:dried_cherry_petal'
		},
		dryingTime: 600
	})

	event.custom({
		type: 'hexerei:drying_rack',
		input: [{
			item: 'betterend:end_lily_leaf'
		}],
		output: {
			id: 'betterend:end_lily_leaf_dried'
		},
		dryingTime: 600
	})

	// needs the broom closet rack fix or these eat items
	event.custom({
		type: 'hexerei:drying_rack',
		input: [{
			item: 'herbalbrews:dried_green_tea'
		}],
		output: {
			id: 'herbalbrews:dried_oolong_tea'
		},
		dryingTime: 600
	})

	event.custom({
		type: 'hexerei:drying_rack',
		input: [{
			item: 'herbalbrews:dried_oolong_tea'
		}],
		output: {
			id: 'herbalbrews:dried_black_tea'
		},
		dryingTime: 600
	})

	// tea in the smoker
	event.smoking('herbalbrews:dried_green_tea', 'herbalbrews:green_tea_leaf').xp(0.1).cookingTime(100)
	event.smoking('herbalbrews:dried_oolong_tea', 'herbalbrews:dried_green_tea').xp(0.1).cookingTime(100)
	event.smoking('herbalbrews:dried_black_tea', 'herbalbrews:dried_oolong_tea').xp(0.1).cookingTime(100)
	event.smoking('herbalbrews:dried_green_tea_leaf_block', 'herbalbrews:green_tea_leaf_block').xp(0.1).cookingTime(100)
	event.smoking('herbalbrews:oolong_tea_leaf_block', 'herbalbrews:dried_green_tea_leaf_block').xp(0.1).cookingTime(100)
	event.smoking('herbalbrews:black_tea_leaf_block', 'herbalbrews:oolong_tea_leaf_block').xp(0.1).cookingTime(100)

	event.shapeless('kubejs:cheeseburger', ['#c:cheese_slices', 'farmersdelight:hamburger']).id('fabled_wylds:cheeseburger')
	event.shapeless('create:honeyed_apple', ['minecraft:apple', 'minecraft:honey_bottle']).id('fabled_wylds:honeyed_apple')

	//generic fish dishes, kept off the salmon recipes' ingredient lists
	event.shapeless('kubejs:grilled_fish_plate', [
		'#c:foods/cooked_fish',
		'minecraft:baked_potato',
		'#c:crops/tomato',
		'#c:crops/onion',
		'minecraft:bowl'
	])

	event.custom({
		type: 'farm_and_charm:cutting_board_assembly',
		ingredients: [
			{ tag: 'bakery:bread' },
			{ tag: 'c:foods/cooked_fish' },
			{ tag: 'farm_and_charm:tomato' }
		],
		result: { id: 'kubejs:fish_sandwich', count: 2 }
	})

	//strawberry cow meat
	event.smelting('kubejs:strawberry_steak', 'kubejs:strawberry_beef').xp(0.35)
	event.smoking('kubejs:strawberry_steak', 'kubejs:strawberry_beef').xp(0.35)
	event.campfireCooking('kubejs:strawberry_steak', 'kubejs:strawberry_beef').xp(0.35).cookingTime(600)
	event.custom({ type: 'farm_and_charm:cutting_board_assembly', ingredients: [{ item: 'kubejs:strawberry_steak' },{ tag: 'c:crops/cabbage' },{ tag: 'c:nut_butter' },{ tag: 'c:fruits/strawberries' }], result: { id: 'kubejs:strawberry_burger', count: 1 } })

})
