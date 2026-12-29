// full composters sometimes have a worm in them
BlockEvents.rightClicked(event => {
	const { block, player, hand } = event
	if (String(hand) != 'MAIN_HAND') return
	if (block.id != 'minecraft:composter' && !block.hasTag('wover:composters')) return
	if (String(block.properties.get('level')) != '8') return
	// sneaking with an item doesnt empty it
	if (player.isCrouching() && !(player.mainHandItem.isEmpty() && player.offHandItem.isEmpty())) return
	if (Math.random() < 0.25) block.popItemFromFace('starcatcher:worm', 'up')
})
