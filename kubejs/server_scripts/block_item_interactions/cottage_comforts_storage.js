// these never save their items, so dont let anyone open them. remove once the mod fixes it
const COMFORTS_BAD_STORAGE = /^cottagecomforts:.+_(countertop_[12]|cabinet|side_table|wardrobe_drawers|bathroom_counter(_2)?|sink(_1)?|fridge)$/

BlockEvents.rightClicked(event => {
	const { block, player } = event
	const id = String(block.id)
	if (!COMFORTS_BAD_STORAGE.test(id)) return

	const sneaking = player.isCrouching()
	// sneak placing stuff on them is fine
	if (sneaking && !(player.mainHandItem.isEmpty() && player.offHandItem.isEmpty())) return
	// sneak drains sinks and shuts fridges
	if (sneaking && /(sink|sink_1|bathroom_counter|bathroom_counter_2|fridge)$/.test(id)) return
	// fridge door still opens
	if (id.endsWith('_fridge') && String(block.properties.get('open')) != 'true') return

	player.setStatusMessage("Just for show right now - a bug makes it eat anything you put inside!")
	event.cancel()
})
