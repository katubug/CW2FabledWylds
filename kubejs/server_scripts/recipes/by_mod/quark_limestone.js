// meadow/dot/create limestone can stonecut into quark limestone and back
// tag half lives in tags/limestone.js
ServerEvents.recipes(event => {
    event.stonecutting('quark:limestone', '#create:stone_types/limestone').id('kubejs:quark_limestone/limestone_from_limestones')
})
