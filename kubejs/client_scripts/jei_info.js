RecipeViewerEvents.addInformation('item', event => {
        event.add('seamsandstitches:dye_basin', [
                'Fill it with water, toss in a dye, then dunk your stuff!',
                'Works on wool, carpets, beds, candles, glass, terracotta, concrete, banners, leather gear and backpacks.'
        ])

        event.add('hexerei:pestle_and_mortar', [
                "Cannot be crafted - buy it from the Quest Shoppe!"
        ])

        event.add('soulhome:soulkey', [
                "Hold in your hand and hold right click to enter or exit your Soul Home."
        ])

        event.add('waystones:twinbound_feather', [
                "Can be equipped as a charm! While you're wearing it, linked friends can teleport to you, and you can pick them as a destination in your own waystone menus.",
                "To link feathers, you and a friend both need to hold one. Face each other up close and hold right click."
        ])

        event.add('reliquary:lantern_of_paranoia', [
                "Can be equipped on your belt! While it's on, it uses torches from your inventory to light up dark spots around you.",
                "You can't toggle it while it's equipped. Hold it and sneak + right click to turn it on or off."
        ])

        event.add('reliquary:infernal_tear', [
                "Can be equipped as a charm! While it's on, it burns its chosen item from your inventory into experience.",
                "You have to hold it to set it up: right click to choose an item (or clear it), and sneak + right click to turn it on or off."
        ])

        event.add('reliquary:void_tear', [
                "Can be equipped as a charm! While it's on, it stores or restocks its chosen item, depending on the mode.",
                "You have to hold it to set it up: right click while it's empty to choose an item, sneak + right click to turn it on or off, and sneak + scroll to change modes.",
                "As a curio, it won't grab drops off the ground when your inventory is full."
        ])
})