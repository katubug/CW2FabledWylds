// parcels stuff your inventory directly, so tell loot journal what came out
// only a notification, contact still hands out the items

const LootJournalApi = Java.loadClass('dev.obscuria.loot_journal.api.LootJournalApi')
const ParcelDataComponents = Java.loadClass('net.minecraft.core.component.DataComponents')

const PARCEL_IDS = ['contact:parcel', 'contact:ender_parcel']

// one listener per item, not sure the event takes a list
PARCEL_IDS.forEach(id => ItemEvents.rightClicked(id, event => {
    let player = event.player
    if (player == null || player.level.isClientSide()) return
    let contents = event.item.get(ParcelDataComponents.CONTAINER)
    if (contents == null) return
    contents.nonEmptyItemsCopy().forEach(stack => {
        LootJournalApi.sendItemPicked(player, stack)
    })
}))
