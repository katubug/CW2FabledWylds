

const RESIN_KNIVES = [
	// roots (not wooden/stone)
	'roots:copper_knife', 'roots:silver_knife',
	'roots:iron_knife', 'roots:golden_knife', 'roots:diamond_knife', 'roots:netherite_knife',
	// iron, gold and up
	'farmersdelight:iron_knife', 'farmersdelight:golden_knife', 'farmersdelight:diamond_knife', 'farmersdelight:netherite_knife',
	'twilightdelight:ironwood_knife', 'twilightdelight:steeleaf_knife', 'twilightdelight:knightmetal_knife',
	'twilightdelight:fiery_knife', 'twilightdelight:ice_knife',
	'trailandtales_delight:cherry_iron_knife', 'trailandtales_delight:crimson_crystal_knife', 'trailandtales_delight:cyan_crystal_knife'
]

// every resin log strips so you only get one resin out of it
const RESIN_STRIPS = {
	'minecraft:dark_oak_log': 'minecraft:stripped_dark_oak_log',
	'hexalia:cottonwood_log': 'hexalia:stripped_cottonwood_log',
	'hexalia:cottonwood_wood': 'hexalia:stripped_cottonwood_wood',
	'hexalia:willow_log': 'hexalia:stripped_willow_log',
	'hexalia:willow_wood': 'hexalia:stripped_willow_wood',
	'hexerei:mahogany_log': 'hexerei:stripped_mahogany_log',
	'hexerei:willow_log': 'hexerei:stripped_willow_log',
	'hexerei:witch_hazel_log': 'hexerei:stripped_witch_hazel_log',
	'enchanted:alder_log': 'enchanted:stripped_alder_log',
	'enchanted:hawthorn_log': 'enchanted:stripped_hawthorn_log',
	'enchanted:rowan_log': 'enchanted:stripped_rowan_log',
	'roots:wildwood_log': 'roots:stripped_wildwood_log',
	'dreamwoods:grimholt_log': 'dreamwoods:stripped_grimholt_log',
	'dreamwoods:hemlock_log': 'dreamwoods:stripped_hemlock_log'
}

BlockEvents.rightClicked(event => {
	const { block, player, hand, level } = event
	const mainHand = String(hand) == 'MAIN_HAND'
	const tool = event.item
	const toolId = String(tool.id)
	// athame only strips hexalia's own logs by itself, so it goes through here too
	const isKnife = mainHand && RESIN_KNIVES.includes(toolId)
	if (!isKnife && toolId != 'hexalia:athame') return

	const strip = RESIN_STRIPS[String(block.id)]
	if (!strip) return

	block.set(strip, { axis: String(block.properties.get('axis') || 'y') })
	level['playSound(net.minecraft.world.entity.player.Player,net.minecraft.core.BlockPos,net.minecraft.sounds.SoundEvent,net.minecraft.sounds.SoundSource,float,float)'](null, block.pos, 'minecraft:item.axe.strip', 'blocks', 1, 1)
	block.popItem('hexalia:tree_resin')
	block.popItem('farmersdelight:tree_bark')
	if (!player.creative) tool.hurtAndBreak(1, player, mainHand ? 'mainhand' : 'offhand')
	player.swing(hand)
	event.cancel()
})
