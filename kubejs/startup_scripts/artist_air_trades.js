// easel artist turns delicate dyes colours into minecraft:<color>_x = air, reroll those
// runs before villager_trade_nuke (LOWEST)

const $ArtistTradesEvent = Java.loadClass('net.neoforged.neoforge.event.village.VillagerTradesEvent')
const $ArtistPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $ArtistListing = Java.loadClass('net.minecraft.world.entity.npc.VillagerTrades$ItemListing')
const $ArtistRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

function artistHasAir(offer) {
    return offer.getResult().isEmpty() || offer.getCostA().isEmpty()
}

// null = vanilla skips it and tries another listing
function artistReroll(inner, entity, random) {
    for (let i = 0; i < 10; i++) {
        let offer = inner.getOffer(entity, random)
        if (offer == null) return null
        if (!artistHasAir(offer)) return offer
    }
    return null
}

// cast or list.set takes the raw js fn
function artistWrap(inner) {
    return Java.cast($ArtistListing, (entity, random) => artistReroll(inner, entity, random))
}

function artistWrapList(list) {
    for (let i = 0; i < list.size(); i++) list.set(i, artistWrap(list.get(i)))
}

NativeEvents.onEvent($ArtistPriority.LOW, $ArtistTradesEvent, event => {
    if (String($ArtistRegistries.VILLAGER_PROFESSION.getKey(event.getType())) != 'easel_does_it:artist') return
    event.getTrades().values().forEach(list => artistWrapList(list))
})
