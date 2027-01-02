// same deal as pickled_aubergine.js, but these age into a different jar
let eggJarBlocks = {}

function makeEggJarBlock(event, id) {
	event.createCustom('kubejs:' + id + '_jar', () => {
		let $Block = Java.loadClass('net.minecraft.world.level.block.Block')
		let $Props = Java.loadClass('net.minecraft.world.level.block.state.BlockBehaviour$Properties')
		let $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
		let jarBlock = new $Block($Props.ofFullCopy($Blocks.GLASS).strength(0.5, 2).noOcclusion().noLootTable())
		eggJarBlocks[id] = jarBlock
		return jarBlock
	})
}

function makeEggJarItem(event, id, saturation, ticks, amplifier) {
	event.createCustom('kubejs:' + id, () => {
		let $JarBlockItem = Java.loadClass('alabaster.hearthandharvest.common.item.JarBlockItem')
		let $HHBlocks = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModBlocks')
		let $HHItems = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModItems')
		let $HHEffects = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModEffects')
		let $FoodBuilder = Java.loadClass('net.minecraft.world.food.FoodProperties$Builder')
		let $EffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
		let $ItemProps = Java.loadClass('net.minecraft.world.item.Item$Properties')

		let food = new $FoodBuilder()
			.nutrition(4)
			.saturationModifier(saturation)
			.effect(new $EffectInstance($HHEffects.PUNGENT, ticks, amplifier), 1)
			.build()
		let props = new $ItemProps().food(food).stacksTo(16)
		try {
			props.craftRemainder($HHItems.JAR.get())
		} catch (e) {
			console.warn(id + ': H&H jar not registered yet, no crafting leftover')
		}
		return new $JarBlockItem($HHBlocks.EMPTY_JAR_DISPLAY.get(), eggJarBlocks[id], props)
	})
}

StartupEvents.registry('block', event => {
	makeEggJarBlock(event, 'pickled_eggs')
	makeEggJarBlock(event, 'century_eggs')
})

StartupEvents.registry('item', event => {
	makeEggJarItem(event, 'pickled_eggs', 0.5, 3600, 0)
	makeEggJarItem(event, 'century_eggs', 0.6, 7200, 1)
})
