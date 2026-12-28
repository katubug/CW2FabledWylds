// bonemeal hanging roots for more roots, same deal as flower_doubling
BlockEvents.rightClicked('minecraft:hanging_roots', event => {
	const { block, hand, item } = event
	if (hand != 'MAIN_HAND') return
	if (item.id != 'minecraft:bone_meal') return
	if (!event.player.isCreative()) item.count--
	block.popItem('minecraft:hanging_roots')
	event.server.runCommandSilent(
		`playsound minecraft:item.bone_meal.use block @a ${block.x} ${block.y} ${block.z}`
	)
	event.server.runCommandSilent(
		`particle minecraft:happy_villager ${block.x + 0.5} ${block.y + 0.5} ${block.z + 0.5} 0.3 0.3 0.3 0 8`
	)
})
