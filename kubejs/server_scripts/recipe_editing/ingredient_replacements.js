ServerEvents.recipes(event => {
	//Recipe Replacements

	// Ingredient replacements for custom recipe types
	// (replaceInput doesn't work on these, so we parse the JSON and rebuild)
	const customReplacements = [
		{ from: 'farm_and_charm:bacon',         to: 'farmersdelight:bacon' },
		{ from: 'farm_and_charm:chicken_parts', to: 'farmersdelight:chicken_cuts' },
		{ from: 'farm_and_charm:onion',         to: 'farmersdelight:onion' },
		{ from: 'farm_and_charm:tomato',        to: 'farmersdelight:tomato' },
		{ from: 'farm_and_charm:corn',          to: 'hearthandharvest:corn' },
		{ from: 'farm_and_charm:lamb_ham',      to: 'farmersdelight:mutton_chops' },
		{ from: 'farm_and_charm:minced_beef',   to: 'farmersdelight:minced_beef' },
		{ from: 'farm_and_charm:raw_pasta',     to: 'farmersdelight:raw_pasta' },
		{ from: 'farm_and_charm:flour',         to: 'hearthandharvest:flour' },
		{ from: 'farm_and_charm:rotten_tomato', to: 'farmersdelight:rotten_tomato' },
		{ from: 'farm_and_charm:dog_food',      to: 'farmersdelight:dog_food' },
	]

	const customRecipeTypes = [
		'farm_and_charm:roaster',
		'farm_and_charm:crafting_bowl',
		'farm_and_charm:mincer',
		'farm_and_charm:pot_cooking',
		'farm_and_charm:stove',
		'meadow:cooking',
		'farm_and_charm:cutting_board_assembly',
	]

	// re-added recipes dodge the nuke, so don't bring back ones that make nuked items
	const replaceNuked = new Set(global.NUKED_ITEMS)
	const makesNuked = json => {
		let outs = [json.result, json.output, json.results].filter(o => o != null)
		let ids = []
		outs.forEach(o => (Array.isArray(o) ? o : [o]).forEach(s => ids.push(typeof s === 'string' ? s : (s.id || s.item))))
		return ids.some(id => replaceNuked.has(String(id)))
	}

	for (const type of customRecipeTypes) {
		event.forEachRecipe({ type }, r => {
			const json = JSON.parse(r.json.toString())
			let changed = false

			// some types use "ingredient" (singular object), others use "ingredients" (array)
			const ings = json.ingredients ? json.ingredients : json.ingredient ? [json.ingredient] : []

			for (let ing of ings) {
				for (const rep of customReplacements) {
					if (ing.item === rep.from || ing.tag === rep.from) {
						delete ing.item
						delete ing.tag
						ing.item = rep.to
						changed = true
						break
					}
				}
			}

			if (changed) {
				event.remove({ id: r.getId() })
				if (!makesNuked(json)) event.custom(json).id(r.getId())
			}
		})
	}

	// same deal but enchanted kettle/wheel use item stacks ({id, count}) instead of ingredients
	const stackReplacements = [
		{ from: 'enchanted:mandrake_root', to: 'hexalia:mandrake' },
		{ from: 'enchanted:belladonna_flower', to: 'hexerei:belladonna_flowers' }, // replaceInput misses kettle stacks
	]

	// brewing stands don't brew anymore, so show the cauldron brew instead
	// broom closet does the actual matching
	const brew = (name, effect, amplifier, color) => ({
		'minecraft:custom_name': JSON.stringify({ text: name, color: 'blue', italic: false }),
		'minecraft:potion_contents': {
			custom_color: color,
			custom_effects: [{ id: 'minecraft:' + effect, amplifier: amplifier, duration: effect.startsWith('instant_') ? 1 : 3600, show_icon: true }]
		}
	})
	const brews = {
		'minecraft:long_swiftness': brew('Potion of Speed', 'speed', 0, 0x33EBFF),
		'minecraft:long_night_vision': brew('Potion of Night Vision', 'night_vision', 0, 0xC2FF66),
		'minecraft:strong_strength': brew('Potion of Strength II', 'strength', 1, 0xFFC700),
		'minecraft:long_regeneration': brew('Potion of Regeneration', 'regeneration', 0, 0xCD5CAB),
		'minecraft:long_slow_falling': brew('Potion of Slow Falling', 'slow_falling', 0, 0xF3CFB9),
		'minecraft:long_fire_resistance': brew('Potion of Fire Resistance', 'fire_resistance', 0, 0xFF9900),
		'minecraft:long_water_breathing': brew('Potion of Water Breathing', 'water_breathing', 0, 0x98DAC0),
		'minecraft:strong_harming': brew('Bane of Harming II', 'instant_damage', 1, 0xA9656A),
		'minecraft:strong_healing': brew('Potion of Healing II', 'instant_health', 1, 0xF82423)
	}

	for (const type of ['enchanted:kettle', 'enchanted:wheel']) {
		event.forEachRecipe({ type }, r => {
			const json = JSON.parse(r.json.toString())
			let changed = false

			for (let ing of (json.ingredients || [])) {
				for (const rep of stackReplacements) {
					if (ing.id === rep.from) {
						ing.id = rep.to
						changed = true
						break
					}
				}
				let potion = ing.components && ing.components['minecraft:potion_contents']
				if (potion && brews[potion.potion]) {
					ing.components = brews[potion.potion]
					changed = true
				}
			}

			if (changed) {
				event.remove({ id: r.getId() })
				event.custom(json).id(r.getId())
			}
		})
	}

	//mandrake seeds (anointing paste)
	event.replaceInput({},
		'enchanted:mandrake_seeds',
		'hexalia:mandrake_seeds'
	)

	//acorns

	event.replaceInput({},
	'crittersandcompanions:acorn',
	'#fabled_wylds:acorns')


	//flour 2
	event.replaceInput({}, 
		'create:wheat_flour', 
		'#c:flour' 
	)


	//dough
	event.replaceInput({},
		'farm_and_charm:dough',
		'#c:foods/dough/wheat'
	)

	//dough 2
	event.replaceInput({},
		'create:dough',
		'#c:foods/dough/wheat'
	)

	//sulfur
	event.replaceInput({}, 
		'minecraft:sulfur', 
		'#fabled_wylds:sulfur' 
	)

	//sulfur
	event.replaceInput({}, 
		'betterend:crystalline_sulphur', 
		'#fabled_wylds:sulfur' 
	)

	//salt
	event.replaceInput({}, 
		'hexalia:salt', 
		'#c:dusts/salt' 
	)
	event.replaceInput({}, 
		'meadow:alpine_salt', 
		'#c:dusts/salt' 
	)
	event.replaceInput({}, 
		'hearthandharvest:salt', 
		'#c:dusts/salt' 
	)

	//Strawberries
	event.replaceInput({}, 
		'mysticsbiomes:strawberry', 
		'#c:fruits/strawberries' 
	)

	//Recipe Replacements
	//Strawberries
	event.replaceInput({}, 
		{ match: 'farm_and_charm:strawberry', exact: true }, // or it eats c:crops and c:foods/berry
		'#c:fruits/strawberries' 
	)

	//belladonna seeds
	event.replaceInput({},
		{ match: 'enchanted:belladonna_seeds', exact: true },
		'hexerei:belladonna_seeds'
	)

	//Belladonna Flowers
	event.replaceInput({}, 
		'enchanted:belladonna_flower', 
		'hexerei:belladonna_flowers' 
	)


	//Cheese Slices
	event.replaceInput({
			not: { id: 'trailandtales_delight:cheese_wheel' } // or any 4 slices make a sweet wheel
		},
		'trailandtales_delight:cheese_slice', 
		'#c:cheese_slices' 
	)

	//Bread
	event.replaceInput({}, 
		'minecraft:bread', 
		'#c:bread_or_bun' 
	)

	//Eggs
	event.replaceInput({},
		'#c:eggs',
		'#c:cooking_eggs'
	)

	//chocolate (h&h bar is nuked, mostly for the smore)
	event.replaceInput({},
		'hearthandharvest:chocolate_bar',
		'#c:chocolate'
	)

	//syrup (pancake, pumpkin bread)
	event.replaceInput({},
		'autumnity:syrup_bottle',
		'hearthandharvest:syrup_bottle'
	)

	//roasted corn (farmer's breakfast)
	event.replaceInput({},
		'farm_and_charm:roasted_corn',
		'hearthandharvest:corn'
	)

	//dot marble -> any marble
	event.replaceInput({},
		'dawnoftimebuilder:marble',
		'#fabled_wylds:marble'
	)

	event.replaceInput({},
		'dawnoftimebuilder:marble_slab',
		'#fabled_wylds:marble_slabs'
	)

	//quark calcite bricks -> AP ones
	event.replaceInput({},
		'quark:calcite_bricks',
		'architects_palette:calcite_bricks'
	)

	event.replaceInput({},
		'quark:calcite_bricks_slab',
		'architects_palette:calcite_brick_slab'
	)


	// cluttered glowshroom terrariums use a red mushroom, swap in actual glowshrooms
	;['blue', 'green', 'pink', 'purple', 'yellow'].forEach(c => {
		event.replaceInput({ id: `cluttered:glowshroom_terrarium_${c}` }, 'minecraft:red_mushroom', '#fabled_wylds:glowshrooms')
	})

})
