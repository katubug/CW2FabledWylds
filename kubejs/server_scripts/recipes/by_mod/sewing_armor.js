// witchy armor made with weavers paradise
// cut pieces are in startup_scripts

ServerEvents.recipes(event => {

	// originals go away, minigame only
	const removeIds = [
		'hexerei:witch_hat',
		'hexerei:witch_chestplate',
		'hexerei:witch_boots',
		'hexalia:silkweave_hood',
		'hexalia:silkweave_mantle',
		'hexalia:silkweave_bindings',
		'hexalia:silkweave_footwraps',
		'hexalia:ghostveil',
		'hexalia:bogshade_boots'
	]
	removeIds.forEach(id => event.remove({ id: id }))

	// [item, count] pairs > flat list, shapeless doesnt work reliably
	function spread(pairs) {
		let out = []
		pairs.forEach(p => { for (let i = 0; i < p[1]; i++) out.push(p[0]) })
		return out
	}

	const slotIds = { head: 'helmet', chest: 'chestplate', legs: 'leggings', feet: 'boots' }

	// score ranges per tier
	const tiers = [
		{ name: 'Poorly Stitched', color: 'gray', min: 0, max: 1 },
		{ name: 'Well Stitched', color: 'white', min: 2, max: 5 },
		{ name: 'Expertly Stitched', color: 'aqua', min: 6, max: 9 },
		{ name: 'Masterfully Stitched', color: 'gold', min: 10, max: 999 }
	]

	// armor/toughness per tier = totals, not bonuses (poor + well = the item's normal stats)
	// cut: [item, count] pairs, max 8 + shears
	const pieces = [
		{ id: 'witch_hat', out: 'hexerei:witch_helmet', slot: 'head',
			armor: [3, 3, 4, 6], tough: [1, 1, 2, 3],
			cut: [['hexerei:infused_fabric', 5], ['crittersandcompanions:silk', 2]] },
		{ id: 'witch_robe', out: 'hexerei:witch_chestplate', slot: 'chest',
			armor: [8, 8, 9, 11], tough: [1, 1, 2, 3],
			cut: [['hexerei:infused_fabric', 7], ['crittersandcompanions:silk', 1]] }, // was 8+2, no room
		{ id: 'witch_boots', out: 'hexerei:witch_boots', slot: 'feet',
			armor: [3, 3, 4, 6], tough: [1, 1, 2, 3],
			cut: [['hexerei:infused_fabric', 4], ['crittersandcompanions:silk', 2]] },
		{ id: 'silkweave_hood', out: 'hexalia:silkweave_hood', slot: 'head',
			armor: [2, 2, 3, 5],
			cut: [['hexerei:infused_fabric', 5]] },
		{ id: 'silkweave_mantle', out: 'hexalia:silkweave_mantle', slot: 'chest',
			armor: [6, 6, 7, 9],
			cut: [['hexerei:infused_fabric', 5]] },
		{ id: 'silkweave_bindings', out: 'hexalia:silkweave_bindings', slot: 'legs',
			armor: [5, 5, 6, 8],
			cut: [['hexerei:infused_fabric', 5]] },
		{ id: 'silkweave_footwraps', out: 'hexalia:silkweave_footwraps', slot: 'feet',
			armor: [2, 2, 3, 5],
			cut: [['hexerei:infused_fabric', 5]] },
		{ id: 'ghostveil', out: 'hexalia:ghostveil', slot: 'chest',
			armor: [6, 6, 7, 9],
			cut: [['hexalia:ghost_powder', 1], ['crittersandcompanions:silk', 2], ['delighto_flight:cloud_silk', 2], ['hexalia:ghost_fern', 2]] },
		{ id: 'bogshade_boots', out: 'hexalia:bogshade_boots', slot: 'feet',
			armor: [2, 2, 3, 4],
			cut: [['hexerei:infused_fabric', 5]] }
	]

	pieces.forEach(p => {
		let cutItem = `kubejs:${p.id}_cut_pieces`

		// step 1: cut it out
		event.shapeless(cutItem, spread(p.cut).concat(['weaversparadise:weavers_shears']))
			.id(`kubejs:sewing/${p.id}_cut_pieces`)

		// step 2: sew it at the station
		let modId = `minecraft:armor.${slotIds[p.slot]}`
		let tierJson = tiers.map((t, i) => {
			let mods = []
			if (p.armor[i] > 0) mods.push({ type: 'minecraft:generic.armor', id: modId, amount: p.armor[i], operation: 'add_value', slot: p.slot })
			if (p.tough && p.tough[i] > 0) mods.push({ type: 'minecraft:generic.armor_toughness', id: modId, amount: p.tough[i], operation: 'add_value', slot: p.slot })
			return {
				min_score: t.min,
				max_score: t.max,
				result: {
					id: p.out,
					components: {
						'minecraft:attribute_modifiers': { modifiers: mods },
						'minecraft:lore': [JSON.stringify({ text: t.name, color: t.color, italic: false })]
					}
				},
				count: 1
			}
		})

		event.custom({
			type: 'weaversparadise:clothcrafting',
			ingredient: { item: cutItem },
			spool_cost: 1,
			spool_return: { id: 'weaversparadise:empty_spool' },
			spool_return_count: 0, // 0 = nothing back
			game_duration: 600,
			tiers: tierJson
		}).id(`kubejs:sewing/${p.id}`)
	})
})
