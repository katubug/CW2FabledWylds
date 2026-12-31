// hedgehogs only poke players, pets and livestock are safe
// incoming damage event, not beforeHurt, or mobs still flinch/panic/get knocked back

const LivingIncomingDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')

NativeEvents.onEvent(LivingIncomingDamageEvent, (event) => {
    // source first, so the entity only reaches js for actual spikes
    let key = event.getSource().typeHolder().unwrapKey()
    if (!key.isPresent()) return
    // needs String() or the compare never matches
    if (String(key.get().location()) != 'reanimal:hedgehog_spikes') return
    if (!event.getEntity().isPlayer()) event.setCanceled(true)
})
