// real H&H jar so it can be placed, aged and has servings
let aubergineJar

StartupEvents.registry('block', event => {
	event.createCustom('kubejs:pickled_aubergine_jar', () => {
		let $Block = Java.loadClass('net.minecraft.world.level.block.Block')
		let $Props = Java.loadClass('net.minecraft.world.level.block.state.BlockBehaviour$Properties')
		let $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
		// only for show inside the placed jar block
		aubergineJar = new $Block($Props.ofFullCopy($Blocks.GLASS).strength(0.5, 2).noOcclusion().noLootTable())
		return aubergineJar
	})
})

StartupEvents.registry('item', event => {
	event.createCustom('kubejs:pickled_aubergine', () => {
		let $JarBlockItem = Java.loadClass('alabaster.hearthandharvest.common.item.JarBlockItem')
		let $HHBlocks = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModBlocks')
		let $HHItems = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModItems')
		let $HHEffects = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModEffects')
		let $FoodBuilder = Java.loadClass('net.minecraft.world.food.FoodProperties$Builder')
		let $EffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
		let $ItemProps = Java.loadClass('net.minecraft.world.item.Item$Properties')

		// same as the other pickles
		let food = new $FoodBuilder()
			.nutrition(4)
			.saturationModifier(0.5)
			.effect(new $EffectInstance($HHEffects.CLARITY, 1200, 0), 1)
			.build()
		let props = new $ItemProps().food(food).stacksTo(16)
		try {
			props.craftRemainder($HHItems.JAR.get())
		} catch (e) {
			console.warn('pickled aubergine: H&H jar not registered yet, no crafting leftover')
		}
		return new $JarBlockItem($HHBlocks.EMPTY_JAR_DISPLAY.get(), aubergineJar, props)
	})
})
