// places a repository + crafting console, hands over a glyphstone separately
// don't save a glyphstone in the structure, everyone would share the same storage

const $ArchiveAABB = Java.loadClass('net.minecraft.world.phys.AABB')

function archiveSpotClear(level, spot) {
	if (spot.y < level.minBuildHeight || spot.y + 1 >= level.maxBuildHeight) return false
	if (!spot.blockState.canBeReplaced() || !spot.up.blockState.canBeReplaced()) return false
	// don't bury anybody
	const box = new $ArchiveAABB(spot.x, spot.y, spot.z, spot.x + 1, spot.y + 2, spot.z + 1)
	let clear = true
	level.getEntitiesWithin(box).forEach(e => { if (e.isLiving()) clear = false })
	return clear
}

BlockEvents.rightClicked(event => {
	const { block, player, hand, level, facing, server } = event
	if (String(hand) != 'MAIN_HAND') return
	const held = player.mainHandItem
	if (String(held.id) != 'kubejs:instant_archive') return

	const spot = block.blockState.canBeReplaced() ? block : block.offset(facing)
	if (!archiveSpotClear(level, spot)) {
		player.displayClientMessage(Text.of('Not enough room! The Instant Archive needs a clear space 2 blocks tall.'), true)
		event.cancel()
		return
	}

	// front towards the player. setblock, not a template: RS blocks turn a step on every template place
	const dir = String(player.horizontalFacing.opposite)
	const dim = level.dimension
	server.runCommandSilent(`execute in ${dim} run setblock ${spot.x} ${spot.y} ${spot.z} refinedstorage:disk_drive[direction=${dir}]`)
	server.runCommandSilent(`execute in ${dim} run setblock ${spot.x} ${spot.y + 1} ${spot.z} refinedstorage:crafting_grid[direction=${dir}]`)

	// didn't place, keep the item. fresh lookup, spot still has the old state cached
	if (String(level.getBlock(spot.x, spot.y, spot.z).id) != 'refinedstorage:disk_drive') {
		event.cancel()
		return
	}

	held.shrink(1)
	player.give(Item.of('refinedstorage:1k_storage_disk'))
	player.displayClientMessage(Text.of('Pop the Primal Glyphstone into the Repository to start storing!'), true)
	server.runCommandSilent(`execute in ${level.dimension} run playsound minecraft:block.enchantment_table.use block @a ${spot.x} ${spot.y} ${spot.z}`)
	player.swing()
	event.cancel()
})
