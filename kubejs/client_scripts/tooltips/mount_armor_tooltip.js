ItemEvents.modifyTooltips(event => {
    event.add([
        'minecraft:leather_horse_armor',
        'minecraft:copper_horse_armor',
        'minecraft:iron_horse_armor',
        'minecraft:golden_horse_armor',
        'minecraft:diamond_horse_armor',
        'minecraft:netherite_horse_armor'
    ].filter(id => Item.exists(id)), Text.of('Not just for horses anymore!').gray())
})
