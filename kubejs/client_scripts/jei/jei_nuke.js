// Hides nuked items from JEI/EMI completely (item + all recipe displays).
// Item list is defined in startup_scripts/nuked_items.js

RecipeViewerEvents.removeEntriesCompletely('item', event => {
    // one missing id kills the whole loop, so skip + log
    const hide = id => {
        if (Item.exists(id)) event.remove(id)
        else console.warn(`jei_nuke: ${id} doesn't exist, skipping`)
    }
    global.NUKED_ITEMS.forEach(hide)
    // Item.exists chokes on the [component] ids
    global.HIDDEN_VARIANTS.forEach(id => event.remove(id))
})
