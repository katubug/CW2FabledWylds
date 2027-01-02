// heykey starts charting, hotkey again finishes. map can be in your inventory or its curio slot

const ChartingHandler = Java.loadClass('net.rasanovum.viaromana.client.core.ChartingHandler')
const ClientGraphContext = Java.loadClass('net.rasanovum.viaromana.client.data.ClientGraphContext')
const ChartCurios = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')

function hasChartingMap(player) {
    if (player.inventory.count('via_romana:charting_map') > 0) return true
    let curios = ChartCurios.getCuriosInventory(player)
    return curios.isPresent() && curios.get().isEquipped(Item.of('via_romana:charting_map').item)
}

KeyBindEvents.pressed('charting', event => {
    let player = Client.player
    if (Client.screen != null || player == null) return
    if (!hasChartingMap(player)) {
        player.displayClientMessage(Text.of('You need a Charting Map for that!'), true)
        return
    }
    let charting = ClientGraphContext.getInstance().getCharting()
    if (charting.isPending()) return
    if (charting.isActive()) ChartingHandler.finish(Client.level, player)
    else ChartingHandler.start(Client.level, player)
    player.playNotifySound('minecraft:item.book.page_turn', 'players', 1, 1)
})
