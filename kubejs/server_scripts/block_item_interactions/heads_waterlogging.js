// heads wall heads come out waterlogged (heads + amendments clash), fix on place

const HeadsPlaceEvent = Java.loadClass('net.neoforged.neoforge.event.level.BlockEvent$EntityPlaceEvent')
const HeadsWaterlogged = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties').WATERLOGGED
const HeadsFluids = Java.loadClass('net.minecraft.world.level.material.Fluids')
const HeadsBlockRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK

NativeEvents.onEvent(HeadsPlaceEvent, event => {
	let level = event.getLevel()
	if (level.isClientSide()) return

	let state = event.getPlacedBlock()
	let id = String(HeadsBlockRegistry.getKey(state.getBlock()))
	if (!id.startsWith('heads:') || !id.endsWith('_wall_head')) return
	if (!state.hasProperty(HeadsWaterlogged)) return

	// a throw in here breaks the placement (phantom block), so catch everything
	try {
		// snapshot = whatever was there before, placed state already lies about it
		let fluid = event.getBlockSnapshot().getState().getFluidState()
		// fluid.is(tag) is ambiguous in rhino, so no tags
		let wet = fluid.isSourceOfType(HeadsFluids.WATER)
		if (state.getValue(HeadsWaterlogged) == wet) return

		// cycle not setValue, rhino can't pass a boolean to setValue
		level.setBlock(event.getPos(), state.cycle(HeadsWaterlogged), 3)
	} catch (e) {
		console.error('heads waterlogging fix failed: ' + e)
	}
})
