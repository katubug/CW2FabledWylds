// per-player versions of modded suspicious blocks. lootr only does vanilla sand and gravel
// swapped in by server_scripts/block_item_interactions/lootr_suspicious_swap.js
let lootrSusBlocks = []
global.lootrSusReady = false

StartupEvents.registry('block', event => {
	const addSus = (name, base, vanilla) => {
		event.createCustom('kubejs:lootr_' + name, () => {
			let $LootrBrushable = Java.loadClass('noobanidus.mods.lootr.common.block.LootrBrushableBlock')
			let $Props = Java.loadClass('net.minecraft.world.level.block.state.BlockBehaviour$Properties')
			let $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
			let like = $Blocks[vanilla]
			// 2.5 is what lootr uses
			let block = new $LootrBrushable($Blocks[base], like.getBrushSound(), like.getBrushCompletedSound(),
				$Props.ofFullCopy(like).strength(2.5).noLootTable())
			lootrSusBlocks.push(block)
			return block
		})
	}
	addSus('suspicious_dirt', 'DIRT', 'SUSPICIOUS_GRAVEL')
	addSus('suspicious_red_sand', 'RED_SAND', 'SUSPICIOUS_SAND')
	addSus('fossiliferous_dirt', 'DIRT', 'SUSPICIOUS_GRAVEL')
	addSus('suspicious_mud', 'MUD', 'SUSPICIOUS_GRAVEL')
	addSus('digsite_dirt', 'DIRT', 'SUSPICIOUS_GRAVEL')
})

// lootr's block entity crashes on blocks it doesn't know
NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.BlockEntityTypeAddBlocksEvent'), event => {
	const type = Java.loadClass('noobanidus.mods.lootr.common.api.registry.LootrRegistry').getBrushableBlockEntity()
	lootrSusBlocks.forEach(block => event.modify(type, block))
	global.lootrSusReady = lootrSusBlocks.length == 5 && lootrSusBlocks.every(block => type.isValid(block.defaultBlockState()))
	if (!global.lootrSusReady) console.warn('lootr suspicious blocks not hooked up, swap stays off')
})
