// hierophant boost done here, the mod's own one is set to 1.0 in config
// mod rewrites the orb value so merged orbs compound, this just tops up per pickup
const PickupXp = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerXpEvent$PickupXp')
const TarotItem = Java.loadClass('io.github.suel_ki.tarotcards.common.item.TarotItem')
const HIEROPHANT_BONUS = 0.5 // keep in sync with the tooltip in kubejs/assets/tarotcards/lang

let hierophant = null

NativeEvents.onEvent(PickupXp, event => {
	const player = event.getEntity()
	if (player.level.isClientSide()) return // rhino sees level as a field, not level()
	if (!hierophant) hierophant = Item.of('tarotcards:the_hierophant').getItem()
	if (!TarotItem.hasTarot(player, hierophant)) return

	const extra = event.getOrb().getValue() * HIEROPHANT_BONUS
	let bonus = Math.floor(extra)
	if (Math.random() < extra - bonus) bonus++ // so 1xp orbs don't double every time
	if (bonus > 0) player.giveExperiencePoints(bonus)
})
