// a stuck whale on a lead looks for a path every tick and eats the whole server. let it give up sooner
// fires when they load in too, so old whales are covered
EntityEvents.spawned('cnb:end_whale', event => {
	event.entity.getNavigation().setMaxVisitedNodesMultiplier(0.05)
})
