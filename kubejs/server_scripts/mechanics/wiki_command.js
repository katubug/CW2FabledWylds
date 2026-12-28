// /wiki opens the pack guide, /wiki <words> opens its search with that filled in
const $WikiGuides = Java.loadClass('guideme.GuidesCommon')
const $WikiAnchor = Java.loadClass('guideme.PageAnchor')
const $WikiArgs = Java.loadClass('com.mojang.brigadier.arguments.StringArgumentType')
const $WikiRL = Java.loadClass('net.minecraft.resources.ResourceLocation')

ServerEvents.commandRegistry(event => {
	const wikiGuide = $WikiRL.parse('fabled_wylds:guide')
	event.register(event.commands.literal('wiki')
		.executes(ctx => {
			$WikiGuides.openGuide(ctx.source.playerOrException, wikiGuide)
			return 1
		})
		.then(event.commands.argument('search', $WikiArgs.greedyString())
			.executes(ctx => {
				// guideme's search page takes the query as the anchor
				const anchor = new $WikiAnchor($WikiRL.parse('guideme:search'), $WikiArgs.getString(ctx, 'search'))
				$WikiGuides.openGuide(ctx.source.playerOrException, wikiGuide, anchor)
				return 1
			})))
})
