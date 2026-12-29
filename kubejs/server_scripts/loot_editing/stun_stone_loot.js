// stun stones are craftable, only netherite is worth finding
const CHEST_STUN_STONES = ['stun_stone', 'copper_stun_stone', 'iron_stun_stone', 'obsidian_stun_stone', 'diamond_stun_stone']

LootJS.modifiers(event => {
    const noStones = event.addTableModifier(LootType.CHEST)
    CHEST_STUN_STONES.forEach(stone => noStones.removeLoot(`bottledmobs:${stone}`))

    event.addTableModifier('minecraft:chests/end_city_treasure')
        .randomChance(0.15)
        .addLoot(LootEntry.of('bottledmobs:netherite_stun_stone').setCount([1, 2]))
})
