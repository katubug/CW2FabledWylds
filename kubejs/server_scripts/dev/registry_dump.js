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

const $DumpBuiltIn = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')

// id + display name, for blocks
const rdDumpNamed = (rdSrv, rdKey) => {
	const rdOut = []
	rdSrv.registryAccess().registryOrThrow(rdKey).holders().toList().forEach(rdH => {
		let rdName = ''
		try { rdName = String(rdH.value().getName().getString()) } catch (rdErr) {}
		rdOut.push({ id: String(rdH.key().location()), name: rdName, tags: rdDumpTags(rdH) })
	})
	return rdOut
}

const rdDumpRecipes = rdSrv => {
	const rdOut = []
	rdSrv.getRecipeManager().getRecipes().forEach(rdH => {
		rdOut.push({ id: String(rdH.id()), type: String($DumpBuiltIn.RECIPE_TYPE.getKey(rdH.value().getType())) })
	})
	return rdOut
}

const rdDumpIds = rdColl => {
	const rdOut = []
	rdColl.forEach(rdX => rdOut.push({ id: String(rdX) }))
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
				structures: () => rdDumpSimple(rdServer, $RegistryDumpKeys.STRUCTURE),
				// extra stuff for /whats-new
				blocks: () => rdDumpNamed(rdServer, $RegistryDumpKeys.BLOCK),
				fluids: () => rdDumpSimple(rdServer, $RegistryDumpKeys.FLUID),
				enchantments: () => rdDumpSimple(rdServer, $RegistryDumpKeys.ENCHANTMENT),
				potions: () => rdDumpSimple(rdServer, $RegistryDumpKeys.POTION),
				villager_professions: () => rdDumpSimple(rdServer, $RegistryDumpKeys.VILLAGER_PROFESSION),
				poi_types: () => rdDumpSimple(rdServer, $RegistryDumpKeys.POINT_OF_INTEREST_TYPE),
				damage_types: () => rdDumpSimple(rdServer, $RegistryDumpKeys.DAMAGE_TYPE),
				dimension_types: () => rdDumpSimple(rdServer, $RegistryDumpKeys.DIMENSION_TYPE),
				structure_sets: () => rdDumpSimple(rdServer, $RegistryDumpKeys.STRUCTURE_SET),
				placed_features: () => rdDumpSimple(rdServer, $RegistryDumpKeys.PLACED_FEATURE),
				painting_variants: () => rdDumpSimple(rdServer, $RegistryDumpKeys.PAINTING_VARIANT),
				banner_patterns: () => rdDumpSimple(rdServer, $RegistryDumpKeys.BANNER_PATTERN),
				jukebox_songs: () => rdDumpSimple(rdServer, $RegistryDumpKeys.JUKEBOX_SONG),
				particle_types: () => rdDumpSimple(rdServer, $RegistryDumpKeys.PARTICLE_TYPE),
				sound_events: () => rdDumpSimple(rdServer, $RegistryDumpKeys.SOUND_EVENT),
				creative_tabs: () => rdDumpSimple(rdServer, $RegistryDumpKeys.CREATIVE_MODE_TAB),
				menus: () => rdDumpSimple(rdServer, $RegistryDumpKeys.MENU),
				recipe_serializers: () => rdDumpSimple(rdServer, $RegistryDumpKeys.RECIPE_SERIALIZER),
				data_components: () => rdDumpSimple(rdServer, $RegistryDumpKeys.DATA_COMPONENT_TYPE),
				block_entity_types: () => rdDumpSimple(rdServer, $RegistryDumpKeys.BLOCK_ENTITY_TYPE),
				recipes: () => rdDumpRecipes(rdServer),
				advancements: () => rdDumpIds(rdServer.getAdvancements().getAllAdvancements().stream().map(rdA => rdA.id()).toList()),
				loot_tables: () => rdDumpIds(rdServer.reloadableRegistries().getKeys($RegistryDumpKeys.LOOT_TABLE)),
				commands: () => rdDumpIds(rdServer.getCommands().getDispatcher().getRoot().getChildren().stream().map(rdN => rdN.getName()).toList()),
				dimensions: () => rdDumpIds(rdServer.levelKeys().stream().map(rdK => rdK.location()).toList())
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
