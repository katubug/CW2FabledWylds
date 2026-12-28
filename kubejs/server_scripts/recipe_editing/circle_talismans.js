// pre-loaded circle talismans
// top = small ring, right = large, bottom = medium, golden chalk on the left
// mirroring just swaps golden chalk and large ring, which is fine
ServerEvents.recipes(event => {
	const chalks = ['', 'ritual', 'nether', 'otherwhere']
	// only blank talismans, so a loaded one doesn't get wiped
	const blank = 'enchanted:circle_talisman[enchanted:circle_magic_shape_map={}]'

	function addTalisman(small, medium, large) {
		const rings = []
		if (small) rings.push(`"enchanted:small_circle":"enchanted:${small}_chalk"`)
		if (medium) rings.push(`"enchanted:medium_circle":"enchanted:${medium}_chalk"`)
		if (large) rings.push(`"enchanted:large_circle":"enchanted:${large}_chalk"`)

		const key = { G: 'enchanted:golden_chalk', T: blank }
		if (small) key.S = `enchanted:${small}_chalk`
		if (medium) key.M = `enchanted:${medium}_chalk`
		if (large) key.L = `enchanted:${large}_chalk`

		event.shaped(
			Item.of(`enchanted:circle_talisman[enchanted:circle_magic_shape_map={${rings.join(',')}}]`),
			[
				small ? ' S ' : '   ',
				large ? 'GTL' : 'GT ',
				medium ? ' M ' : '   '
			],
			key
		)
			.damageIngredient('enchanted:golden_chalk', 1)
			.keepIngredient('enchanted:ritual_chalk')
			.keepIngredient('enchanted:nether_chalk')
			.keepIngredient('enchanted:otherwhere_chalk')
			.id(`fabled_wylds:circle_talisman/${small || 'none'}_${medium || 'none'}_${large || 'none'}`)
	}

	chalks.forEach(s => {
		chalks.forEach(m => {
			chalks.forEach(l => {
				if (s || m || l) addTalisman(s, m, l)
			})
		})
	})
})

// no uncrafting loaded talismans for free chalk
ServerEvents.tags('item', event => {
	event.add('twilightforest:banned_uncraftables', 'enchanted:circle_talisman')
})
