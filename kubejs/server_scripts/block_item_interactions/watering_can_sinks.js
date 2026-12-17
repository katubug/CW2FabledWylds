// watering can fills up at sinks (and an H&H basin with water in it), same as a water source

const $HHComponents = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModDataComponents')
const $Integer = Java.loadClass('java.lang.Integer')
const $Fluids = Java.loadClass('net.minecraft.world.level.material.Fluids')

const CAN_SINKS = [
	'bakery:kitchen_sink',
	'cluttered:black_cat_sink', 'cluttered:sweetheart_sink',
	'cluttered:kitchen_set_brown_counter_sink', 'cluttered:kitchen_set_light_green_counter_sink',
	'cluttered:kitchen_set_pink_counter_sink', 'cluttered:kitchen_set_purple_counter_sink',
	'cluttered:kitchen_set_white_counter_sink', 'cluttered:kitchen_set_yellow_counter_sink'
]

// basin can hold other stuff, so only if it's got water
function basinHasWater(block) {
	const be = block.entity
	if (!be || !be.tank) return false
	const fluid = be.tank.getFluid()
	return fluid.getAmount() > 0 && fluid.getFluid() == $Fluids.WATER
}

BlockEvents.rightClicked(event => {
	const { block, player, hand, level } = event
	if (String(hand) != 'MAIN_HAND') return
	const can = player.mainHandItem
	if (String(can.id) != 'hearthandharvest:watering_can') return
	const id = String(block.id)
	if (!CAN_SINKS.includes(id) && !(id == 'hearthandharvest:basin' && basinHasWater(block))) return

	// rhino can't pick between the overloads on its own, so name the exact one
	const water = $HHComponents.WATER_LEVEL
	if (can['getOrDefault(java.util.function.Supplier,java.lang.Object)'](water, 0) >= 16) return
	// needs an int
	can['set(net.minecraft.core.component.DataComponentType,java.lang.Object)'](water.get(), $Integer.valueOf(16))
	level['playSound(net.minecraft.world.entity.player.Player,net.minecraft.core.BlockPos,net.minecraft.sounds.SoundEvent,net.minecraft.sounds.SoundSource,float,float)'](null, block.pos, 'minecraft:item.bucket.fill', 'blocks', 1, 1)
	player.swing()
	event.cancel()
})
