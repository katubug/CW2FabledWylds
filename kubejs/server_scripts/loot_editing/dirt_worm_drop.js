// worms from digging dirt, fortune helps
LootJS.modifiers((event) => {
    let dirts = [
        'minecraft:dirt',
        'minecraft:grass_block',
        'minecraft:coarse_dirt',
        'minecraft:podzol',
        'minecraft:rooted_dirt',
        'minecraft:mud',
        'minecraft:farmland',
    ]

    dirts.forEach((dirt) => {
        event
            .addBlockModifier(dirt)
            // chance per fortune level: none, I, II, III
            .randomChanceWithEnchantment('minecraft:fortune', [0.03, 0.05, 0.07, 0.1])
            .addLoot('starcatcher:worm')
    })
})
