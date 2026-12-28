RecipeViewerEvents.removeCategories(event => {
	// Hide REI's tag category
	event.remove('selling_bin:zselling_bin_currency')
	// farm and charm board is assembly only
	event.remove('farm_and_charm:cutting_board')
	event.remove('farm_and_charm:log_stripping')
})

// placed-block versions, survival only gets the _item ones
RecipeViewerEvents.removeEntries('item', event => {
	event.remove('mushroomquest:blue_glowshroom')
	event.remove('mushroomquest:green_glowshroom')
	event.remove('mushroomquest:magenta_glowshroom')
})
