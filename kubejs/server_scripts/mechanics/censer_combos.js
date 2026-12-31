// extra hexalia censer combos. hexalia's own list is locked so we light these ourselves
(() => {
	const CENSER = 'hexalia:censer'
	const INDEX_KEY = 'CwLitCensers'
	const INTERVAL = 40

	const $CenserHandler = Java.loadClass('net.astralya.hexalia.gameplay.censer.CenserEffectHandler')
	const $FireStarter = Java.loadClass('net.astralya.hexalia.util.FireStarterHelper')
	const $MobEffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
	const $MobEffects = Java.loadClass('net.minecraft.world.effect.MobEffects')
	const $EffectCures = Java.loadClass('net.neoforged.neoforge.common.EffectCures')
	const $AABB = Java.loadClass('net.minecraft.world.phys.AABB')
	const $BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
	const $ArrayList = Java.loadClass('java.util.ArrayList')
	const $Player = Java.loadClass('net.minecraft.world.entity.player.Player')
	const $LivingEntity = Java.loadClass('net.minecraft.world.entity.LivingEntity')
	const $Animal = Java.loadClass('net.minecraft.world.entity.animal.Animal')
	const $FishingHook = Java.loadClass('net.minecraft.world.entity.projectile.FishingHook')
	const $CropBlock = Java.loadClass('net.minecraft.world.level.block.CropBlock')
	const $SaplingBlock = Java.loadClass('net.minecraft.world.level.block.SaplingBlock')

	const STAR_CHANCE = 1 / 45
	const MAX_STARS = 3 // per burn
	const GROWTH_ROLLS = 150 // about 1.5x growth
	const FLOWERS = ['dandelion', 'poppy', 'blue_orchid', 'allium', 'azure_bluet', 'red_tulip', 'orange_tulip',
		'white_tulip', 'pink_tulip', 'oxeye_daisy', 'cornflower', 'lily_of_the_valley']

	// ids alphabetical
	const COMBOS = {
		'hexalia:celestial_bloom+hexalia:spirit_bloom': { name: 'starlit_mending', pulse: starlitMending },
		'hexalia:celestial_bloom+hexalia:dreamshroom': { name: 'sweet_dreams', pulse: sweetDreams },
		'hexalia:celestial_bloom+hexalia:siren_kelp': { name: 'moonlit_tide', pulse: moonlitTide },
		'hexalia:celestial_bloom+hexalia:ghost_fern': { name: 'wishing_hour', pulse: wishingHour },
		'hexalia:celestial_bloom+hexalia:witchweed': { name: 'witchlight', pulse: witchlight },
		'hexalia:lotus_flower+hexalia:spirit_bloom': { name: 'clear_waters', pulse: clearWaters },
		'hexalia:dreamshroom+hexalia:lotus_flower': { name: 'garden_reverie', pulse: gardenReverie },
		'hexalia:lotus_flower+hexalia:siren_kelp': { name: 'lilypad_heart', pulse: lilypadHeart },
		'hexalia:ghost_fern+hexalia:lotus_flower': { name: 'featherfoot', pulse: featherfoot },
		'hexalia:lotus_flower+hexalia:witchweed': { name: 'weeds_be_gone', pulse: weedsBeGone },
		'hexalia:celestial_bloom+hexalia:lotus_flower': { name: 'midnight_lotus', pulse: midnightLotus }
	}

	function comboOf(herbs) {
		if (!herbs) return null
		return COMBOS[[String(herbs.first().id), String(herbs.second().id)].sort().join('+')] || null
	}

	// lit censers, "x,y,z;x,y,z" per dimension
	function readIndex(level) {
		return String(level.persistentData.getString(INDEX_KEY)).split(';').filter(e => e.length > 0)
	}

	function writeIndex(level, entries) {
		level.persistentData.putString(INDEX_KEY, entries.join(';'))
	}

	function toPos(entry) {
		let p = entry.split(',')
		return new $BlockPos(parseInt(p[0]), parseInt(p[1]), parseInt(p[2]))
	}

	// null if it's out or gone
	function litCombo(level, pos) {
		let block = level.getBlock(pos)
		if (block.id != CENSER || !block.entity) return null
		return comboOf(block.entity.getActiveCombination())
	}

	function nearCombo(level, x, y, z, name) {
		let r = $CenserHandler.radius()
		return readIndex(level).some(entry => {
			let pos = toPos(entry)
			if (Math.abs(x - pos.x) > r || Math.abs(y - pos.y) > r || Math.abs(z - pos.z) > r) return false
			if (!level.isLoaded(pos)) return false
			let combo = litCombo(level, pos)
			return combo != null && combo.name == name
		})
	}

	BlockEvents.rightClicked(CENSER, event => {
		const { level, player, block, item, hand } = event
		if (player.isSecondaryUseActive()) return
		if (String(block.properties.get('lit')) == 'true') return
		if (!$FireStarter.isFireStarter(item)) return

		let be = block.entity
		if (!be || !be.hasTwoHerbs()) return
		let herbs = be.getStoredCombination()
		let combo = comboOf(herbs)
		if (!combo) return // hexalia's problem

		let pos = block.pos.immutable()
		be.clearItems()
		block.set(CENSER, { facing: String(block.properties.get('facing')), lit: 'true' })
		be.setActiveCombination(herbs)
		be.setBurnTime($CenserHandler.duration())
		be.persistentData.putInt('CwStars', 0)
		$FireStarter.consumeFireStarter(level, player, hand, item)
		sound(level, pos.x, pos.y, pos.z, 'item.flintandsteel.use', 1, 1)

		let key = `${pos.x},${pos.y},${pos.z}`
		let entries = readIndex(level)
		if (entries.indexOf(key) == -1) {
			entries.push(key)
			writeIndex(level, entries)
		}

		inRange(level, pos, $Player).forEach(p => {
			p.displayClientMessage(Text.translatable('message.hexalia.censer.' + combo.name), true)
		})
		combo.pulse(level, pos)
		event.cancel()
	})

	LevelEvents.tick(event => {
		const level = event.level
		if (level.getTime() % INTERVAL != 0) return
		let entries = readIndex(level)
		if (entries.length == 0) return

		let keep = entries.filter(entry => pulseCenser(level, toPos(entry)))
		if (keep.length != entries.length) writeIndex(level, keep)
	})

	// false = burned out, forget it
	function pulseCenser(level, pos) {
		if (!level.isPositionEntityTicking(pos)) return true
		let combo = litCombo(level, pos)
		if (!combo) return false
		combo.pulse(level, pos)
		return true
	}

	// --- helpers ---

	// level.runCommandSilent runs once per entity, don't use it
	function run(level, command) {
		level.server.runCommandSilent(`execute in ${level.dimension} ${command}`)
	}

	// level.playSound hates null
	function sound(level, x, y, z, id, volume, pitch) {
		run(level, `run playsound minecraft:${id} block @a ${x} ${y} ${z} ${volume} ${pitch}`)
	}

	function inRange(level, pos, type) {
		return level.getEntitiesOfClass(type, new $AABB(pos).inflate($CenserHandler.radius()))
	}

	function buff(entity, effect, amp) {
		entity.addEffect(new $MobEffectInstance(effect, 120, amp, true, false, true))
	}

	function sparkle(level, particle, x, y, z, count, spread) {
		level.spawnParticles(particle, false, x, y, z, spread, spread / 2, spread, count, 0.01)
	}

	function censerSparkle(level, pos, particle, count) {
		sparkle(level, particle, pos.x + 0.5, pos.y + 1, pos.z + 0.5, count, 0.5)
	}

	function offset(r) {
		return Math.floor(Math.random() * (r * 2 + 1)) - r
	}

	function randomPos(pos, height) {
		let r = $CenserHandler.radius()
		return pos.offset(offset(r), offset(height), offset(r))
	}

	// --- celestial bloom ---

	function starlitMending(level, pos) {
		if (!level.isNight()) return
		inRange(level, pos, $Player).forEach(p => p.heal(1))
		inRange(level, pos, $Animal).forEach(a => a.heal(1))
		censerSparkle(level, pos, 'minecraft:end_rod', 4)
	}

	// the actual dream part is at the bottom
	function sweetDreams(level, pos) {
		censerSparkle(level, pos, 'minecraft:enchant', 10)
	}

	function moonlitTide(level, pos) {
		let phase = level.getMoonPhase() // 0 = full
		let amp = phase == 0 ? 2 : (phase == 1 || phase == 7) ? 1 : 0
		inRange(level, pos, $Player).forEach(p => buff(p, $MobEffects.LUCK, amp))
		inRange(level, pos, $FishingHook).forEach(hook => {
			let wait = hook.getTimeUntilLured()
			if (wait > 1) hook.setTimeUntilLured(Math.max(1, wait - 20 * (amp + 1)))
		})
		censerSparkle(level, pos, 'minecraft:splash', 8)
	}

	function wishingHour(level, pos) {
		if (!level.isNight()) return
		censerSparkle(level, pos, 'minecraft:end_rod', 2)
		if (Math.random() > STAR_CHANCE) return
		let data = level.getBlock(pos).entity.persistentData
		if (data.getInt('CwStars') >= MAX_STARS) return
		for (let i = 0; i < 6; i++) {
			if (dropStar(level, pos, pos.x + offset(8), pos.z + offset(8))) {
				data.putInt('CwStars', data.getInt('CwStars') + 1)
				return
			}
		}
	}

	function dropStar(level, pos, x, z) {
		let y = level.getHeight('motion_blocking', x, z)
		if (Math.abs(y - pos.y) > 10) return false
		for (let i = 0; i < 12; i++) sparkle(level, 'minecraft:end_rod', x + 0.5, y + i, z + 0.5, 2, 0.05)
		sparkle(level, 'minecraft:firework', x + 0.5, y + 0.3, z + 0.5, 15, 0.2)
		sound(level, x, y, z, 'block.amethyst_block.chime', 2, 1.2)
		// as @p or tombstone's cat gift crashes it
		run(level, `positioned ${x} ${y} ${z} as @p run loot spawn ${x + 0.5} ${y + 0.5} ${z + 0.5} loot minecraft:gameplay/cat_morning_gift`)
		return true
	}

	function witchlight(level, pos) {
		inRange(level, pos, $LivingEntity).forEach(e => {
			if (e.isMonster()) buff(e, $MobEffects.GLOWING, 0)
		})
		censerSparkle(level, pos, 'minecraft:witch', 8)
	}

	// --- lotus flower ---

	function clearWaters(level, pos) {
		inRange(level, pos, $LivingEntity).forEach(e => {
			if (!e.isMonster()) cleanse(e)
		})
		censerSparkle(level, pos, 'minecraft:splash', 12)
	}

	// only stuff milk would cure
	function cleanse(entity) {
		new $ArrayList(entity.getActiveEffects()).forEach(inst => {
			if (String(inst.getEffect().value().getCategory()) != 'HARMFUL') return
			if (inst.getCures().contains($EffectCures.MILK)) entity.removeEffect(inst.getEffect())
		})
	}

	function gardenReverie(level, pos) {
		for (let i = 0; i < GROWTH_ROLLS; i++) growAt(level, randomPos(pos, 4))
		censerSparkle(level, pos, 'minecraft:happy_villager', 8)
	}

	function growAt(level, pos) {
		let state = level.getBlockState(pos)
		if (!state.isRandomlyTicking()) return
		if (!(state.block instanceof $CropBlock) && !(state.block instanceof $SaplingBlock) && !level.getBlock(pos).hasTag('minecraft:crops')) return
		state.randomTick(level, pos, level.random)
		sparkle(level, 'minecraft:happy_villager', pos.x + 0.5, pos.y + 0.5, pos.z + 0.5, 2, 0.3)
	}

	function lilypadHeart(level, pos) {
		inRange(level, pos, $Player).forEach(p => {
			buff(p, $MobEffects.WATER_BREATHING, 0)
			buff(p, $MobEffects.DOLPHINS_GRACE, 0)
		})
		censerSparkle(level, pos, 'minecraft:splash', 12)
	}

	function featherfoot(level, pos) {
		inRange(level, pos, $Player).forEach(p => {
			buff(p, $MobEffects.MOVEMENT_SPEED, 0)
			buff(p, $MobEffects.JUMP, 0)
		})
		censerSparkle(level, pos, 'minecraft:cloud', 5)
	}

	function weedsBeGone(level, pos) {
		for (let i = 0; i < 200; i++) unweed(level, randomPos(pos, 2))
		censerSparkle(level, pos, 'minecraft:composter', 10)
	}

	function unweed(level, pos) {
		let block = level.getBlock(pos)
		if (block.id != 'minecraft:mycelium') return
		block.set('minecraft:grass_block', { snowy: String(block.properties.get('snowy')) })
		sparkle(level, 'minecraft:composter', pos.x + 0.5, pos.y + 1.1, pos.z + 0.5, 4, 0.3)
	}

	// --- both ---

	function midnightLotus(level, pos) {
		if (!level.isNight()) return
		sparkle(level, 'minecraft:firefly', pos.x + 0.5, pos.y + 1.5, pos.z + 0.5, 6, 3)
		if (Math.random() > 0.35) return
		for (let i = 0; i < 20; i++) {
			if (sprout(level, randomPos(pos, 2))) return
		}
	}

	function sprout(level, pos) {
		let block = level.getBlock(pos)
		if (!block.blockState.isAir() || block.down.id != 'minecraft:grass_block') return false
		// don't carpet the place
		if ([block.north, block.south, block.east, block.west].some(b => b.hasTag('minecraft:flowers'))) return false
		block.set('minecraft:' + FLOWERS[Math.floor(Math.random() * FLOWERS.length)])
		sparkle(level, 'minecraft:end_rod', pos.x + 0.5, pos.y + 0.5, pos.z + 0.5, 4, 0.2)
		return true
	}

	// max comfort = no nightmares
	if (typeof MidnightThoughtsEvents !== 'undefined') {
		MidnightThoughtsEvents.comfortCalculated(event => {
			const p = event.player
			if (nearCombo(p.level, p.x, p.y, p.z, 'sweet_dreams')) event.setLevel(5)
		})
	}
})()
