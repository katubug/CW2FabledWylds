// sweet cherries are a rare bonus on hh cherries, like sweet strawberries
LootJS.modifiers(event => {
    event
        .addBlockModifier('hearthandharvest:hanging_cherries')
        .matchBlock('hearthandharvest:hanging_cherries', { age: '3', placed: 'false' })
        .randomChance(0.05)
        .addLoot('environmental:cherries')
})

// hand picking pops the fruit in code, skips the loot table
BlockEvents.rightClicked('hearthandharvest:hanging_cherries', event => {
    if (String(event.hand) != 'MAIN_HAND') return
    const block = event.block
    if (String(block.properties.age) != '3' || String(block.properties.placed) == 'true') return
    if (Math.random() >= 0.05) return
    block.popItem('environmental:cherries')
})
