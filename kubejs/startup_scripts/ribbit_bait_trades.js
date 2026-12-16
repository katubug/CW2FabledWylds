// fisherman ribbits also sell worms + bait
// ribbits trades are a hardcoded static map, so we swap in a longer array
// done at server start, touching RibbitTradeModule during startup is too early (its items aren't registered yet)

const $RibbitBaitServerStart = Java.loadClass('net.neoforged.neoforge.event.server.ServerAboutToStartEvent')
const $RibbitBaitList = Java.loadClass('java.util.ArrayList')

// [item, cost min, cost max, count min, count max, max uses], cost is amethyst shards
const RIBBIT_BAIT_TRADES = [
    ['starcatcher:worm', 1, 2, 6, 12, 16],
    ['starcatcher:murkwater_bait', 2, 3, 4, 8, 16],
    ['starcatcher:lush_bait', 2, 3, 4, 8, 16]
]

function ribbitBaitListing(row) {
    let $ItemsForAmethysts = Java.loadClass('com.yungnickyoung.minecraft.ribbits.entity.trade.ItemsForAmethysts')
    return new $ItemsForAmethysts(Item.of(row[0]).getItem(), row[1], row[2], row[3], row[4], row[5])
}

NativeEvents.onEvent($RibbitBaitServerStart, event => {
    let $RibbitTradeModule = Java.loadClass('com.yungnickyoung.minecraft.ribbits.module.RibbitTradeModule')
    let $RibbitProfessionModule = Java.loadClass('com.yungnickyoung.minecraft.ribbits.module.RibbitProfessionModule')
    let map = $RibbitTradeModule.TRADES_BY_PROFESSION
    let fisherman = $RibbitProfessionModule.FISHERMAN

    // keep the mod's original so a second server start (sp world reload) doesn't stack them
    if (!global.RIBBIT_FISHERMAN_ORIGINAL) global.RIBBIT_FISHERMAN_ORIGINAL = map.get(fisherman)
    let original = global.RIBBIT_FISHERMAN_ORIGINAL

    // Arrays.copyOf is ambiguous in rhino. toArray(original) makes a new array of the same type since the list is longer
    let list = new $RibbitBaitList()
    for (let i = 0; i < original.length; i++) list.add(original[i])
    RIBBIT_BAIT_TRADES.forEach(row => list.add(ribbitBaitListing(row)))
    let trades = list.toArray(original)
    map.put(fisherman, trades)
})
