// generated spawners keep their egg. placed ones, or ones you've put an egg in, are yours to swap

const $SpawnerRightClick = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock')
const $SpawnerBreak = Java.loadClass('net.neoforged.neoforge.event.level.BlockEvent$BreakEvent')
const $SpawnerPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $SpawnerBlockItem = Java.loadClass('net.minecraft.world.item.BlockItem')
const $SpawnerEggItem = Java.loadClass('net.minecraft.world.item.SpawnEggItem')
const $SpawnerAABB = Java.loadClass('net.minecraft.world.phys.AABB')
const SPAWNER_MARK = 'CwPlayerSpawner'

// null if it's not a spawner
function spawnerEntity(level, pos) {
	let block = level.getBlock(pos)
	return String(block.id) == 'minecraft:spawner' ? block.entity : null
}

function markSpawner(be) {
	be.persistentData.putBoolean(SPAWNER_MARK, true)
	be.setChanged()
}

BlockEvents.placed('minecraft:spawner', event => {
	if (event.block.entity) markSpawner(event.block.entity)
})

// high so it beats the mod's own handler
NativeEvents.onEvent($SpawnerPriority.HIGH, $SpawnerRightClick, event => {
	let level = event.getLevel()
	if (level.isClientSide() || String(event.getHand()) != 'MAIN_HAND') return
	let be = spawnerEntity(level, event.getPos())
	if (!be || be.persistentData.getBoolean(SPAWNER_MARK)) return
	let stack = event.getItemStack()
	let item = stack.getItem()
	// the mod leaves these alone too
	if (item instanceof $SpawnerBlockItem || item instanceof $SpawnerEggItem || String(stack.getId()) == 'spawnermod:spawner_key') return
	event.setCanceled(true)
})

// last, so a claim can still say no first
NativeEvents.onEvent($SpawnerPriority.LOWEST, $SpawnerRightClick, event => {
	let level = event.getLevel()
	if (level.isClientSide() || !(event.getItemStack().getItem() instanceof $SpawnerEggItem)) return
	let be = spawnerEntity(level, event.getPos())
	if (be) markSpawner(be)
})

// silk touch: the egg is already out by now, bin it
NativeEvents.onEvent($SpawnerPriority.LOWEST, $SpawnerBreak, event => {
	let level = event.getPlayer().level
	if (level.isClientSide()) return
	let be = spawnerEntity(level, event.getPos())
	if (!be || be.persistentData.getBoolean(SPAWNER_MARK)) return
	level.getEntitiesWithin(new $SpawnerAABB(event.getPos()).inflate(1)).forEach(e => {
		// age 0 = just dropped
		if (String(e.type) == 'minecraft:item' && e.age == 0 && String(e.item.id).includes('spawn_egg')) e.discard()
	})
})
