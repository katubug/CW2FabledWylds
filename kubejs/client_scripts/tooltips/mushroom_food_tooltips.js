// effect lines for the mushroom dishes, same look as farmer's delight food tooltips
// list lives in startup_scripts/item_adding/mushroom_foods.js
function mushroomEffectLine(e) {
	let text = Text.translatable('effect.' + e[0].replace(':', '.'))
	if (e[2] > 0) text = Text.translatable('potion.withAmplifier', text, Text.translatable('potion.potency.' + e[2]))
	let secs = e[1] % 60
	let time = Math.floor(e[1] / 60) + ':' + (secs < 10 ? '0' : '') + secs
	return Text.translatable('potion.withDuration', text, time).blue()
}

function addMushroomFoodTooltip(event, f) {
	let id = 'kubejs:' + f.id
	if (!Item.exists(id)) return
	let lines = [Text.of(f.flavor).gray()]
	// jars show their own effects
	if (f.effects && !f.jar) f.effects.forEach(e => lines.push(mushroomEffectLine(e)))
	event.add(id, lines)
}

ItemEvents.modifyTooltips(event => {
	if (!global.MUSHROOM_FOODS) return
	global.MUSHROOM_FOODS.forEach(f => addMushroomFoodTooltip(event, f))
})
