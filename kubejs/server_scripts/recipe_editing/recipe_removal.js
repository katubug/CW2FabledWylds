ServerEvents.recipes(event => {

	// All Recipe Removal
	let toRemove = [
		//Removed Recipes
		{ id: 'farm_and_charm:stove/improved_bread' },
		{ id: 'quark:tweaks/crafting/utility/bent/bread' },
		{ id: 'utilitarian:utility/bread' },
		{ id: 'hearthandharvest:flour_dough_from_water_bottle' },
		{ id: 'hearthandharvest:flour_dough_from_water_bucket' },
		{ id: 'hearthandharvest:flour_dough_from_egg' },
		{ id: 'farmersdelight:wheat_dough_from_egg' },
		{ id: 'minecraft:bread' },
		{ id: 'regions_unexplored:barley_smelting' },
		{ id: 'regions_unexplored:barley_smoking' },
		{ id: 'hexalia:leather_from_salt'},
		{ id: 'livestock:salt_from_water' }, // h&h salt only
		{ id: 'minecraft:lodestone' }, // keep the iron one, uncrafting this gave netherite
		{ output: 'broom_closet:cat_ears'},
		{ output: 'broom_closet:demon_horns'},
		{ output: 'broom_closet:druid_horns'},
		{ output: 'broom_closet:elf_ears'},
		{ output: 'broom_closet:frog'},
		{ output: 'broom_closet:frog_top_hat'},
		{ output: 'broom_closet:goblin_ears'},
		{ output: 'broom_closet:antlers'},
		{ output: 'waystones:waystone'},
		{ id: 'waystones:mossy_waystone'},
		{ id: 'roots:sylvan_leather_saddle'},
		{ id: 'utilitarian:utility/birch_logs_to_slabs'},
        { id: 'utilitarian:utility/oak_logs_to_slabs'},
        { id: 'utilitarian:utility/cherry_logs_to_slabs'},
        { id: 'utilitarian:utility/crimson_logs_to_slabs'},
        { id: 'utilitarian:utility/acacia_logs_to_slabs'},
        { id: 'utilitarian:utility/jungle_logs_to_slabs'},
        { id: 'utilitarian:utility/mangrove_logs_to_slabs'},
        { id: 'utilitarian:utility/dark_oak_logs_to_slabs'},
        { id: 'utilitarian:utility/warped_logs_to_slabs'},
        { id: 'utilitarian:utility/spruce_logs_to_slabs'},
        { id: 'utilitarian:utility/bamboo_logs_to_slabs'},
		//Replaced Recipes
		{ id: 'hexalia:athame'},
		{ id: 'farmersdelight:wheat_dough_from_water' },
		{ output: 'meadow:oil_lantern' },
		{ output: 'beautify:hanging_pot' },
		{ output: 'tarotcards:tarot_deck' },
		{ mod: 'plushie_buddies' },
		{ id: 'netherdepthsupgrade:eyeball' },
		{ id: 'netherdepthsupgrade:fortress_grouper_plate' },
		{ output: 'minecraft:brush' },
		{ output: 'betterarcheology:iron_brush' },
		{ output: 'betterarcheology:diamond_brush' },
		{ output: 'minecraft:cake' },
		{ id: 'farm_and_charm:pot_cooking/nettle_tea' },
		//{ id: 'hexerei:leather_from_drying_rack' },
		{ id: 'hexerei:mahogany_broom_from_mixing_cauldron' },
		{ id: 'hexerei:willow_broom_from_mixing_cauldron' },
		{ id: 'hexerei:witch_hazel_broom_from_mixing_cauldron' },
		{ output: 'hexerei:pestle_and_mortar' },
		{ output: 'hexerei:mixing_cauldron' },
		{ id: 'farmersdelight:cooking/unripe_cheddar_cheese_wheel' },
		{ id: 'farmersdelight:cooking/unripe_goat_cheese_wheel' },
		{ output: 'bakery:strawberry_cake' },
		{ output: 'trailandtales_delight:cherry_cake' },
		{ output: 'hearthandharvest:carrot_cake' },
		{ output: 'mysticsbiomes:vanilla_cake' },
		{ output: 'mysticsbiomes:pink_frosted_cake' },
		{ output: 'mysticsbiomes:purple_frosted_cake' },
		{ output: 'mysticsbiomes:cyan_frosted_cake' },
		{ output: 'mysticsbiomes:orange_frosted_cake' },
		{ output: 'mysticsbiomes:yellow_frosted_cake' },
		{ output: 'mysticsbiomes:lime_frosted_cake' },
		{ output: 'mysticsbiomes:chocolate_cake' },
		{ output: 'mysticsbiomes:strawberry_cake' },
		{ output: 'mysticsbiomes:peach_pie' },
		{ output: 'mysticsbiomes:cherry_pie' },
		{ output: 'hexalia:chillberry_pie' },
		{ output: 'farmersdelight:chocolate_pie' },
		{ output: 'farmersdelight:sweet_berry_cookie' },
		{ output: 'bakery:chocolate_glazed_cookie' },
		{ output: 'bakery:sweetberry_glazed_cookie' },
		{ output: 'bakery:strawberry_glazed_cookie' },
		{ output: 'hearthandharvest:peanut_butter_cookie' },
		{ output: 'twilightdelight:torchberry_cookie' },
		{ id: 'hearthandharvest:string_from_cotton' },
		{ output: 'meadow:cooking_frame' },
		{ output: 'fantasy_armor:wandering_wizard_helmet' },
		{ output: 'fantasy_armor:wandering_wizard_chestplate' },
		{ output: 'fantasy_armor:wandering_wizard_leggings' },
		{ output: 'fantasy_armor:wandering_wizard_boots' },
		{ output: 'whimsy_deco:orange_froggy_chair' },
		{ output: 'whimsy_deco:yellow_froggy_chair' },
		{ output: 'whimsy_deco:blue_froggy_chair' },
		{ output: 'whimsy_deco:pink_froggy_chair' },
		{ id: 'hearthandharvest:fertilizer_bag' },
		// betternether ships tag copies of vanilla recipes, dupes in jei
		{ mod: 'bclib' },
		{ id: 'twilightforest:lead_maze_ver' },
		{ id: 'vanillabackport:lead' } // 2 leads from 5 string, no slime

	];

	// plain output ones go in one pass, every non-id remove walks all recipes
	let outputs = [];
	for (const remove of toRemove) {
		if (remove.output && Object.keys(remove).length == 1) outputs.push(remove.output);
		else event.remove(remove);
	}
	event.remove({ output: outputs.filter(id => Item.exists(id)) });

	event.remove({ output: 'minecraft:green_dye', type: 'minecraft:smoking' })

})
