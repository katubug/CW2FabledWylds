// so many jars
ItemEvents.modifyTooltips(event => {
	const jars = {
		'hearthandharvest:jar': "For jams, peanut butter and pickles. Fits 4 to a block!",
		'bakery:jar': "For Bakery jams, chocolate and pudding.",
		'hexalia:herb_jar': "Shows off up to 8 of one herb.",
		'enchanted:clay_jar': "Pop these in a Witch's Oven to catch fumes.",
		'longwings:glass_jar': "A cozy spot for a butterfly. Right click to open or close the lid.",
		'twilightforest:mason_jar': "Holds and shows off one stack of almost anything."
	}
	Object.keys(jars).filter(id => Item.exists(id)).forEach(id => {
		event.add(id, Text.of(jars[id]).gray())
	})
})
