// livestock quality eggs/milk back to plain so they stack and work in recipes
// exact custom_data match, so fertilized eggs don't get caught
ServerEvents.recipes(event => {
	event.shapeless('minecraft:egg', ['minecraft:egg[custom_data={livestockProductQuality:1}]'])
		.id('fabled_wylds:livestock/plain_egg')

	// milk bucket leaves a bucket behind by default, that'd be a free bucket
	event.shapeless('minecraft:milk_bucket', ['minecraft:milk_bucket[custom_data={livestockProductQuality:1}]'])
		.consumeIngredient('minecraft:milk_bucket')
		.id('fabled_wylds:livestock/plain_milk')
})
