// fancy mushroom dishes. recipes in server_scripts/recipe_editing/mushroom_foods.js
// tooltips read this list too (client_scripts/tooltips/mushroom_food_tooltips.js)
// effects are [effect, seconds, amplifier]. container = what you get back
// jar: true = placeable H&H jar, registered in mushroom_pickles.js instead
global.MUSHROOM_FOODS = [
	// morels
	{ id: 'dried_morels', name: 'Dried Morels', nutrition: 3, saturation: 0.6,
		effects: [['minecraft:haste', 60, 0]], flavor: 'Wrinkly, smoky and saved for later.' },
	{ id: 'morels_on_toast', name: 'Morels on Buttered Toast', nutrition: 8, saturation: 0.8,
		effects: [['farmersdelight:nourishment', 240, 0], ['minecraft:haste', 120, 0]], flavor: 'The fanciest toast in the whole forest.' },
	{ id: 'creamy_morel_pasta', name: 'Creamy Morel Pasta', nutrition: 12, saturation: 0.8, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 300, 0], ['minecraft:haste', 180, 0]], flavor: 'Worth every second of hunting for them.' },

	// chicken of the woods
	{ id: 'cotw_nuggets', name: 'Chicken of the Woods Nuggets', nutrition: 4, saturation: 0.6,
		effects: [['farmersdelight:nourishment', 60, 0]], flavor: 'Tastes like chicken. Is not chicken.' },
	{ id: 'forest_chicken_sandwich', name: 'Forest Chicken Sandwich', nutrition: 10, saturation: 0.8,
		effects: [['farmersdelight:nourishment', 180, 0]], flavor: 'No chickens were harmed. Promise.' },
	{ id: 'woodland_pot_pie', name: 'Woodland Pot Pie', nutrition: 12, saturation: 0.75,
		effects: [['farmersdelight:comfort', 300, 0], ['farmersdelight:nourishment', 180, 0]], flavor: 'Flaky, cozy and full of forest.' },

	// hen of the woods
	{ id: 'roasted_maitake_steak', name: 'Roasted Maitake Steak', nutrition: 14, saturation: 1.0, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 600, 0], ['minecraft:regeneration', 30, 1], ['minecraft:speed', 300, 0]], flavor: 'A whole Hen of the Woods, roasted golden.' },
	{ id: 'maitake_tempura', name: 'Maitake Tempura', nutrition: 7, saturation: 0.9,
		effects: [['farmersdelight:nourishment', 300, 0], ['minecraft:speed', 180, 0], ['minecraft:absorption', 180, 0]], flavor: 'Crispy little feathers of maitake.' },

	// chanterelles
	{ id: 'chanterelle_omelette', name: 'Chanterelle Omelette', nutrition: 8, saturation: 0.7,
		effects: [['farmersdelight:nourishment', 180, 0]], flavor: 'Golden eggs, golden mushrooms. Gold!' },
	{ id: 'chanterelle_butter_toast', name: 'Chanterelle Butter Toast', nutrition: 7, saturation: 0.7,
		effects: [['farmersdelight:comfort', 180, 0]], flavor: 'Butter makes everything better.' },
	{ id: 'pickled_chanterelles', name: 'Pickled Chanterelles', nutrition: 4, saturation: 0.5, container: 'hearthandharvest:jar', jar: true,
		effects: [['hearthandharvest:clarity', 60, 0], ['farmersdelight:nourishment', 120, 0]], flavor: 'A little jar of autumn.' },

	// boletes
	{ id: 'dried_porcini', name: 'Dried Porcini', nutrition: 3, saturation: 0.6,
		effects: [['minecraft:resistance', 60, 0]], flavor: 'Smells amazing. Great in risotto.' },
	{ id: 'porcini_risotto', name: 'Porcini Risotto', nutrition: 12, saturation: 0.8, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 300, 0], ['minecraft:resistance', 120, 0]], flavor: 'Stir, stir, stir. Totally worth it.' },
	{ id: 'porcini_soup', name: 'Porcini Soup', nutrition: 10, saturation: 0.75, container: 'minecraft:bowl',
		effects: [['farmersdelight:comfort', 300, 0], ['farmersdelight:nourishment', 180, 0]], flavor: 'Earthy, hearty and very cozy.' },

	// lion's mane
	{ id: 'lions_mane_crab_cakes', name: 'Lion\'s Mane "Crab" Cakes', nutrition: 6, saturation: 0.8,
		effects: [['farmersdelight:nourishment', 120, 0], ['minecraft:resistance', 120, 0]], flavor: 'Not crab. Somehow still crab.' },
	{ id: 'lions_mane_steak', name: 'Lion\'s Mane Steak', nutrition: 10, saturation: 0.85, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 240, 0], ['minecraft:resistance', 180, 0], ['minecraft:regeneration', 10, 0]], flavor: 'Seared until it purrs.' },
	{ id: 'lions_mane_tea', name: 'Lion\'s Mane Tea', nutrition: 2, saturation: 0.4, container: 'minecraft:glass_bottle', drink: true,
		effects: [['minecraft:haste', 240, 0], ['minecraft:luck', 240, 0]], flavor: 'Folks say it sharpens the mind.' },

	// not a mushroom, just along for the ride
	{ id: 'jasmine_tea', name: 'Jasmine Tea', nutrition: 2, saturation: 0.4, container: 'minecraft:glass_bottle', drink: true,
		effects: [['farmersdelight:comfort', 240, 0], ['minecraft:luck', 240, 0]], flavor: 'Uncle would approve.' },

	// oyster + king trumpet
	{ id: 'fried_oyster_mushrooms', name: 'Fried Oyster Mushrooms', nutrition: 6, saturation: 0.75,
		effects: [['farmersdelight:nourishment', 120, 0], ['minecraft:night_vision', 180, 0]], flavor: 'Crunchy, golden and gone too fast.' },
	{ id: 'king_trumpet_scallops', name: 'King Trumpet "Scallops"', nutrition: 9, saturation: 0.8, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 180, 0]], flavor: 'Ocean vibes, zero ocean.' },

	// matsutake
	{ id: 'matsutake_rice', name: 'Matsutake Rice', nutrition: 16, saturation: 1.0, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 600, 0], ['farmersdelight:comfort', 600, 0], ['minecraft:health_boost', 300, 0], ['minecraft:regeneration', 60, 0]], flavor: 'A prized autumn treat. Savor it!' },

	// truffles. butter is just an ingredient
	{ id: 'truffle_butter', name: 'Truffle Butter', flavor: 'Rich, earthy and a little smug.' },
	{ id: 'truffle_fries', name: 'Truffle Fries', nutrition: 8, saturation: 0.9,
		effects: [['farmersdelight:nourishment', 360, 0], ['minecraft:luck', 300, 0], ['minecraft:haste', 120, 0]], flavor: 'Fries, but make them fancy.' },
	{ id: 'truffle_pasta', name: 'Truffle Pasta', nutrition: 15, saturation: 1.0, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 600, 0], ['farmersdelight:comfort', 600, 0], ['minecraft:absorption', 180, 1], ['minecraft:luck', 300, 0]], flavor: 'The most luxurious bowl in the land.' },

	// shiitake, enoki, nameko
	{ id: 'shiitake_ramen', name: 'Shiitake Ramen', nutrition: 12, saturation: 0.75, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 300, 0], ['farmersdelight:comfort', 180, 0]], flavor: 'Slurping is encouraged.' },

	// horn of plenty, wood hedgehog, yellowfoot
	{ id: 'foragers_medley', name: 'Forager\'s Medley', nutrition: 10, saturation: 0.8, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 240, 0], ['minecraft:speed', 120, 0]], flavor: 'A little bit of everything you found.' },

	// saffron milkcap
	{ id: 'salted_milkcaps', name: 'Salted Milkcaps', nutrition: 5, saturation: 0.6, container: 'hearthandharvest:jar', jar: true,
		effects: [['hearthandharvest:clarity', 60, 0], ['minecraft:haste', 120, 0]], flavor: 'Salted the old-fashioned way.' },

	// lobster mushroom
	{ id: 'lobster_mushroom_bisque', name: 'Lobster Mushroom Bisque', nutrition: 12, saturation: 0.8, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 300, 0], ['minecraft:water_breathing', 300, 0]], flavor: 'Not lobster. Still bisque.' },

	// bad raw, good cooked
	{ id: 'puffball_schnitzel', name: 'Puffball Schnitzel', nutrition: 9, saturation: 0.9,
		effects: [['farmersdelight:nourishment', 480, 0], ['minecraft:resistance', 180, 0], ['minecraft:absorption', 180, 0]], flavor: 'Don\'t eat it raw. Eat it like this!' },
	{ id: 'shaggy_mane_soup', name: 'Shaggy Mane Soup', nutrition: 11, saturation: 0.8, container: 'minecraft:bowl',
		effects: [['farmersdelight:comfort', 300, 0], ['minecraft:night_vision', 180, 0]], flavor: 'Lovely cooked. Raw, not so much.' },
	{ id: 'breaded_parasol_caps', name: 'Breaded Parasol Caps', nutrition: 6, saturation: 0.75,
		effects: [['farmersdelight:nourishment', 120, 0], ['minecraft:slow_falling', 120, 0]], flavor: 'Light as a parachute.' },

	// wood ears
	{ id: 'hot_and_sour_soup', name: 'Hot and Sour Soup', nutrition: 14, saturation: 1.0, container: 'minecraft:bowl',
		effects: [['farmersdelight:nourishment', 600, 0], ['farmersdelight:comfort', 600, 0], ['minecraft:night_vision', 300, 0], ['minecraft:absorption', 180, 1]], flavor: 'Hot! Sour! Wonderful!' },

	// cauliflower + beefsteak
	{ id: 'cauliflower_fungus_noodle_soup', name: 'Cauliflower Fungus Noodle Soup', nutrition: 12, saturation: 0.75, container: 'minecraft:bowl',
		effects: [['farmersdelight:comfort', 300, 0]], flavor: 'Like a hug in a bowl.' },
	{ id: 'beefsteak_carpaccio', name: 'Beefsteak Fungus Carpaccio', nutrition: 7, saturation: 0.7,
		effects: [['farmersdelight:nourishment', 120, 0]], flavor: 'Thin, tangy and very fancy.' }
]

// helper or rhino reuses the first item's values
function registerMushroomFood(event, f) {
	if (f.jar) return // real jars, see mushroom_pickles.js
	let item = event.create(f.id).displayName(f.name)
	if (f.container) item.maxStackSize(16)
	if (f.drink) item.useAnimation('drink')
	if (!f.nutrition) return
	item.food(food => {
		food.nutrition(f.nutrition).saturation(f.saturation)
		f.effects.forEach(e => food.effect(e[0], e[1] * 20, e[2], 1))
		if (f.container) food.usingConvertsTo(f.container)
		if (f.drink) food.alwaysEdible()
	})
}

StartupEvents.registry('item', event => {
	global.MUSHROOM_FOODS.forEach(f => registerMushroomFood(event, f))
})
