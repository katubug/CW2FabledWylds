// starstruck says you get a lamp for tracking its planet, but never hands them out
['ember', 'verdigris', 'old_gold', 'pale_rider', 'indigo', 'cinder'].forEach(planet => {
	PlayerEvents.advancement(`wildskies:find/planet_${planet}`, event => {
		event.player.give(`wildskies:${planet}_lamp`)
	})
})
