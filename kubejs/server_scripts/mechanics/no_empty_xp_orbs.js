// hanged man tarot spits out orbs worth 0 xp every tick you're on fire etc
EntityEvents.spawned('minecraft:experience_orb', event => {
	if (event.entity.getValue() <= 0) event.cancel()
})
