// villagers only claim beds registered as home POIs
// tuttas handles its own and other beds aren't considered BedBlocks

const $ExtendPoiTypesEvent = Java.loadClass('net.neoforged.neoforge.common.world.poi.ExtendPoiTypesEvent')
const $PoiTypes = Java.loadClass('net.minecraft.world.entity.ai.village.poi.PoiTypes')
const $BedBlock = Java.loadClass('net.minecraft.world.level.block.BedBlock')
const $BedRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $BedHashSet = Java.loadClass('java.util.HashSet')

const VILLAGER_BED_MODS = [
	'arts_and_crafts',
	'dawnoftimebuilder',
	'delicate_dyes',
	'handcrafted',
	'meadow'
]

NativeEvents.onEvent($ExtendPoiTypesEvent, event => {
	let heads = new $BedHashSet()
	// ids first, so only these mods' blocks reach js (ram + 1.5s)
	$BedRegistries.BLOCK.keySet().forEach(key => {
		if (!VILLAGER_BED_MODS.includes(String(key.getNamespace()))) return
		let block = $BedRegistries.BLOCK.get(key)
		if (!(block instanceof $BedBlock)) return
		block.getStateDefinition().getPossibleStates().forEach(state => {
			// head half only, same as vanilla
			if (String(state.getValue($BedBlock.PART)) == 'head') heads.add(state)
		})
	})
	event.addStatesToPoi($PoiTypes.HOME, heads)
	console.info('[villager beds] added ' + heads.size() + ' bed states')
})
