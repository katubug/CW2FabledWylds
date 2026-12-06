// hedgehogs only poke players, pets and livestock are safe

EntityEvents.beforeHurt((event) => {
    if (event.entity.isPlayer()) return
    let key = event.source.typeHolder().unwrapKey()
    if (!key.isPresent()) return
    // needs String() or the compare never matches
    if (String(key.get().location()) == 'reanimal:hedgehog_spikes') event.cancel()
})
