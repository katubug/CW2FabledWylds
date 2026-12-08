// #fabled_wylds:altar_power_sources and #fabled_wylds:altar_upgrades so #altar works in JEI (FB-012)
// numbers + block ids come from startup_scripts/altar_power_data.js

ServerEvents.tags('item', event => {
    // block tags cant be read here, so these are copied from witch_integration_tags.js. keep in sync
    const WITCHY_ALTAR_BLOCKS = [
        'hexerei:book_of_shadows_altar', 'hexerei:willow_altar', 'hexerei:witch_hazel_altar',
        'hexerei:sage_crop', 'hexerei:mandrake_plant', 'hexalia:mandrake_crop', 'hexalia:wild_mandrake',
        'hexerei:belladonna_plant', 'hexerei:mugwort_bush', 'hexerei:yellow_dock_bush',
        'hexerei:mahogany_broom_stand', 'hexerei:willow_broom_stand', 'hexerei:witch_hazel_broom_stand',
        'hexerei:pestle_and_mortar', 'hexerei:willow_courier_depot', 'hexerei:mahogany_courier_depot',
        'hexerei:witch_hazel_courier_depot', 'roots:primal_grove_stone', 'roots:fairy_grove_stone',
        'roots:elemental_grove_stone', 'roots:twilight_grove_stone', 'roots:fungal_grove_stone',
        'roots:cultivation_grove_stone', 'minecraft:budding_amethyst', 'minecraft:small_amethyst_bud',
        'minecraft:medium_amethyst_bud', 'minecraft:large_amethyst_bud', 'hexerei:budding_selenite',
        'hexerei:large_selenite_bud', 'hexerei:medium_selenite_bud', 'hexerei:small_selenite_bud'
    ]

    let sources = []
    let upgrades = []
    Item.list.forEach(stack => {
        let block = stack.item.block
        if (!block) return
        let id = String(block.id)
        if (global.ALTAR_BLOCKS[id] || WITCHY_ALTAR_BLOCKS.includes(id)) sources.push(String(stack.id))
        if (global.ALTAR_UPGRADES[id]) upgrades.push(String(stack.id))
    })

    event.add('fabled_wylds:altar_power_sources', sources)
    // vanilla + enchanted tag sources have matching item tags
    event.add('fabled_wylds:altar_power_sources', ['#minecraft:flowers', '#minecraft:leaves', '#minecraft:logs', '#minecraft:saplings', '#enchanted:leaves', '#enchanted:logs'])
    event.add('fabled_wylds:altar_upgrades', upgrades)
})
