// strips villager + wanderer trades that buy or sell nuked items
// list lives in nuked_items.js

const $VillagerTradesEvent = Java.loadClass('net.neoforged.neoforge.event.village.VillagerTradesEvent')
const $WandererTradesEvent = Java.loadClass('net.neoforged.neoforge.event.village.WandererTradesEvent')
const $TradeNukePriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $TradeNukeRandom = Java.loadClass('net.minecraft.util.RandomSource')
const $TradeNukeItemListing = Java.loadClass('net.minecraft.world.entity.npc.VillagerTrades$ItemListing')

let tradeNukeSet = null

function tradeNukeIsNuked(stack) {
    return stack != null && !stack.isEmpty() && tradeNukeSet.has(String(stack.id))
}

function tradeNukeOfferIsNuked(offer) {
    return tradeNukeIsNuked(offer.getResult()) || tradeNukeIsNuked(offer.getCostA()) || tradeNukeIsNuked(offer.getCostB())
}

function tradeNukeVerdict(offer) {
    if (offer == null) return 'unknown'
    return tradeNukeOfferIsNuked(offer) ? 'nuked' : 'clean'
}

// null entity on purpose, anything that needs a real villager throws and gets wrapped instead
function tradeNukeProbe(listing, random) {
    try {
        return tradeNukeVerdict(listing.getOffer(null, random))
    } catch (e) {
        return 'unknown'
    }
}

function tradeNukeCheckLive(inner, entity, random) {
    let offer = inner.getOffer(entity, random)
    if (offer == null) return null
    return tradeNukeOfferIsNuked(offer) ? null : offer
}

// list.set is erased, so cast the js fn to ItemListing or it goes in raw
function tradeNukeWrap(inner) {
    return Java.cast($TradeNukeItemListing, (entity, random) => tradeNukeCheckLive(inner, entity, random))
}

// helper fn instead of a loop-body let, rhino freezes those
function tradeNukeSlot(list, i, random) {
    let verdict = tradeNukeProbe(list.get(i), random)
    if (verdict == 'nuked') {
        list.remove(i)
        return 1
    }
    if (verdict == 'unknown') list.set(i, tradeNukeWrap(list.get(i)))
    return 0
}

function tradeNukeFilterList(list, random) {
    let removed = 0
    // backwards so removes don't shift what's left
    for (let i = list.size() - 1; i >= 0; i--) removed += tradeNukeSlot(list, i, random)
    return removed
}

function tradeNukeInit() {
    if (tradeNukeSet == null) tradeNukeSet = new Set(global.NUKED_ITEMS)
}

// lowest so mods adding trades (hearth & harvest etc) go first
NativeEvents.onEvent($TradeNukePriority.LOWEST, $VillagerTradesEvent, event => {
    tradeNukeInit()
    let random = $TradeNukeRandom.create()
    let removed = 0
    event.getTrades().values().forEach(list => { removed += tradeNukeFilterList(list, random) })
    if (removed > 0) console.info(`villager_trade_nuke: dropped ${removed} trade(s) from ${event.getType()}`)
})

NativeEvents.onEvent($TradeNukePriority.LOWEST, $WandererTradesEvent, event => {
    tradeNukeInit()
    let random = $TradeNukeRandom.create()
    let removed = tradeNukeFilterList(event.getGenericTrades(), random) + tradeNukeFilterList(event.getRareTrades(), random)
    if (removed > 0) console.info(`villager_trade_nuke: dropped ${removed} wanderer trade(s)`)
})
