ServerEvents.tags('item', event => {
  // these all work from any curio slot
  event.add('curios:charm', [
    'reliquary:mob_charm',
    'reliquary:infernal_tear',
    'reliquary:void_tear',
    'waystones:twinbound_feather'
  ])

  event.add('curios:belt', 'reliquary:lantern_of_paranoia')

  // immersive overlays stuff
  event.add('curios:trinket', [
    'minecraft:clock',
    'minecraft:compass',
    'minecraft:recovery_compass',
    'supplementaries:altimeter',
    'twilightforest:moon_dial'
  ])
})
