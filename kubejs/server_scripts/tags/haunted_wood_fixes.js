// ghosts forgot a few things on its wood set

ServerEvents.tags('block', event => {
    event.add('minecraft:mineable/axe', 'ghosts:haunted_stairs')
    event.add('minecraft:stairs', 'ghosts:haunted_stairs')
    event.add('minecraft:wooden_stairs', 'ghosts:haunted_stairs')
    // signs aren't in the sign tags, so no axe
    event.add('minecraft:standing_signs', 'ghosts:haunted_sign')
    event.add('minecraft:wall_signs', 'ghosts:haunted_wall_sign')
    event.add('minecraft:ceiling_hanging_signs', 'ghosts:haunted_hanging_sign')
    event.add('minecraft:wall_hanging_signs', 'ghosts:haunted_wall_hanging_sign')
})

ServerEvents.tags('item', event => {
    event.add('minecraft:stairs', 'ghosts:haunted_stairs')
    event.add('minecraft:wooden_stairs', 'ghosts:haunted_stairs')
    event.add('minecraft:signs', 'ghosts:haunted_sign')
    event.add('minecraft:hanging_signs', 'ghosts:haunted_hanging_sign')
})
