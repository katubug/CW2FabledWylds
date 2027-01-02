// numbers + block ids come from startup_scripts/altar_power_data.js

const $AltarBuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $AltarResLoc = Java.loadClass('net.minecraft.resources.ResourceLocation')

// item that places a block, null if none
function altarItemOf(blockId) {
    let key = $AltarResLoc.parse(blockId)
    if (!$AltarBuiltIn.BLOCK.containsKey(key)) return null
    let id = String($AltarBuiltIn.ITEM.getKey($AltarBuiltIn.BLOCK.get(key).asItem()))
    return id == 'minecraft:air' ? null : id
}

ServerEvents.tags('item', event => {
    // these are copied from witch_integration_tags.js. keep in sync
    const WITCHY_ALTAR_BLOCKS = [
        'hexerei:mahogany_altar', 'hexerei:willow_altar', 'hexerei:witch_hazel_altar',
        'hexerei:sage_crop', 'hexerei:mandrake_plant', 'hexalia:mandrake_crop', 'hexalia:wild_mandrake',
        'hexerei:belladonna_plant', 'hexerei:mugwort_bush', 'hexerei:yellow_dock_bush',
        'hexerei:jasmine_plant',
        'hexerei:mahogany_broom_stand', 'hexerei:willow_broom_stand', 'hexerei:witch_hazel_broom_stand',
        'hexerei:pestle_and_mortar', 'hexerei:willow_courier_depot', 'hexerei:mahogany_courier_depot',
        'hexerei:witch_hazel_courier_depot', 'roots:animate_grove_stone', 'roots:unity_grove_stone',
        'roots:elemental_grove_stone', 'roots:twilight_grove_stone', 'roots:fungal_grove_stone',
        'roots:cultivation_grove_stone', 'minecraft:budding_amethyst', 'minecraft:small_amethyst_bud',
        'minecraft:medium_amethyst_bud', 'minecraft:large_amethyst_bud', 'hexerei:budding_selenite',
        'hexerei:large_selenite_bud', 'hexerei:medium_selenite_bud', 'hexerei:small_selenite_bud'
    ]

    // table comes from /registrydump, same one the tooltips use. no item/block classes in js (ram)
    let raw = String(JsonIO.readString('kubejs/config/altar_tooltips.json'))
    let table = raw && raw != 'null' ? JSON.parse(raw) : {}
    if (!Object.keys(table).length) console.warn('[altar tags] no kubejs/config/altar_tooltips.json, run /registrydump')

    let sources = []
    let upgrades = []
    Object.keys(table).forEach(id => {
        if (!Item.exists(id)) return // stale table
        if (table[id].src) sources.push(id)
        if (table[id].up) upgrades.push(id)
    })
    // these aren't in the table, only ~30 so looking them up is fine
    WITCHY_ALTAR_BLOCKS.forEach(id => {
        let item = altarItemOf(id)
        if (item && sources.indexOf(item) == -1) sources.push(item)
    })

    event.add('fabled_wylds:altar_power_sources', sources)
    // block lookup only finds the plant item, not the seeds
    event.add('fabled_wylds:altar_power_sources', [
        'hexerei:belladonna_seeds', 'hexerei:mugwort_seeds', 'hexerei:yellow_dock_seeds',
        'hexerei:jasmine_seeds', 'hexerei:sage_seeds'
    ])
    // vanilla + enchanted tag sources have matching item tags
    event.add('fabled_wylds:altar_power_sources', ['#minecraft:flowers', '#minecraft:leaves', '#minecraft:logs', '#minecraft:saplings', '#enchanted:leaves', '#enchanted:logs'])
    event.add('fabled_wylds:altar_upgrades', upgrades)
})
