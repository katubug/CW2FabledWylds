// lock picks in dungeon + village chests
const LOCK_PICK_TABLES = [
    'minecraft:chests/simple_dungeon',
    /minecraft:chests\/village\/.*/,
    /lios_outlandish_villages:chests\/.*/,
    /morevillagers:chests\/village\/.*/,
    /trek:village\/.*/,
    'qrafty:village/tsumago',
    /betterend:chests\/end_village_.*/,
    /betterdungeons:.*\/chests\/.*/,
    /epic:chests\/dungeon_.*/,
]

LootJS.modifiers(event => {
    event.addTableModifier(LOCK_PICK_TABLES)
        .randomChance(0.15)
        .addLoot(LootEntry.of('clavis:lock_pick').setCount([1, 3]))
})
