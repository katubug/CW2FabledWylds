// h&h butter in chests -> farm & charm's, before the nuke pass strips it

LootJS.modifiers(event => {
    event.addTableModifier(LootType.CHEST)
        .replaceLoot('hearthandharvest:butter', LootEntry.of('farm_and_charm:butter'), true)
})
