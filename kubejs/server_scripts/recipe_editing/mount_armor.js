// mount armor: craft it straight up, or upgrade leather horse armor

const MOUNT_ARMOR = {
    iron: '#c:ingots/iron',
    golden: '#c:ingots/gold',
    copper: '#c:ingots/copper',
    diamond: '#c:gems/diamond'
}

ServerEvents.recipes(event => {
    Object.keys(MOUNT_ARMOR).forEach(kind => {
        let out = 'minecraft:' + kind + '_horse_armor'
        event.shaped(out, [
            'X X',
            'XXX',
            'X X'
        ], {
            X: MOUNT_ARMOR[kind]
        }).id('kubejs:mount_armor/' + kind)

        event.shaped(out, [
            ' X ',
            'XAX',
            ' X '
        ], {
            X: MOUNT_ARMOR[kind],
            A: 'minecraft:leather_horse_armor'
        }).id('kubejs:mount_armor/' + kind + '_from_leather')
    })
})
