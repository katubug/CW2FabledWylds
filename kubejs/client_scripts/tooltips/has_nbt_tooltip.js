// "has_nbt" on anything enchanted, renamed, damaged etc. so you can search $has_nbt in jei and the rs terminal
const HAS_NBT_LINE = [Text.of('Find these by searching $has_nbt').darkGray()]

ItemEvents.modifyTooltips(event => {
    event.modifyAll(tooltip => tooltip.dynamic('has_nbt'))
})

ItemEvents.dynamicTooltips('has_nbt', event => {
    // creative = jei building its search, otherwise only with f3+h on
    if (!event.advanced && !event.creative) return
    // keep it to the stack, reading event.item.item eats ram
    if (!event.item.isComponentsPatchEmpty()) event.add(HAS_NBT_LINE)
})
