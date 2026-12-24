// cherry trees rain saplings with fallingtree, halve them

const CHERRY_SAPLINGS = {
    'minecraft:cherry_leaves': 'minecraft:cherry_sapling',
    'dreamwoods:icy_cherry_leaves': 'dreamwoods:icy_cherry_sapling',
    'dreamwoods:pink_cherry_leaves': 'dreamwoods:pink_cherry_sapling',
    'dreamwoods:white_cherry_leaves': 'dreamwoods:white_cherry_sapling',
    'trailsandtalesplus:white_cherry_leaves': 'trailsandtalesplus:white_cherry_sapling'
}

LootJS.modifiers(event => {
    Object.keys(CHERRY_SAPLINGS).forEach(leaves => {
        event.addBlockModifier(leaves)
            .randomChance(0.5)
            .removeLoot(CHERRY_SAPLINGS[leaves])
    })
})
