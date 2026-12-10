// dev only - /registrydump writes registry json to local/kubejs/registry_dump_*.json
// delete before export
// everything is rd-prefixed, server scripts share scope and generic names clash

const $RegistryDumpKeys = Java.loadClass('net.minecraft.core.registries.Registries')
const $DumpComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
const $DumpAnimal = Java.loadClass('net.minecraft.world.entity.animal.Animal')
const $DumpTamable = Java.loadClass('net.minecraft.world.entity.TamableAnimal')
const $DumpHorse = Java.loadClass('net.minecraft.world.entity.animal.horse.AbstractHorse')

console.info('[registrydump] loaded')

const rdDumpTags = rdHolder => {
	const rdTags = []
	rdHolder.tags().toList().forEach(rdT => rdTags.push(String(rdT.location())))
	return rdTags
}

// plain id + tags dump
const rdDumpSimple = (rdSrv, rdKey) => {
	const rdOut = []
	rdSrv.registryAccess().registryOrThrow(rdKey).holders().toList().forEach(rdH => {
		rdOut.push({ id: String(rdH.key().location()), tags: rdDumpTags(rdH) })
	})
	return rdOut
}

// no const inside try blocks, rhino throws "redeclaration of var"
const rdCheckEnt = (rdRow, rdEnt) => {
	rdRow.living = null
	if (!rdEnt) return
	rdRow.living = rdEnt.isLiving()
	rdRow.animal = rdEnt instanceof $DumpAnimal
	rdRow.tamable = rdEnt instanceof $DumpTamable || rdEnt instanceof $DumpHorse
	rdEnt.discard()
}

const rdWrite = (rdName, rdRows) => {
	JsonIO.write(`local/kubejs/registry_dump_${rdName}.json`, { count: rdRows.length, entries: rdRows })
	return rdRows.length
}

const rdModMap = () => {
	const rdMods = {}
	Platform.getMods().keySet().forEach(rdId => { rdMods[String(rdId)] = String(Platform.getMods().get(rdId).getName()) })
	return rdMods
}

const rdDumpEntities = rdSrv => {
	const rdLevel = rdSrv.overworld()
	const rdOut = []
	rdSrv.registryAccess().registryOrThrow($RegistryDumpKeys.ENTITY_TYPE).holders().toList().forEach(rdH => {
		const rdType = rdH.value()
		const rdRow = {
			id: String(rdH.key().location()),
			name: String(rdType.getDescription().getString()),
			category: String(rdType.getCategory()),
			tags: rdDumpTags(rdH)
		}
		// throwaway instance to see what it actually is
		try {
			rdCheckEnt(rdRow, rdType.create(rdLevel))
		} catch (rdErr) {
			rdRow.living = null
			rdRow.error = String(rdErr)
		}
		rdOut.push(rdRow)
	})
	return rdOut
}

const rdDumpItems = rdSrv => {
	const rdOut = []
	rdSrv.registryAccess().registryOrThrow($RegistryDumpKeys.ITEM).holders().toList().forEach(rdH => {
		const rdItem = rdH.value()
		let rdFood = false
		try { rdFood = rdItem.components().has($DumpComponents.FOOD) } catch (rdErr) {}
		rdOut.push({
			id: String(rdH.key().location()),
			name: String(rdItem.getDescription().getString()),
			food: rdFood,
			tags: rdDumpTags(rdH)
		})
	})
	return rdOut
}

ServerEvents.commandRegistry(rdEvent => {
	rdEvent.register(rdEvent.commands.literal('registrydump')
		.requires(rdS => rdS.hasPermission(2))
		.executes(rdCtx => {
			const rdServer = rdCtx.source.server
			const rdSay = rdMsg => rdCtx.source.sendSystemMessage(Text.of(rdMsg))
			const rdJobs = {
				entity_types: () => rdDumpEntities(rdServer),
				items: () => rdDumpItems(rdServer),
				attributes: () => rdDumpSimple(rdServer, $RegistryDumpKeys.ATTRIBUTE),
				mob_effects: () => rdDumpSimple(rdServer, $RegistryDumpKeys.MOB_EFFECT),
				custom_stats: () => rdDumpSimple(rdServer, $RegistryDumpKeys.CUSTOM_STAT),
				recipe_types: () => rdDumpSimple(rdServer, $RegistryDumpKeys.RECIPE_TYPE),
				biomes: () => rdDumpSimple(rdServer, $RegistryDumpKeys.BIOME),
				structures: () => rdDumpSimple(rdServer, $RegistryDumpKeys.STRUCTURE)
			}
			Object.keys(rdJobs).forEach(rdName => {
				try {
					rdSay(`registrydump: ${rdName} = ${rdWrite(rdName, rdJobs[rdName]())}`)
				} catch (rdErr) {
					console.error(`[registrydump] ${rdName} failed: ${rdErr}`)
					rdSay(`registrydump: ${rdName} FAILED, see log`)
				}
			})
			// mod id -> display name for the [[links]]
			try {
				JsonIO.write('local/kubejs/registry_dump_mods.json', rdModMap())
			} catch (rdErr) {
				console.error(`[registrydump] mods failed: ${rdErr}`)
			}
			rdSay('registrydump: done')
			return 1
		}))
})
