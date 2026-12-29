// mushroom pickles as real H&H jars, same deal as pickled_aubergine.js
// stats come from the jar: true entries in global.MUSHROOM_FOODS
let mushroomJarBlocks = {}

function makeMushroomJarBlock(event, f) {
	event.createCustom('kubejs:' + f.id + '_jar', () => {
		let $Block = Java.loadClass('net.minecraft.world.level.block.Block')
		let $Props = Java.loadClass('net.minecraft.world.level.block.state.BlockBehaviour$Properties')
		let $Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
		// only for show inside the placed jar block
		let jarBlock = new $Block($Props.ofFullCopy($Blocks.GLASS).strength(0.5, 2).noOcclusion().noLootTable())
		mushroomJarBlocks[f.id] = jarBlock
		return jarBlock
	})
}

// supplier like H&H does it, modded effects aren't registered yet
function addMushroomJarEffect(food, e) {
	let holder = null
	food.effect(() => {
		if (!holder) {
			let $BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
			let $Registries = Java.loadClass('net.minecraft.core.registries.Registries')
			let $ResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
			let $ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
			holder = $BuiltInRegistries.MOB_EFFECT.getHolderOrThrow($ResourceKey.create($Registries.MOB_EFFECT, $ResourceLocation.parse(e[0])))
		}
		let $EffectInstance = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
		return new $EffectInstance(holder, e[1] * 20, e[2])
	}, 1)
}

function makeMushroomJarItem(event, f) {
	event.createCustom('kubejs:' + f.id, () => {
		let $JarBlockItem = Java.loadClass('alabaster.hearthandharvest.common.item.JarBlockItem')
		let $HHBlocks = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModBlocks')
		let $HHItems = Java.loadClass('alabaster.hearthandharvest.common.registry.HHModItems')
		let $FoodBuilder = Java.loadClass('net.minecraft.world.food.FoodProperties$Builder')
		let $ItemProps = Java.loadClass('net.minecraft.world.item.Item$Properties')

		let food = new $FoodBuilder().nutrition(f.nutrition).saturationModifier(f.saturation)
		f.effects.forEach(e => addMushroomJarEffect(food, e))
		let props = new $ItemProps().food(food.build()).stacksTo(16)
		try {
			props.craftRemainder($HHItems.JAR.get())
		} catch (err) {
			console.warn(f.id + ': H&H jar not registered yet, no crafting leftover')
		}
		return new $JarBlockItem($HHBlocks.EMPTY_JAR_DISPLAY.get(), mushroomJarBlocks[f.id], props)
	})
}

StartupEvents.registry('block', event => {
	global.MUSHROOM_FOODS.filter(f => f.jar).forEach(f => makeMushroomJarBlock(event, f))
})

StartupEvents.registry('item', event => {
	global.MUSHROOM_FOODS.filter(f => f.jar).forEach(f => makeMushroomJarItem(event, f))
})
