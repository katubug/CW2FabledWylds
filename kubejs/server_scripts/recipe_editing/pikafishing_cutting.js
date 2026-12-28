// pikafish on the FD cutting board, same tiers as their crafting grid butchering
const PIKA_CUTS = [
	['raw_fish_fillet_1', 'pikafishing:raw_fish_fillet', 1],
	['raw_fish_fillet_2', 'pikafishing:raw_fish_fillet', 2],
	['raw_fish_fillet_3', 'pikafishing:raw_fish_fillet', 3],
	['raw_fish_fillet_4', 'pikafishing:raw_fish_fillet', 4],
	['raw_fish_fillet_8', 'pikafishing:raw_fish_fillet', 8],
	['raw_crab_meat_2', 'pikafishing:raw_crab_meat', 2],
	['raw_crustacean_tail_1', 'pikafishing:raw_crustacean_tail', 1],
	['raw_tentacle_2', 'pikafishing:raw_tentacle', 2]
]

ServerEvents.recipes(event => {
	PIKA_CUTS.forEach(cut => {
		event.custom({
			type: 'farmersdelight:cutting',
			ingredients: [{ tag: `pikafishing:butchering/${cut[0]}` }],
			result: [
				{ item: { count: cut[2], id: cut[1] } },
				{ chance: 0.3, item: { count: 1, id: 'starcatcher:fish_bones' } }
			],
			tool: [
				{ type: 'farmersdelight:item_ability', action: 'knife_dig' },
				{ tag: 'c:tools/knife' }
			]
		}).id(`kubejs:cutting/pikafishing_${cut[0]}`)
	})
})

// giant fish get the same bonus the crafting grid gives
BlockEvents.rightClicked('farmersdelight:cutting_board', event => {
	const { block, hand, player } = event
	if (hand != 'MAIN_HAND') return
	if (!player.mainHandItem.hasTag('c:tools/knife')) return
	const be = block.entity
	if (!be || !be.getStoredItem) return
	const stack = be.getStoredItem()
	if (stack.isEmpty()) return
	const data = stack.getCustomData()
	if (!data || !data.getCompound('PikaFishing').getBoolean('Giant')) return
	const cut = PIKA_CUTS.find(c => stack.hasTag(`pikafishing:butchering/${c[0]}`))
	if (!cut) return
	const extra = Math.max(Math.floor(cut[2] * 1.5), cut[2] + 1) - cut[2]
	block.popItem(Item.of(cut[1], extra))
})
