// better horses 2.5 moved the stable handbook off modonomicon, the old book crashes the client on use
// swap old handbooks (loose or inside eccentric tomes) for the new item
const $HandbookStack = Java.loadClass('net.minecraft.world.item.ItemStack')
const $HandbookCompound = Java.loadClass('net.minecraft.nbt.CompoundTag')
const $HandbookList = Java.loadClass('net.minecraft.nbt.ListTag')
const OLD_HANDBOOK_BOOK_ID = 'icys-better-horses:stable_handbook'
const NEW_HANDBOOK = 'icys-better-horses:stable_handbook'

function isOldHandbook(tag) {
	if (!tag || String(tag.getString('id')) != 'modonomicon:modonomicon') return false
	return String(tag.getCompound('components').getString('modonomicon:book_id')) == OLD_HANDBOOK_BOOK_ID
}

function newHandbookTag() {
	let tag = new $HandbookCompound()
	tag.putString('id', NEW_HANDBOOK)
	tag.putInt('count', 1)
	return tag
}

// returns true if anything changed
function fixHandbookTag(tag) {
	let changed = false
	let comps = tag.getCompound('components')

	// tome book list
	if (comps.contains('eccentrictome:tome_data')) {
		let books = comps.getCompound('eccentrictome:tome_data').getCompound('books')
		let list = books.getList('modonomicon', 10)
		// rebuild instead of list.remove(i), rhino can pick remove(Object)
		let kept = new $HandbookList()
		for (let i = 0; i < list.size(); i++) {
			if (isOldHandbook(list.getCompound(i))) changed = true
			else kept.add(list.getCompound(i))
		}
		if (changed) {
			if (kept.isEmpty()) books.remove('modonomicon')
			else books.put('modonomicon', kept)
			let newList = new $HandbookList()
			newList.add(newHandbookTag())
			books.put('icys-better-horses', newList)
		}
	}

	// the stack itself (loose book, or the tome while showing that book)
	if (isOldHandbook(tag)) {
		tag.putString('id', NEW_HANDBOOK)
		comps.remove('modonomicon:book_id')
		comps.remove('modonomicon:book_open')
		changed = true
	}
	return changed
}

function sweepOldHandbooks(player) {
	let inv = player.inventory
	let reg = player.level.registryAccess()
	for (let i = 0; i < inv.containerSize; i++) {
		let stack = inv.getItem(i)
		if (stack.isEmpty()) continue
		let id = String(stack.id)
		if (id != 'eccentrictome:tome' && id != 'modonomicon:modonomicon') continue
		let tag = stack.save(reg)
		if (!fixHandbookTag(tag)) continue
		let fixed = $HandbookStack.parseOptional(reg, tag)
		if (fixed.isEmpty()) {
			console.warn(`old_stable_handbook: couldn't rebuild ${id} in slot ${i}, left it alone`)
			continue
		}
		inv.setItem(i, fixed)
		console.info(`old_stable_handbook: fixed ${id} -> ${fixed.id} for ${player.username} slot ${i}`)
	}
}

PlayerEvents.loggedIn(event => sweepOldHandbooks(event.player))

PlayerEvents.inventoryChanged(event => {
	// slot is a menu index, so just sweep the whole inventory
	let id = String(event.item.id)
	if (id != 'eccentrictome:tome' && id != 'modonomicon:modonomicon') return
	sweepOldHandbooks(event.player)
})
