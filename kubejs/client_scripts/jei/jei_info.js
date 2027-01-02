RecipeViewerEvents.addInformation('item', event => {

        event.add('hexerei:pestle_and_mortar', [
                "Cannot be crafted - buy it from the Quest Shoppe!"
        ])

        event.add('soulhome:soulkey', [
                "Hold in your hand and hold right click to enter or exit your Soul Home."
        ])

        event.add('hearthandharvest:jar', [
                "For jams, peanut butter and pickles. Fits 4 to a block!",
                "Hold a full jar and right click to eat from it. Each jar has a few servings, and you get the empty jar back at the end."
        ])

        event.add('bakery:jar', [
                "For Bakery jams, chocolate and pudding."
        ])

        event.add('hexalia:herb_jar', [
                "Shows off up to 8 of one herb."
        ])

        event.add('enchanted:clay_jar', [
                "Pop these in a Witch's Oven to catch fumes."
        ])

        event.add('longwings:glass_jar', [
                "A cozy spot for a butterfly. Right click to open or close the lid."
        ])

        event.add('twilightforest:mason_jar', [
                "Holds and shows off one stack of almost anything."
        ])

        event.add('supplementaries:jar', [
                "Holds 3 buckets of liquid, or 12 bottles or potions. It can also store cookies, and small mobs like Slimes and Bees."
        ])

        event.add('bottledmobs:jar', [
                "Right click a stunned mob to bottle it."
        ])

        event.add('hexerei:herb_jar', [
                "Stores herbs. Hold Shift over it to see how it works."
        ])

        event.add('relics:ghostly_mantle', [
                "Grave Mist can suffocate other players! Your own FTB team is safe.",
                "To spare everyone else too, open the mantle's relic screen, find Grave Mist, and turn off \"Affects players on other teams\" under Ability Targeting."
        ])

        event.add('bottled_biomes:golden_feather', [
                "Chickens drop these once in a blue moon! About 1 in 100."
        ])

        event.add('icys-better-horses:horse_hooves_gear', [
                "Use an anvil to put these enchantments on a Horseshoe: Frost Walker, Feather Falling, Soul Speed, Depth Strider, Fire Aspect, Knockback and Momentum."
        ])

        event.add('enchanted:blood_poppy', [
                "Right click a red or brown mushroom with Mutandis Extremis, then give it about 30 seconds."
        ])

        event.add('enchanted:ember_moss', [
                "Right click a planted Snowbell with Mutandis, then give it about 30 seconds."
        ])

        event.add('enchanted:glint_weed', [
                "Right click cave vines with Mutandis, then give them about 30 seconds."
        ])

        event.add('hexalia:silkworm', [
                "Put a Silkworm and any leaves in a crafting grid to get 2 Silk Fiber. 3 Silk Fiber in a Spinning Wheel make Silk Thread.",
                "You can find Silkworms by breaking Silk Cocoons, or the Silkworm Cocoons on the sides of Cottonwood and Dark Oak trees."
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

        event.add('create:wrench', [
                "Rotates, configures and picks up blocks from Create, Pipez, Refined Storage and Framed Blocks.",
                "It also does Create's special jobs, like fiddling with belts, deployers and girders."
        ])

        event.add('supplementaries:wrench', [
                "Rotates almost any block, even plain old stairs and logs. Works on armor stands too!",
                "It won't configure pipes or machines while it's in your main hand. Use the Engineer's Wrench for those."
        ])

        event.add('framedblocks:framed_hammer', [
                "Knocks the camo back out of a Framed Block. No other tool can do this one!"
        ])

        event.add('framedblocks:framed_screwdriver', [
                "Cycles through a Framed Block's extra looks. No other tool can do this one!"
        ])

        event.add('hexalia:tree_resin', [
                "Right click a resin-bearing log with an Athame or a metal knife. Wood, stone and flint knives won't work.",
                "This strips the log, so you'll only get resin from it once."
        ])

        event.add('delighto_flight:cloud', [
                "Clouds form on top of cauldrons, if you go high enough! Put a cauldron of water or powder snow at Y 193 or above, with open sky and an empty space over it, then wait a minute or so.",
                "Collect the cloud to make room for the next one. The cauldron slowly runs dry, so top it up now and then.",
                "You can also find them on Cloud Islands."
        ])

        event.add('cluttered:hand_drill', [
                "Right click a placed Cluttered block to change its look! It works on wallpapers, tiles, pillars, brackets, bookshelves and more. Keep clicking to see every style.",
                "Sneak + right click to rotate a block instead."
        ])

        // only come from the hand drill, no recipes
        const drillOnly = {
                "Reclaimed Bricks": [
                        'antique_bricks_border'
                ],
                "Blue Rose Wallpaper": [
                        'blue_rose_striped_wallpaper_bottom', 'blue_rose_striped_wallpaper_top'
                ],
                "Checkered Green Wallpaper": [
                        'checkered_green_strawberry_wallpaper'
                ],
                "Checkered Pink Wallpaper": [
                        'checkered_pink_strawberry_wallpaper'
                ],
                "Chic Wallpaper": [
                        'chic_wallpaper_lower_trim', 'chic_wallpaper_upper_trim'
                ],
                "Confectionary Wallpaper": [
                        'confectionary_wallpaper_bottom', 'confectionary_wallpaper_top'
                ],
                "Dark Starry Wallpaper": [
                        'dark_starry_wallpaper_lower_trim', 'dark_starry_wallpaper_upper_trim'
                ],
                "Anchor Motif Wallpaper": [
                        'diamond_wallpaper_anchor_bottom_brown', 'diamond_wallpaper_anchor_bottom_white', 'diamond_wallpaper_anchor_top_brown',
                        'diamond_wallpaper_anchor_top_white'
                ],
                "Apple Motif Wallpaper": [
                        'diamond_wallpaper_apple_bottom_brown', 'diamond_wallpaper_apple_bottom_color', 'diamond_wallpaper_apple_bottom_white',
                        'diamond_wallpaper_apple_top_brown', 'diamond_wallpaper_apple_top_color', 'diamond_wallpaper_apple_top_white'
                ],
                "Blackberry Motif Wallpaper": [
                        'diamond_wallpaper_blackberry_bottom_brown', 'diamond_wallpaper_blackberry_bottom_color', 'diamond_wallpaper_blackberry_bottom_white',
                        'diamond_wallpaper_blackberry_top_brown', 'diamond_wallpaper_blackberry_top_color', 'diamond_wallpaper_blackberry_top_white'
                ],
                "Blueberry Motif Wallpaper": [
                        'diamond_wallpaper_blueberry_bottom_brown', 'diamond_wallpaper_blueberry_bottom_color', 'diamond_wallpaper_blueberry_bottom_white',
                        'diamond_wallpaper_blueberry_top_brown', 'diamond_wallpaper_blueberry_top_color', 'diamond_wallpaper_blueberry_top_white'
                ],
                "Bone Motif Wallpaper": [
                        'diamond_wallpaper_bones_bottom_brown', 'diamond_wallpaper_bones_bottom_white', 'diamond_wallpaper_bones_top_brown',
                        'diamond_wallpaper_bones_top_white'
                ],
                "Bouquet Motif Wallpaper": [
                        'diamond_wallpaper_bouquet_bottom_brown', 'diamond_wallpaper_bouquet_bottom_color', 'diamond_wallpaper_bouquet_bottom_white',
                        'diamond_wallpaper_bouquet_top_brown', 'diamond_wallpaper_bouquet_top_color', 'diamond_wallpaper_bouquet_top_white'
                ],
                "Brown Mushroom Motif Wallpaper": [
                        'diamond_wallpaper_brown_mushroom_bottom_brown', 'diamond_wallpaper_brown_mushroom_bottom_color', 'diamond_wallpaper_brown_mushroom_bottom_white',
                        'diamond_wallpaper_brown_mushroom_top_brown', 'diamond_wallpaper_brown_mushroom_top_color', 'diamond_wallpaper_brown_mushroom_top_white'
                ],
                "Green Grape Motif Wallpaper": [
                        'diamond_wallpaper_green_grapes_bottom_brown', 'diamond_wallpaper_green_grapes_bottom_color', 'diamond_wallpaper_green_grapes_bottom_white',
                        'diamond_wallpaper_green_grapes_top_brown', 'diamond_wallpaper_green_grapes_top_color', 'diamond_wallpaper_green_grapes_top_white'
                ],
                "Lemon Motif Wallpaper": [
                        'diamond_wallpaper_lemon_bottom_brown', 'diamond_wallpaper_lemon_bottom_color', 'diamond_wallpaper_lemon_bottom_white',
                        'diamond_wallpaper_lemon_top_brown', 'diamond_wallpaper_lemon_top_color', 'diamond_wallpaper_lemon_top_white'
                ],
                "Orange Motif Wallpaper": [
                        'diamond_wallpaper_orange_bottom_brown', 'diamond_wallpaper_orange_bottom_color', 'diamond_wallpaper_orange_bottom_white',
                        'diamond_wallpaper_orange_top_brown', 'diamond_wallpaper_orange_top_color', 'diamond_wallpaper_orange_top_white'
                ],
                "Pear Motif Wallpaper": [
                        'diamond_wallpaper_pear_bottom_brown', 'diamond_wallpaper_pear_bottom_color', 'diamond_wallpaper_pear_bottom_white',
                        'diamond_wallpaper_pear_top_brown', 'diamond_wallpaper_pear_top_color', 'diamond_wallpaper_pear_top_white'
                ],
                "Plum Motif Wallpaper": [
                        'diamond_wallpaper_plum_bottom_brown', 'diamond_wallpaper_plum_bottom_color', 'diamond_wallpaper_plum_bottom_white',
                        'diamond_wallpaper_plum_top_brown', 'diamond_wallpaper_plum_top_color', 'diamond_wallpaper_plum_top_white'
                ],
                "Purple Grape Motif Wallpaper": [
                        'diamond_wallpaper_purple_grapes_bottom_brown', 'diamond_wallpaper_purple_grapes_bottom_color', 'diamond_wallpaper_purple_grapes_bottom_white',
                        'diamond_wallpaper_purple_grapes_top_brown', 'diamond_wallpaper_purple_grapes_top_color', 'diamond_wallpaper_purple_grapes_top_white'
                ],
                "Red Mushroom Motif Wallpaper": [
                        'diamond_wallpaper_red_mushroom_bottom_brown', 'diamond_wallpaper_red_mushroom_bottom_color', 'diamond_wallpaper_red_mushroom_bottom_white',
                        'diamond_wallpaper_red_mushroom_top_brown', 'diamond_wallpaper_red_mushroom_top_color', 'diamond_wallpaper_red_mushroom_top_white'
                ],
                "Strawberry Motif Wallpaper": [
                        'diamond_wallpaper_strawberry_bottom_brown', 'diamond_wallpaper_strawberry_bottom_color', 'diamond_wallpaper_strawberry_bottom_white',
                        'diamond_wallpaper_strawberry_top_brown', 'diamond_wallpaper_strawberry_top_color', 'diamond_wallpaper_strawberry_top_white'
                ],
                "Floral Berry Wallpaper": [
                        'floral_berry_wallpaper_bottom', 'floral_berry_wallpaper_top'
                ],
                "Ghost Wallpaper": [
                        'ghost_wallpaper_bottom', 'ghost_wallpaper_top', 'ghost_wallpaper_trim'
                ],
                "Gingerbread Bricks": [
                        'gingerbread_bricks_corner', 'gingerbread_bricks_top', 'gingerbread_bricks_top_corner'
                ],
                "Halloween Wallpaper": [
                        'halloween_wallpaper_bottom', 'halloween_wallpaper_top'
                ],
                "Marigold Wallpaper": [
                        'marigold_wallpaper_bottom', 'marigold_wallpaper_top'
                ],
                "Mint Wallpaper": [
                        'mint_wallpaper_bottom', 'mint_wallpaper_top'
                ],
                "Pink Stripe Wallpaper": [
                        'pink_striped_wallpaper_lower_trim', 'pink_striped_wallpaper_upper_trim'
                ],
                "Rialto Gold Wallpaper": [
                        'rialto_wallpaper_lower_trim', 'rialto_wallpaper_upper_trim'
                ],
                "Starry Wallpaper": [
                        'starry_wallpaper_lower_trim', 'starry_wallpaper_upper_trim'
                ],
                "Striped Floral Wallpaper": [
                        'striped_floral_wallpaper_bottom', 'striped_floral_wallpaper_top'
                ],
                "a Wood Victorian Bracket": [
                        'wooden_victorian_bracket_bow', 'wooden_victorian_bracket_bow_scroll', 'wooden_victorian_bracket_scroll',
                        'wooden_victorian_bracket_scroll_shelf', 'wooden_victorian_bracket_star', 'wooden_victorian_bracket_star_scroll'
                ]
        }
        // one add per base, every add walks all of jei's items
        Object.keys(drillOnly).forEach(base => {
                let ids = drillOnly[base].map(id => 'cluttered:' + id).filter(id => Item.exists(id))
                if (!ids.length) return
                event.add(ids, [
                        "Place " + base + ", then right click the block with a Hand Drill. Keep clicking until you get the style you want."
                ])
        })
})