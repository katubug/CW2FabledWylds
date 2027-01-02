// infusion pedestal eats enchants, so crystalite upgrades go through the smithing table
ServerEvents.recipes(event => {
	const mod = (type, amount, id, slot) => ({ type: type, amount: amount, id: 'betterend:' + id, operation: 'add_value', slot: slot })

	const swap = (oldId, name, template, base, addition, result, modifiers) => {
		event.remove({ id: 'betterend:' + oldId })
		let out = { id: 'betterend:' + result, count: 1 }
		// same stats the pedestal gave
		if (modifiers) out.components = { 'minecraft:attribute_modifiers': { modifiers: modifiers } }
		event.custom({
			type: 'minecraft:smithing_transform',
			template: { item: 'betterend:' + template + '_smithing_template' },
			base: { item: base },
			addition: { item: 'betterend:' + addition },
			result: out
		}).id('fabled_wylds:smithing/' + name)
	}

	swap('crystalite_helmet', 'crystalite_helmet', 'plate_upgrade', 'betterend:terminite_helmet', 'amber_gem', 'crystalite_helmet', [
		mod('minecraft:generic.armor', 2.4, 'armor_boost_helmet', 'head'),
		mod('minecraft:generic.armor_toughness', 0.96, 'toughness_boost_helmet', 'head'),
		mod('betterend:generic.blindness_resistance', 1, 'base_blindness_resistance', 'head')
	])
	swap('crystalite_chestplate', 'crystalite_chestplate', 'plate_upgrade', 'betterend:terminite_chestplate', 'amber_gem', 'crystalite_chestplate', [
		mod('minecraft:generic.armor', 6.4, 'armor_boost_chestplate', 'chest'),
		mod('minecraft:generic.armor_toughness', 0.96, 'toughness_boost_chestplate', 'chest')
	])
	swap('crystalite_leggings', 'crystalite_leggings', 'plate_upgrade', 'betterend:terminite_leggings', 'amber_gem', 'crystalite_leggings', [
		mod('minecraft:generic.armor', 4.8, 'armor_boost_leggings', 'legs'),
		mod('minecraft:generic.armor_toughness', 0.96, 'toughness_boost_leggings', 'legs'),
		mod('minecraft:generic.max_health', 4, 'max_health_boost', 'legs')
	])
	swap('crystalite_boots', 'crystalite_boots', 'plate_upgrade', 'betterend:terminite_boots', 'amber_gem', 'crystalite_boots', [
		mod('minecraft:generic.armor', 2.4, 'armor_boost_boots', 'feet'),
		mod('minecraft:generic.armor_toughness', 0.96, 'toughness_boost_boots', 'feet')
	])
	swap('crystalite_elytra', 'crystalite_elytra', 'aeternium_upgrade', 'minecraft:elytra', 'enchanted_membrane', 'elytra_crystalite', [
		mod('minecraft:generic.armor', 6.6667, 'armor_boost_chestplate', 'chest'),
		mod('minecraft:generic.armor_toughness', 0.96, 'toughness_boost_chestplate', 'chest'),
		mod('minecraft:generic.knockback_resistance', 0.5, 'base_knockback_resistance_chestplate', 'chest')
	])
	swap('crystalite_hammer', 'crystalite_hammer', 'handle_attachment', 'betterend:terminite_hammer', 'amber_gem', 'crystalite_hammer')
	swap('compat/vanillabackport/crystalite_spear', 'crystalite_spear', 'handle_attachment', 'betterend:terminite_spear', 'amber_gem', 'crystalite_spear')
})
