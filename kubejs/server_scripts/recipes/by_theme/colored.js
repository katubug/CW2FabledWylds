ServerEvents.recipes(event => {
	// Sharestones from dye + base sharestone
	let usedColors = [
        "red",
        "orange",
        "yellow",
        "green",
        "lime",
        "light_blue",
        "blue",
        "purple",
        "magenta",
        "pink",
        "brown",
        "black",
        "gray",
        "light_gray",
        "cyan"
    ];

    for (const color of usedColors) {
		event.shapeless(
			Item.of('waystones:'+ color +'_sharestone'),
			[
			'#c:dyes/'+color,
			'#waystones:waystones'
		    ]
		)
		event.remove({id: 'waystones:'+color+'_sharestone'});

        event.shapeless(
			Item.of('numismatics:'+ color +'_card'),
			[
			'#c:dyes/'+color,
            'minecraft:paper'
		    ]
		)
		event.remove({id: 'numismatics:crafting/'+color+'_card'});
	}

})
