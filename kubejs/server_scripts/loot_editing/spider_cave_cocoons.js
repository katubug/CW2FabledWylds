// silk cocoons in the spider cave egg room chests

LootJS.modifiers(event => {
    event.addTableModifier('betterdungeons:spider_dungeon/chests/egg_room')
        .addLoot(LootEntry.of('crittersandcompanions:silk_cocoon').setCount([1, 3]))
})
