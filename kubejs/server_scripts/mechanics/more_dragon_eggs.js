// wait till the dragon's gone or it eats the egg
EntityEvents.death('minecraft:ender_dragon', event => {
	let dragon = event.entity
	let level = event.level
	event.server.scheduleRepeatingInTicks(20, task => {
		if (!dragon.isRemoved()) return
		task.clear()
		for (let i = 64; i < 128; i++) {
			let block = level.getBlock([0, i, 0])
			if (block == 'minecraft:air') {
				block.set('minecraft:dragon_egg')
				break
			}
		}
	})
})
