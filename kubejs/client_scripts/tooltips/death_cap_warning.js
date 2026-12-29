// poison V + wither V, it's not a snack
ItemEvents.modifyTooltips(event => {
    if (!Item.exists('mushroomquest:death_cap')) return
    event.modify('mushroomquest:death_cap', tooltip => tooltip.dynamic('death_cap_warning'))
})

ItemEvents.dynamicTooltips('death_cap_warning', event => {
    // flips every 400ms
    let text = Text.of("DO NOT EAT, I'M SERIOUS").bold()
    event.add([Math.floor(Date.now() / 400) % 2 == 0 ? text.red() : text.yellow()])
})
