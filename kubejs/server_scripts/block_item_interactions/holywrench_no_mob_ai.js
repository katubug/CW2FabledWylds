// holywrench lets the debug stick toggle NoAI on any mob, nope
// high priority so we cancel before its own listener sees it

const $HolyWrenchEntityInteract = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract')
const $HolyWrenchPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

NativeEvents.onEvent($HolyWrenchPriority.HIGH, $HolyWrenchEntityInteract, (event) => {
    // .is('id') is ambiguous in rhino and crashes, compare ids instead
    if (String(event.getItemStack().getId()) != 'minecraft:debug_stick') return
    let target = event.getTarget()
    if (!target.isLiving() || target.isPlayer()) return
    event.setCanceled(true)
})
