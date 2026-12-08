BlockEvents.modification(event => {
	//Make Deepslate faster to mine
	event.modify('minecraft:deepslate', block => {
		block.destroySpeed = 2
	})
	event.modify('minecraft:cobbled_deepslate', block => {
		block.destroySpeed = 2
	})
	event.modify('minecraft:polished_deepslate', block => {
		block.destroySpeed = 2
	})

	// tackle boxes break fast by hand (FB-037)
	const tackleColors = ['', '_white', '_orange', '_magenta', '_light_blue', '_yellow', '_lime', '_pink', '_gray',
		'_light_gray', '_cyan', '_purple', '_blue', '_brown', '_green', '_red', '_black']
	tackleColors.forEach(c => {
		event.modify('starcatcher:tackle_box' + c, block => {
			block.destroySpeed = 0.5
		})
	})
})
