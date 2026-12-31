// hold right click to use waymakers, no otherwhere circle needed
const WAYMAKER_HOLD = 20
const WAYMAKER_COOLDOWN = 200

// classes load on use, too early at startup
function goToWaymaker(stack, server, player) {
	const $Components = Java.loadClass('net.favouriteless.enchanted.common.items.component.EDataComponents')
	const pos = stack.get($Components.BLOCK_POS.get())
	const dim = stack.get($Components.LEVEL_KEY.get())
	if (!pos || !dim) return false

	const spot = `${pos.getX() + 0.5} ${pos.getY()} ${pos.getZ() + 0.5}`
	server.runCommandSilent(`execute in ${dim.location()} run tp ${player.getStringUUID()} ${spot}`)
	return true
}

function callPet(stack, server, player, level) {
	const $Components = Java.loadClass('net.favouriteless.enchanted.common.items.component.EDataComponents')
	const $Pets = Java.loadClass('com.evandev.redomesticate.util.TameableUtils')
	const ref = stack.get($Components.ENTITY_REF.get())
	if (!ref) return false

	const pet = ref.tryGetEntity(level)
	if (!pet) {
		player.sendSystemMessage(`${ref.name()} is too far away to hear you. Try a Wayward Lantern!`, true)
		return false
	}
	// own pets only, no players or wild mobs
	if (!$Pets.isTamed(pet) || String($Pets.getOwnerUUIDOf(pet)) != String(player.getStringUUID())) {
		player.sendSystemMessage('This only works on your own pets!', true)
		return false
	}

	pet.stopRiding()
	server.runCommandSilent(`execute at ${player.getStringUUID()} run tp ${pet.getStringUUID()} ~ ~ ~`)
	return true
}

function setupWaymaker(item, action) {
	item.useAnimation('bow')
	item.useDuration((stack, entity) => WAYMAKER_HOLD)
	item.use((level, player, hand) => true)
	item.finishUsing((stack, level, player) => {
		const server = level.getServer()
		if (!server || !player.isPlayer()) return stack // client side
		if (action(stack, server, player, level)) {
			player.getCooldowns().addCooldown(stack.getItem(), WAYMAKER_COOLDOWN)
			server.runCommandSilent(`execute at ${player.getStringUUID()} run playsound minecraft:entity.enderman.teleport player @a ~ ~ ~ 1 1`)
		}
		return stack
	})
}

ItemEvents.modification(event => {
	event.modify('enchanted:bound_waystone', item => setupWaymaker(item, goToWaymaker))
	event.modify('enchanted:blooded_waystone', item => setupWaymaker(item, callPet))
})
