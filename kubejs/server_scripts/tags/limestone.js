ServerEvents.tags('item', event => {
    // lets quark limestone join the create limestone stonecutting group
    event.add('create:stone_types/limestone', 'quark:limestone')
})
