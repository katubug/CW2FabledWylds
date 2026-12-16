// fisherman ribbits also sell worms + bait
// ribbits trades are a hardcoded static map, so we swap in a longer array
// done at server start, touching RibbitTradeModule during startup is too early (its items aren't registered yet)
// rhino can't read the mod's ItemListing[], so the whole fisherman list is rebuilt here. originals copied from Ribbits 4.1.6, katu u must recheck if it updates

const $RibbitBaitServerStart = Java.loadClass('net.neoforged.neoforge.event.server.ServerAboutToStartEvent')

// [type, item, ...ctor args]. ifa = ItemsForAmethysts, afi = AmethystForItems, eifa = EnchantedItemForAmethyst
const RIBBIT_FISHERMAN_TRADES = [
    // ribbits originals
    ['ifa', 'minecraft:axolotl_bucket', 4, 8, 1, 1, 16],
    ['ifa', 'minecraft:tropical_fish_bucket', 4, 8, 1, 1, 16],
    ['ifa', 'minecraft:cooked_cod', 4, 8, 8, 24, 16],
    ['ifa', 'minecraft:cooked_salmon', 4, 8, 8, 24, 16],
    ['eifa', 'minecraft:fishing_rod', 12, 16, 4],
    ['afi', 'minecraft:cod', 16, 32, 4, 8, 16],
    ['afi', 'minecraft:salmon', 16, 32, 4, 8, 16],
    // ours. ifa = [cost min, cost max, count min, count max, max uses], cost is amethyst shards
    ['ifa', 'starcatcher:worm', 1, 2, 6, 12, 16],
    ['ifa', 'starcatcher:murkwater_bait', 2, 3, 4, 8, 16],
    ['ifa', 'starcatcher:lush_bait', 2, 3, 4, 8, 16]
]

function ribbitListing(row) {
    let pkg = 'com.yungnickyoung.minecraft.ribbits.entity.trade.'
    let item = Item.of(row[1]).getItem()
    if (row[0] == 'eifa') {
        let $Eifa = Java.loadClass(pkg + 'EnchantedItemForAmethyst')
        return new $Eifa(item, row[2], row[3], row[4])
    }
    let $Listing = Java.loadClass(pkg + (row[0] == 'afi' ? 'AmethystForItems' : 'ItemsForAmethysts'))
    return new $Listing(item, row[2], row[3], row[4], row[5], row[6])
}

// helper fns so the try blocks dont trip rhino's redeclaration bug
// copyOf from an empty js array = fresh typed ItemListing[len] full of nulls
function ribbitEmptyTypedArray(len) {
    try {
        let cls = Java.loadClass('[Lcom.yungnickyoung.minecraft.ribbits.entity.trade.ItemListing;')
        return Java.loadClass('java.util.Arrays').copyOf([], len, cls)
    } catch (e) {
        console.error(`[ribbit bait] empty array failed: ${e}`)
        return null
    }
}

function ribbitFill(arr) {
    try {
        RIBBIT_FISHERMAN_TRADES.forEach((row, i) => { arr[i] = ribbitListing(row) })
        return true
    } catch (e) {
        console.error(`[ribbit bait] fill failed: ${e}`)
        return false
    }
}

function ribbitSlotString(arr, i) {
    try {
        return String(Java.loadClass('java.util.Objects').toString(arr[i]))
    } catch (e) {
        console.error(`[ribbit bait] slot ${i} read failed: ${e}`)
        return null
    }
}

NativeEvents.onEvent($RibbitBaitServerStart, event => {
    let $RibbitTradeModule = Java.loadClass('com.yungnickyoung.minecraft.ribbits.module.RibbitTradeModule')
    let $RibbitProfessionModule = Java.loadClass('com.yungnickyoung.minecraft.ribbits.module.RibbitProfessionModule')
    let $Objects = Java.loadClass('java.util.Objects')
    let map = $RibbitTradeModule.TRADES_BY_PROFESSION
    let fisherman = $RibbitProfessionModule.FISHERMAN
    let n = RIBBIT_FISHERMAN_TRADES.length

    let trades = ribbitEmptyTypedArray(n)
    if (trades == null || !ribbitFill(trades)) {
        console.error('[ribbit bait] couldnt build fisherman trades, leaving them alone')
        return
    }

    // null/missing slot = fill didnt stick, ribbits would NPE on it
    let first = ribbitSlotString(trades, 0)
    let last = ribbitSlotString(trades, n - 1)
    if (first == null || first == 'null' || last == null || last == 'null') {
        console.error('[ribbit bait] trades didnt stick, leaving fisherman trades alone')
        return
    }
    // Object[] in the map breaks fisherman saving, so bail rather than put a bad one
    if (!String($Objects.toString(trades)).startsWith('[Lcom.yungnickyoung')) {
        console.error('[ribbit bait] trade array lost its type, leaving fisherman trades alone')
        return
    }
    map.put(fisherman, trades)
})
