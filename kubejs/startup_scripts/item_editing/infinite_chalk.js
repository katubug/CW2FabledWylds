// chalk never wears out
ItemEvents.modification(event => {
	;['enchanted:ritual_chalk', 'enchanted:nether_chalk', 'enchanted:otherwhere_chalk'].forEach(id => {
		event.modify(id, item => {
			item.setUnbreakable() // hidden tooltip
		})
	})
	// golden wears out, but not after 3
	event.modify('enchanted:golden_chalk', item => {
		item.maxDamage = 6
	})
})
