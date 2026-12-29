/**
 * Diamond Loot Staging — Chest Loot Modifiers
 *
 * Reads the negative stages set by new_mechanics/diamond_staging.js
 * and strips the relevant items from all chest-type loot tables.
 *
 *   no_iron     → remove raw minecraft:diamond
 *   no_diamonds → remove all vanilla diamond equipment
 *   no_nether   → remove netherite scrap, ingots, blocks and gear (not the upgrade template)
 *
 * Tombstone's abandoned graves skip loot tables, see mod_compatibility/tombstone_grave_netherite.js
 */

const DIAMOND_GEAR = new Set([
    'minecraft:diamond_sword',
    'minecraft:diamond_axe',
    'minecraft:diamond_pickaxe',
    'minecraft:diamond_shovel',
    'minecraft:diamond_hoe',
    'minecraft:diamond_helmet',
    'minecraft:diamond_chestplate',
    'minecraft:diamond_leggings',
    'minecraft:diamond_boots',
    'minecraft:diamond_horse_armor',
])

// needs String() or includes() misses
const isGatedNetherite = id => id.includes('netherite') && !id.includes('smithing_template')

LootJS.modifiers(event => {

    // Gate 1: raw diamonds hidden until iron pickaxe advancement
    event.addTableModifier(LootType.CHEST)
        .hasAnyStage('no_iron')
        .removeLoot('minecraft:diamond')

    // Gate 2: diamond gear hidden until diamonds mined advancement
    event.addTableModifier(LootType.CHEST)
        .hasAnyStage('no_diamonds')
        .removeLoot(ItemFilter.custom(item => DIAMOND_GEAR.has(item.id)))

    // Gate 3: netherite anything hidden until you've been to the nether
    event.addTableModifier(LootType.CHEST)
        .hasAnyStage('no_nether')
        .removeLoot(ItemFilter.custom(item => isGatedNetherite(String(item.id))))
})
