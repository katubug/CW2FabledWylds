// heal lasts 0 ticks by default so it never goes off
ItemEvents.modification(event => {
	;['farm_and_charm:nettle_tea', 'farm_and_charm:nettle_tea_cup'].forEach(id => {
		event.modify(id, item => {
			item.modifyFood(food => {
				food.removeEffect('minecraft:instant_health')
				food.effect('minecraft:instant_health', 1, 0, 1)
			})
		})
	})
})
