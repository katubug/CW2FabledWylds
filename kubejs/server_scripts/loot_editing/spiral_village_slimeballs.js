// lio's drinks chests had magma cream in the overworld, slimeballs instead
LootJS.modifiers(event => {
    event.addTableModifier('lios_outlandish_villages:chests/general/drinks')
        .replaceLoot('minecraft:magma_cream', LootEntry.of('minecraft:slime_ball'), true)
})
