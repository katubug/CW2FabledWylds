// bone meal in chests becomes fertilizer, same count

LootJS.modifiers(event => {
    event.addTableModifier(LootType.CHEST)
        .replaceLoot('minecraft:bone_meal', LootEntry.of('farm_and_charm:fertilizer'), true)
})
