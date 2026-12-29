// livestock quality eggs/milk/meat back to plain so they stack and work in recipes
// any egg works, fertilized ones too (parrot eggs are their own item so they're left alone)
ServerEvents.recipes(event => {
	event.shapeless('minecraft:egg', ['minecraft:egg'])
		.id('fabled_wylds:livestock/plain_egg')

	// milk bucket leaves a bucket behind by default, that'd be a free bucket
	event.shapeless('minecraft:milk_bucket', ['minecraft:milk_bucket[custom_data={livestockProductQuality:1}]'])
		.consumeIngredient('minecraft:milk_bucket')
		.id('fabled_wylds:livestock/plain_milk')

	// quality milk goes further, plain only fills 4
	event.shapeless('6x farmersdelight:milk_bottle', [
		'minecraft:milk_bucket[custom_data={livestockProductQuality:1}]',
		'minecraft:glass_bottle',
		'minecraft:glass_bottle',
		'minecraft:glass_bottle',
		'minecraft:glass_bottle',
		'minecraft:glass_bottle',
		'minecraft:glass_bottle'
	]).id('fabled_wylds:livestock/quality_milk_bottles')

	// quality meat back to plain, same deal
	;[
		'minecraft:beef', 'minecraft:porkchop', 'minecraft:mutton', 'minecraft:chicken', 'minecraft:rabbit', 'farmersdelight:ham', 'large_meals:raw_mutton_rack',
		'minecraft:cooked_beef', 'minecraft:cooked_porkchop', 'minecraft:cooked_mutton', 'minecraft:cooked_chicken', 'minecraft:cooked_rabbit', 'farmersdelight:smoked_ham', 'large_meals:cooked_mutton_rack'
	].forEach(meat => {
		event.shapeless(meat, [`${meat}[custom_data={livestockProductQuality:1}]`])
			.id(`fabled_wylds:livestock/plain_${meat.split(':')[1]}`)
	})
})
