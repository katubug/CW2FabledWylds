// hexerei mandrake bits in chests -> hexalia's, before the nuke pass strips them

LootJS.modifiers(event => {
    event.addTableModifier(LootType.CHEST)
        .replaceLoot('hexerei:mandrake_root', LootEntry.of('hexalia:mandrake'), true)
        .replaceLoot('hexerei:mandrake_seeds', LootEntry.of('hexalia:mandrake_seeds'), true)
})
