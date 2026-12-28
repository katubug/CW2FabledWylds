// via romana 3.0 builds these two tags from its config but they come out empty here,
// so build them ourselves from the same config. raked gravel is still in block_tagging.js

const VrBlockRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').BLOCK

const vrReadConfig = () => {
	let raw = JsonIO.readString('config/via_romana.json')
	if (!raw) return null
	return JSON.parse(String(raw))
}

const vrList = (cfg, key) => (cfg && cfg[key] ? cfg[key] : []).map(s => String(s).toLowerCase()).filter(s => s.length > 0)

// helper so nothing gets declared inside the loop (rhino)
const vrMatches = (id, strings, blacklist) => !blacklist.some(b => id.includes(b)) && strings.some(s => id.includes(s))

ServerEvents.tags('block', event => {
	let cfg = vrReadConfig()
	if (!cfg) {
		console.warn('[via romana tags] no config/via_romana.json, skipped')
		return
	}
	let blacklist = vrList(cfg, 'block_string_blacklist')
	let strings = vrList(cfg, 'path_block_strings')

	// needs String() or includes() runs on a ResourceLocation
	let allIds = []
	VrBlockRegistry.keySet().forEach(key => allIds.push(String(key)))
	let known = {}
	allIds.forEach(id => { known[id] = true })  // plain object, not sure rhino has Set

	let path = []
	vrList(cfg, 'path_block_ids').forEach(id => { if (!blacklist.some(b => id.includes(b)) && known[id]) path.push(id) })
	vrList(cfg, 'path_block_tags').forEach(t => path.push('#' + t.replace(/^#/, '')))
	allIds.forEach(id => { if (vrMatches(id, strings, blacklist)) path.push(id) })
	if (path.length) event.add('via_romana:path_block', path)

	let warp = []
	vrList(cfg, 'warp_block_ids').forEach(id => { if (known[id]) warp.push(id) })
	vrList(cfg, 'warp_block_tags').forEach(t => warp.push('#' + t.replace(/^#/, '')))
	if (warp.length) event.add('via_romana:warp_block', warp)

	console.info(`[via romana tags] path_block +${path.length}, warp_block +${warp.length}`)
})
