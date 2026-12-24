// backport's copper nugget is the only one, create/tf/roots ones are nuked
const COPPER_NUGGET = 'minecraft:copper_nugget'
const OLD_COPPER_NUGGETS = ['create:copper_nugget', 'twilightforest:copper_nugget']

ServerEvents.recipes(event => {
    // create has no kubejs schema here, so rebuild the json
    ;['create:crushing', 'create:splashing'].forEach(type => {
        event.forEachRecipe({ type: type }, r => {
            let json = JSON.parse(r.json.toString())
            let changed = false
            ;(json.results || []).forEach(res => {
                if (OLD_COPPER_NUGGETS.includes(res.id)) {
                    res.id = COPPER_NUGGET
                    changed = true
                }
            })
            if (changed) {
                event.remove({ id: r.getId() })
                event.custom(json).id(r.getId())
            }
        })
    })

    // copper berries
    event.replaceOutput({ id: 'twilightforest:material/smelted_copper_nugget' }, 'twilightforest:copper_nugget', COPPER_NUGGET)
    event.replaceOutput({ id: 'twilightforest:material/blasted_copper_nugget' }, 'twilightforest:copper_nugget', COPPER_NUGGET)

    // one ingot <-> nugget pair, create's
    event.replaceOutput({ id: 'create:crafting/materials/copper_nugget' }, 'create:copper_nugget', COPPER_NUGGET)
    event.remove({ id: 'twilightforest:copper_nuggets_to_ingot' })
    event.remove({ id: 'roots:copper_ingot_from_nuggets' })
})
