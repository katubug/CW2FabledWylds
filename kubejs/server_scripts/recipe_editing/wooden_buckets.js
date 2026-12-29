// meadow wooden buckets work wherever a bucket does. they hand back the empty one themselves

ServerEvents.tags('item', event => {
    event.add('c:buckets/empty', 'meadow:wooden_bucket')
    event.add('c:buckets/water', 'meadow:wooden_water_bucket')
    event.add('c:buckets/milk', 'meadow:wooden_milk_bucket')
    event.add('c:drinks/milk', 'meadow:wooden_milk_bucket')
})

ServerEvents.recipes(event => {
    // these fill a bucket or use it as the pot container, wooden in = iron out
    const skip = [
        'farmersdelight:milk_bucket_from_bottles',
        'kubejs:goat_milk_bucket_from_bottles',
        'mynethersdelight:crafting/hotcream_bucket',
        'mynethersdelight:crafting/hot_wings_bucket',
        'mynethersdelight:cooking/hotcream',
        'supplementaries:lumisene_bucket',
        'the_bumblezone:honey_bucket/from_honey_block',
        'the_bumblezone:honey_bucket/from_honey_bottle',
        'the_bumblezone:royal_jelly_bucket/from_royal_jelly_bottle',
        'hearthandharvest:integration/brewinandchewin/pouring/goat_milk_bucket',
        'delighto_flight:cooking/thunder_fruit_stew',
        'twilightdelight:cooking/fiery_blood_curd'
    ]
    const notSkipped = { not: skip.map(id => ({ id: id })) }
    event.replaceInput(notSkipped, 'minecraft:bucket', '#c:buckets/empty')
    event.replaceInput(notSkipped, 'minecraft:water_bucket', '#c:buckets/water')
    // exact or it eats every milk tag, bottles and all
    event.replaceInput(notSkipped, { match: 'minecraft:milk_bucket', exact: true }, '#c:buckets/milk')
})
