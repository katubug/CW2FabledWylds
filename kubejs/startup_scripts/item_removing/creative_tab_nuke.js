// Pulls nuked items out of every creative tab + search.
// Item list is defined in startup_scripts/nuked_items.js
// raw neoforge event so we don't need a list of every tab

const $BuildCreativeModeTabContentsEvent = Java.loadClass('net.neoforged.neoforge.event.BuildCreativeModeTabContentsEvent')
const $EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $TabVisibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility')
const $ItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')

// built once, this fires for every tab. not at load, nuked_items.js loads after this
let tabNukeSet = null
let tabNukeVariants = {} // item id: [stacks]

function tabNukeInit() {
    if (tabNukeSet != null) return
    tabNukeSet = new Set(global.NUKED_ITEMS)
    global.HIDDEN_VARIANTS.forEach(id => {
        let item = id.split('[')[0]
        if (!tabNukeVariants[item]) tabNukeVariants[item] = []
        tabNukeVariants[item].push(Item.of(id))
    })
}

// lowest so mods that add stuff in this same event go first
NativeEvents.onEvent($EventPriority.LOWEST, $BuildCreativeModeTabContentsEvent, event => {
    tabNukeInit()
    let shouldHide = stack => {
        let id = String(stack.id)
        if (tabNukeSet.has(id)) return true
        let variants = tabNukeVariants[id]
        return variants != null && variants.some(v => $ItemStack.isSameItemSameComponents(stack, v))
    }

    // toArray() copies, can't remove while iterating the live set
    for (let stack of event.getParentEntries().toArray()) {
        if (shouldHide(stack)) event.remove(stack, $TabVisibility.PARENT_TAB_ONLY)
    }
    for (let stack of event.getSearchEntries().toArray()) {
        if (shouldHide(stack)) event.remove(stack, $TabVisibility.SEARCH_TAB_ONLY)
    }
})
