// first right click turns a modded suspicious block into our lootr one, so everyone gets loot
const LOOTR_SUS_SWAPS = {
	'betterarcheology:suspicious_dirt': 'kubejs:lootr_suspicious_dirt',
	'betterarcheology:suspicious_red_sand': 'kubejs:lootr_suspicious_red_sand',
	'betterarcheology:fossiliferous_dirt': 'kubejs:lootr_fossiliferous_dirt',
	'wetland_whimsy:suspicious_mud': 'kubejs:lootr_suspicious_mud',
	'trailsandtalesplus:suspicious_dirt': 'kubejs:lootr_digsite_dirt'
}

Object.keys(LOOTR_SUS_SWAPS).forEach(id => {
	BlockEvents.rightClicked(id, event => {
		if (!global.lootrSusReady) return
		const { block } = event
		const data = block.entityData
		// no table = player made, or someone already started on it
		if (!data || !data.contains('LootTable')) return
		block.set(LOOTR_SUS_SWAPS[id])
		block.mergeEntityData(data)
		block.entity.setChanged()
	})
})
