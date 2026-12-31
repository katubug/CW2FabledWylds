// abandoned graves hand loot straight to the player (no loot table), so lootjs can't gate them
// no nether yet = grave netherite turns into diamond, no diamonds yet = grave diamond turns into iron. enchants kept
const GRAVE_SLOTS = ['helmet', 'chestplate', 'leggings', 'boots', 'sword', 'pickaxe', 'axe', 'shovel', 'hoe']

const isGraveGear = stack => {
	if (stack.isEmpty()) return false
	let id = String(stack.getId())
	return id.includes('netherite') || id.includes('diamond')
}

const downgradeId = (id, from, to) => {
	let swap = id.replace(from, to)
	if (Item.exists(swap)) return swap
	let slot = GRAVE_SLOTS.find(s => id.endsWith('_' + s))
	return slot ? `minecraft:${to}_${slot}` : null
}

BlockEvents.rightClicked('tombstone:abandoned_grave', event => {
	const player = event.player
	if (String(event.hand) != 'MAIN_HAND') return
	const noNether = player.stages.has('no_nether')
	const noDiamonds = player.stages.has('no_diamonds')
	if (!noNether && !noDiamonds) return

	// stuff already in the bag stays put
	const inv = player.inventory
	let had = []
	for (let i = 0; i < inv.getContainerSize(); i++) {
		if (isGraveGear(inv.getItem(i))) had.push(i)
	}

	event.server.scheduleInTicks(1, () => {
		for (let i = 0; i < inv.getContainerSize(); i++) {
			if (!had.includes(i)) downgradeSlot(inv, i, noNether, noDiamonds)
		}
	})
})

function downgradeSlot(inv, i, noNether, noDiamonds) {
	let stack = inv.getItem(i)
	if (!isGraveGear(stack)) return
	let id = String(stack.getId())
	if (noNether && id.includes('netherite')) id = downgradeId(id, 'netherite', 'diamond') || id
	if (noDiamonds && id.includes('diamond')) id = downgradeId(id, 'diamond', 'iron') || id
	if (id == String(stack.getId())) return
	inv.setItem(i, stack.transmuteCopy(Item.of(id).getItem(), stack.getCount()))
}
