// mobs the backpack mob catcher upgrade cant grab. sophisticatedbackpacks-server.toml entityBlockList points at this tag
ServerEvents.tags('entity_type', event => {
	event.add('fabled_wylds:catcher_banned',
		'#fabled_wylds:cage_banned',
		'minecraft:ender_dragon',
		'minecraft:wither',
		'#c:bosses',
		'twilightforest:naga',
		'twilightforest:lich',
		'twilightforest:minoshroom',
		'twilightforest:hydra',
		'twilightforest:knight_phantom',
		'twilightforest:ur_ghast',
		'twilightforest:alpha_yeti',
		'twilightforest:snow_queen',
		'twilightforest:plateau_boss',
		'minecraft:warden',
		'artifacts:mimic',
		'#the_bumblezone:bosses',
		'#fieldguide:bosses',
		'#roots:bosses')
})
