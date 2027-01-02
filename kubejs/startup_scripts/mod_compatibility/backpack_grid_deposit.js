// backpack + grid: normal click opens the grid, sneak click dumps the backpack in
// the bridge mod dumps on any click

const $GridRightClick = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock')
const $GridPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const $GridResult = Java.loadClass('net.minecraft.world.InteractionResult')
const $RSGrid = Java.loadClass('com.refinedmods.refinedstorage.common.api.grid.Grid')
const $GridClaims = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksAPI')
const $GridProtection = Java.loadClass('dev.ftb.mods.ftbchunks.api.Protection')

NativeEvents.onEvent($GridPriority.HIGH, $GridRightClick, event => {
	let player = event.getEntity()
	if (!/^sophisticatedbackpacks:.*backpack$/.test(String(player.getMainHandItem().getId()))) return

	let level = event.getLevel()
	let pos = event.getPos()
	let grid = level.getBlockEntity(pos)
	if (!(grid instanceof $RSGrid)) return

	if (player.isShiftKeyDown()) {
		// bridge mod does the dumping, server side only
		if (!level.isClientSide() && grid.isGridActive()) return
		// don't place the backpack
		event.setCancellationResult($GridResult.SUCCESS)
		event.setCanceled(true)
		return
	}

	if (level.isClientSide()) return
	// someone else's claim, let ftb chunks say no
	if ($GridClaims.api().getManager().shouldPreventInteraction(player, event.getHand(), pos, $GridProtection.INTERACT_BLOCK, null)) return

	event.setCancellationResult(level.getBlockState(pos).useWithoutItem(level, player, event.getHitVec()))
	event.setCanceled(true)
})
