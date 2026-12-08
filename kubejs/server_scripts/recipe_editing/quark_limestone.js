ServerEvents.tags('item', event => {
    // meadow/dot/create limestone can stonecut into it and back
    event.add('create:stone_types/limestone', 'quark:limestone')
})

ServerEvents.recipes(event => {
    event.stonecutting('quark:limestone', '#create:stone_types/limestone').id('kubejs:quark_limestone/limestone_from_limestones')
})
