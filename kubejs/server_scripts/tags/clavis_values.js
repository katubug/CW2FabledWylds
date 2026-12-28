// values live in config/clavis.yaml. tag values stack, so one tier per item
// no armor/tools, #c:armors and #c:tools already count

ServerEvents.tags('item', event => {
    event.add('fabled_wylds:clavis/treasure', [
        'hexerei:spell_scroll', 'hexerei:crow_ankh_amulet', 'hexerei:crow_flute', 'hexerei:blood_sigil',
        'hexerei:gold_rings', 'hexerei:mushroom_witch_hat',
        'hexalia:menders_salve', 'hexalia:brew_of_gravebloom',
        'twilightforest:charm_of_life_1', 'twilightforest:charm_of_keeping_1', 'twilightforest:transformation_powder',
        'twilightforest:magic_map', 'twilightforest:ore_magnet', 'twilightforest:crown_splinter',
        'twilightforest:greater_potion_flask', 'twilightforest:time_sapling', 'twilightforest:transformation_sapling',
        'twilightforest:mining_sapling', 'twilightforest:sorting_sapling',
        'pikafishing:gold_coin', 'pikafishing:four_leaf_clover_pendant', 'pikafishing:lapis_pendant',
        'pikafishing:cryogenic_pendant', 'pikafishing:love_omamori', 'pikafishing:dreamcatcher',
        'pikafishing:magic_conch_shell', 'pikafishing:mani_khorlo', 'pikafishing:void_storage_bag',
        'hollowmarch:phantomite', 'hollowmarch:pearl_of_the_depths', 'hollowmarch:mirage_lens',
        'hollowmarch:nomads_pouch_gold', 'hollowmarch:nomads_pouch_diamond', 'hollowmarch:healing_flask',
        'hollowmarch:wanderer_horn',
        'endrem:black_eye', 'endrem:cold_eye', 'endrem:corrupted_eye', 'endrem:cursed_eye', 'endrem:lost_eye',
        'endrem:magical_eye', 'endrem:nether_eye', 'endrem:old_eye', 'endrem:rogue_eye', 'endrem:sculk_eye',
        'sophisticatedbackpacks:gold_backpack', 'sophisticatedbackpacks:diamond_backpack',
        'sophisticatedbackpacks:advanced_magnet_upgrade'
    ])
    event.add('fabled_wylds:clavis/valuable', [
        'hexerei:small_satchel', 'hexerei:herb_enhanced_broom_brush', 'hexerei:herb_jar', 'hexerei:infused_fabric',
        'hexerei:crow_blank_amulet', 'hexerei:waxing_kit',
        'hexalia:spirit_powder', 'hexalia:ghost_powder', 'hexalia:mandrake', 'hexalia:herb_jar',
        'roots:antlers', 'roots:carapace', 'roots:apple_cordial', 'roots:dandelion_cordial', 'roots:lilac_cordial',
        'roots:peony_cordial', 'roots:rose_cordial',
        'pikafishing:silver_coin', 'pikafishing:special_bait', 'pikafishing:refined_bait',
        'hollowmarch:nomads_pouch_copper', 'hollowmarch:mystery_flask',
        'twilightforest:hollow_oak_sapling', 'twilightforest:canopy_sapling', 'twilightforest:twilight_oak_sapling',
        'twilightforest:brittle_potion_flask', 'twilightforest:peacock_feather_fan',
        'sophisticatedbackpacks:backpack', 'sophisticatedbackpacks:copper_backpack', 'sophisticatedbackpacks:iron_backpack',
        'sophisticatedbackpacks:magnet_upgrade', 'sophisticatedbackpacks:pickup_upgrade', 'sophisticatedbackpacks:feeding_upgrade'
    ])
})
