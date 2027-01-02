// some loot tables roll any enchant, even the disabled ones
LootJS.modifiers(event => {
	const loot = event.addTableModifier(/.*/)
	const deadEnchants = ['tombstone:blessing', 'vanillaplusenchants:nourish', 'vanillaplusenchants:lumberjack']
	deadEnchants.forEach(id => loot.replaceLoot(
		ItemFilter.hasStoredEnchantment(id),
		LootEntry.of('minecraft:book').enchantRandomly('#minecraft:on_random_loot')
	))
})
