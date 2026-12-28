// farm and charm board chopping moved onto the FD board (skipped ones FD already does or that clash)
const FC_CUTS = [
	['minecraft:brown_mushroom_block', 'minecraft:brown_mushroom', 2],
	['minecraft:red_mushroom_block', 'minecraft:red_mushroom', 2],
	['minecraft:pitcher_plant', 'minecraft:cyan_dye', 4],
	['minecraft:lilac', 'minecraft:magenta_dye', 4],
	['minecraft:peony', 'minecraft:pink_dye', 4],
	['minecraft:rose_bush', 'minecraft:red_dye', 4],
	['minecraft:melon_slice', 'minecraft:melon_seeds', 2],
	['farm_and_charm:strawberry', 'farm_and_charm:strawberry_seeds', 4],
	['#minecraft:wool', 'minecraft:string', 4],
	['minecraft:sugar_cane', 'minecraft:sugar', 2],
	['minecraft:hay_block', 'minecraft:wheat', 9]
]

ServerEvents.recipes(event => {
	// board's own chopping goes, assembly stays
	event.remove({ type: 'farm_and_charm:cutting_board' })

	FC_CUTS.forEach(cut => {
		const input = cut[0].startsWith('#') ? { tag: cut[0].slice(1) } : { item: cut[0] }
		event.custom({
			type: 'farmersdelight:cutting',
			ingredients: [input],
			result: [{ item: { count: cut[2], id: cut[1] } }],
			tool: [
				{ type: 'farmersdelight:item_ability', action: 'knife_dig' },
				{ tag: 'c:tools/knife' }
			]
		}).id(`kubejs:cutting/fc_${cut[1].split(':')[1]}_from_${cut[0].split(':')[1]}`)
	})
})

// no knives or axes on the farm and charm board, it's assembly only now
BlockEvents.rightClicked('farm_and_charm:cutting_board', event => {
	const item = event.player.mainHandItem
	if (item.hasTag('c:tools/knife') || item.hasTag('minecraft:axes')) event.cancel()
})
