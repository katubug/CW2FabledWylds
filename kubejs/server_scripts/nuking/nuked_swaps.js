// nuked items that still sneak in (structure jars etc) get swapped for the real one (FB-036)
// add more pairs here. unmapped nuked items are left alone
const NUKED_SWAPS = {
	'hexerei:mandrake_root': 'hexalia:mandrake',
	'enchanted:mandrake_root': 'hexalia:mandrake'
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
