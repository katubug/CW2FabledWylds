
// sneak so roots knives still do their bark thing on a normal click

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

// same strips the athame does
const RESIN_STRIPS = {
	'minecraft:dark_oak_log': 'minecraft:stripped_dark_oak_log',
	'hexalia:cottonwood_log': 'hexalia:stripped_cottonwood_log',
	'hexalia:cottonwood_wood': 'hexalia:stripped_cottonwood_wood',
	'hexalia:willow_log': 'hexalia:stripped_willow_log',
	'hexalia:willow_wood': 'hexalia:stripped_willow_wood'
}

BlockEvents.rightClicked(event => {
	const { block, player, hand, level } = event
	if (String(hand) != 'MAIN_HAND' || !player.crouching) return
	const knife = player.mainHandItem
	if (!RESIN_KNIVES.includes(String(knife.id))) return
	if (!block.hasTag('hexalia:resin_logs')) return

	const strip = RESIN_STRIPS[String(block.id)]
	if (strip) block.set(strip, { axis: String(block.properties.get('axis') || 'y') })
	level['playSound(net.minecraft.world.entity.player.Player,net.minecraft.core.BlockPos,net.minecraft.sounds.SoundEvent,net.minecraft.sounds.SoundSource,float,float)'](null, block.pos, 'minecraft:item.axe.strip', 'blocks', 1, 1)
	block.popItem('hexalia:tree_resin')
	if (!player.creative) knife.hurtAndBreak(1, player, 'mainhand')
	player.swing()
	event.cancel()
})
