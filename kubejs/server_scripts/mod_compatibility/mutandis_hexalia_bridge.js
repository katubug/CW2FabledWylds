// takes about 30s
const MUTAVIS_SWAPS = {
	'minecraft:granite': 'minecraft:andesite',
	'minecraft:andesite': 'minecraft:diorite',
	'minecraft:diorite': 'minecraft:granite',
	'minecraft:netherrack': 'minecraft:blackstone',
	'minecraft:ice': 'minecraft:blue_ice',
	'minecraft:snow_block': 'minecraft:packed_ice',
	'minecraft:clay': 'minecraft:mud',
	'minecraft:sand': 'minecraft:red_sand',
	'minecraft:dirt': 'minecraft:rooted_dirt',
	'minecraft:rooted_dirt': 'minecraft:podzol',
	'minecraft:dripstone_block': 'minecraft:tuff',
	// limestone loop
	'meadow:limestone': 'create:limestone',
	'create:limestone': 'dawnoftimebuilder:puuc_limestone',
	'dawnoftimebuilder:puuc_limestone': 'quark:limestone',
	'quark:limestone': 'meadow:limestone',
	'minecraft:cherry_sapling': 'hexalia:cottonwood_sapling',
	'minecraft:mangrove_propagule': 'hexalia:willow_sapling',
	'minecraft:warped_fungus': 'hexalia:dreamshroom',
	'minecraft:fern': 'hexalia:ghost_fern',
	'minecraft:lily_pad': 'hexalia:lotus_flower',
	'minecraft:cactus': 'hexalia:saltsprout',
	'minecraft:kelp': 'hexalia:siren_kelp',
	'minecraft:blue_orchid': 'hexalia:spirit_bloom',
	'minecraft:azure_bluet': 'hexalia:witchweed',
	'minecraft:red_tulip': 'hexalia:celestial_bloom',
	'minecraft:orange_tulip': 'hexalia:celestial_bloom',
	'minecraft:white_tulip': 'hexalia:celestial_bloom',
	'minecraft:pink_tulip': 'hexalia:celestial_bloom',
	// enchanted's plants. mutagen jsons in kubejs/data need to match
	'minecraft:oak_sapling': 'enchanted:rowan_sapling',
	'minecraft:birch_sapling': 'enchanted:hawthorn_sapling',
	'minecraft:acacia_sapling': 'enchanted:alder_sapling',
	'minecraft:vine': 'enchanted:spanish_moss',
	'minecraft:cave_vines': 'enchanted:glint_weed',
	'minecraft:cave_vines_plant': 'enchanted:glint_weed',
	'enchanted:snowbell': 'enchanted:ember_moss',
	'minecraft:brown_mushroom': 'enchanted:blood_poppy',
	'minecraft:red_mushroom': 'enchanted:blood_poppy'
}

const MUTANDIS_ITEMS = ['enchanted:mutandis', 'enchanted:mutandis_extremis']

const EXTREMIS_ONLY = ['minecraft:brown_mushroom', 'minecraft:red_mushroom']

const MUTATION_TICKS = 600
const MUTATION_PULSE = 5
const MUTATION_KEY = 'CwMutations'

// "x,y,z,finish time,result;..." per dimension
function readMutations(level) {
	return String(level.persistentData.getString(MUTATION_KEY)).split(';').filter(e => e.length > 0)
}

function writeMutations(level, entries) {
	level.persistentData.putString(MUTATION_KEY, entries.join(';'))
}

function mutationSound(level, sound, x, y, z) {
	level.server.runCommandSilent(`execute in ${level.dimension} run playsound minecraft:${sound} block @a ${x} ${y} ${z}`)
}

function mutationBurst(level, x, y, z) {
	level.spawnParticles('minecraft:witch', false, x + 0.5, y + 0.5, z + 0.5, 0.5, 0.5, 0.5, 25, 0)
}

// false if it can't change or already is
function startMutation(level, x, y, z, extremis) {
	const id = String(level.getBlock(x, y, z).id)
	const result = MUTAVIS_SWAPS[id]
	if (!result) return false
	if (!extremis && EXTREMIS_ONLY.includes(id)) return false

	const entries = readMutations(level)
	const spot = `${x},${y},${z},`
	if (entries.some(e => e.startsWith(spot))) return false

	entries.push(`${spot}${level.getTime() + MUTATION_TICKS},${result}`)
	writeMutations(level, entries)
	return true
}

// false = done or gone, forget it
function pulseMutation(level, entry) {
	const parts = entry.split(',')
	const x = parseInt(parts[0])
	const y = parseInt(parts[1])
	const z = parseInt(parts[2])
	const result = parts[4]

	const target = level.getBlock(x, y, z)
	if (!level.isLoaded(target.pos)) return true
	const id = String(target.id)
	if (MUTAVIS_SWAPS[id] != result) return false

	if (level.getTime() >= parseInt(parts[3])) {
		// vines need to stay on their wall
		if (id == 'minecraft:vine') target.set(result, target.properties)
		else target.set(result)
		mutationSound(level, 'block.amethyst_block.chime', x, y, z)
		mutationBurst(level, x, y, z)
		return false
	}

	// no growing up halfway through
	const props = target.properties
	if (String(props.get('stage')) == '1') {
		props.put('stage', '0')
		target.set(id, props)
	}
	if (id == 'minecraft:kelp' && String(props.get('age')) != '25') target.set(id, { age: '25' })

	level.spawnParticles('minecraft:witch', false, x + 0.5, y + 0.5, z + 0.5, 0.5, 0.5, 0.5, 3, 0)
	level.spawnParticles('minecraft:enchant', false, x + 0.5, y + 1, z + 0.5, 0.3, 0.3, 0.3, 3, 0.3)
	return true
}

LevelEvents.tick(event => {
	const level = event.level
	if (level.getTime() % MUTATION_PULSE != 0) return
	const entries = readMutations(level)
	if (entries.length == 0) return

	const keep = entries.filter(e => pulseMutation(level, e))
	if (keep.length != entries.length) writeMutations(level, keep)
})

function mutateAt(level, x, y, z, extremis) {
	if (!startMutation(level, x, y, z, extremis)) return false

	mutationSound(level, 'block.enchantment_table.use', x, y, z)
	mutationBurst(level, x, y, z)
	return true
}

// Single-target
BlockEvents.rightClicked(event => {
	const { block, item, player, level } = event
	if (!MUTANDIS_ITEMS.includes(item.id)) return
	if (!MUTAVIS_SWAPS[block.id]) return

	const extremis = item.id == 'enchanted:mutandis_extremis'
	if (mutateAt(level, block.x, block.y, block.z, extremis) && !player.creative) item.count--

	// or enchanted eats one too
	event.cancel()
})

// AOE: right-click a Morphora with Mutandis to mutate everything in a 7x7 flat ring
BlockEvents.rightClicked('hexalia:morphora', event => {
	const { block, hand, item, player, level } = event
	if (hand != 'MAIN_HAND') return
	if (!MUTANDIS_ITEMS.includes(item.id)) return

	const extremis = item.id == 'enchanted:mutandis_extremis'
	let converted = false

	// NOTE: coordinates are computed inline
	for (let dx = -3; dx <= 3; dx++) {
		for (let dz = -3; dz <= 3; dz++) {
			if (dx == 0 && dz == 0) continue
			if (mutateAt(level, block.x + dx, block.y, block.z + dz, extremis)) converted = true
		}
	}

	if (!converted) return
	if (!player.creative) item.count--
})
