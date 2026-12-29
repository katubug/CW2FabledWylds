ItemEvents.modifyTooltips(event => {
    // slot stays hidden until you're wearing a choker
    event.add([
        'weaversparadise:bell',
        'weaversparadise:plate',
        'weaversparadise:ring',
        'weaversparadise:cat_ring',
        'weaversparadise:heart',
        'weaversparadise:fish'
    ].filter(id => Item.exists(id)), Text.of('Wear a Choker in your Necklace slot to unlock this slot').gray())
})
