// hedgehogs only poke players, pets and livestock are safe
// incoming damage event, not beforeHurt, or mobs still flinch/panic/get knocked back

const LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')

NativeEvents.onEvent(LivingIncomingDamageEvent, (event) => {
    let entity = event.getEntity()
    if (entity.isPlayer()) return
    let key = event.getSource().typeHolder().unwrapKey()
    if (!key.isPresent()) return
    // needs String() or the compare never matches
    if (String(key.get().location()) == 'reanimal:hedgehog_spikes') event.setCanceled(true)
})
