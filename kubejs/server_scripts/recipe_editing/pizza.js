// every pizza starts as a cheese pizza from the oven, toppings go on at the snack board (board_meals.js)
ServerEvents.recipes(event => {
	// from scratch ones, slices back into a pizza still works
	event.remove([
		{ id: 'hearthandharvest:cheese_pizza' },
		{ id: 'hearthandharvest:meat_pizza' },
		{ id: 'hearthandharvest:pizza' },
		{ id: 'hearthandharvest:veggie_pizza' }
	])

	event.custom({
		type: 'farm_and_charm:crafting_bowl',
		ingredients: [
			{ tag: 'c:foods/tomato' },
			{ tag: 'c:foods/tomato' },
			{ tag: 'fabled_wylds:cooking_herbs' },
			{ tag: 'c:dusts/salt' }
		],
		result: { id: 'kubejs:pizza_sauce', count: 1 }
	}).id('kubejs:crafting_bowl/pizza_sauce')

	event.custom({
		type: 'farm_and_charm:stove',
		ingredients: [
			{ item: 'kubejs:pizza_dough' },
			{ item: 'kubejs:pizza_sauce' },
			{ item: 'farm_and_charm:mozzarella' }
		],
		result: { id: 'hearthandharvest:cheese_pizza', count: 1 },
		experience: 0.5,
		requiresLearning: false
	}).id('kubejs:stove/cheese_pizza')
})
