// nuked items that still sneak in (structure jars etc) get swapped for the real one
// add more pairs here. unmapped nuked items are left alone
const NUKED_SWAPS = {
	'hexerei:mandrake_root': 'hexalia:mandrake',
	'hexerei:mandrake_seeds': 'hexalia:mandrake_seeds',
	'mysticsbiomes:cherries': 'hearthandharvest:cherry',
	'hearthandharvest:apple_crate': 'quark:apple_crate',
	'enchanted:mandrake_root': 'hexalia:mandrake',
	'enchanted:earmuffs': 'hexalia:earplugs',
	'autumnity:syrup_bottle': 'hearthandharvest:syrup_bottle',
	'enchanted:belladonna_seeds': 'hexerei:belladonna_seeds',
	'hexalia:mutavis': 'enchanted:mutandis',
	'farm_and_charm:chicken_nest': 'livestock:farm_nest',
	'farm_and_charm:chicken_coop': 'livestock:chicken_house',
	'supplementaries:rope': 'farmersdelight:rope',
	'create:dough': 'farmersdelight:wheat_dough',
	'farm_and_charm:dough': 'farmersdelight:wheat_dough'
}

PlayerEvents.inventoryChanged(event => {
	if (!NUKED_SWAPS[String(event.item.id)]) return
	// slot is a menu index, so just sweep the whole inventory
	const inv = event.player.inventory
	for (let i = 0; i < inv.containerSize; i++) {
		let stack = inv.getItem(i)
		let to = NUKED_SWAPS[String(stack.id)]
		if (to) inv.setItem(i, Item.of(to, stack.count))
	}
})
