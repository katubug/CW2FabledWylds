// altar power numbers on anything that feeds or upgrades an enchanted altar (FB-012)
// data lives in startup_scripts/altar_power_data.js

const ALTAR_SLOT_NAMES = { torch: 'candle', chalice: 'chalice', skull: 'skull', infinity_egg: 'egg' }

ItemEvents.modifyTooltips(event => {
    event.modifyAll(text => text.dynamic('altar_power'))
})

ItemEvents.dynamicTooltips('altar_power', event => {
    let block = event.item.item.block
    if (!block) return
    let id = String(block.id)

    let up = global.ALTAR_UPGRADES[id]
    if (up) {
        let bits = []
        if (up[1] > 0) bits.push('+' + Math.round(up[1] * 100) + '% max power')
        if (up[2] > 0) bits.push('+' + Math.round(up[2] * 100) + '% recharge')
        event.add([
            Text.of('Altar upgrade: ' + bits.join(', ')).lightPurple(),
            Text.of('Only the best ' + (ALTAR_SLOT_NAMES[up[0]] || up[0]) + ' on the altar counts').darkGray()
        ])
    }

    let src = global.ALTAR_BLOCKS[id]
    if (src) {
        event.add([Text.of('Altar power: +' + src[0] + ' each, up to ' + src[1]).lightPurple()])
        return
    }

    // no block entry, so enchanted uses the first tag that has one
    let tags = block.tags
    for (let i = 0; i < tags.size(); i++) {
        let tag = String(tags.get(i))
        let t = global.ALTAR_TAGS[tag]
        if (t) {
            event.add([
                Text.of('Altar power: +' + t[0] + ' each, up to ' + t[1]).lightPurple(),
                Text.of('Limit shared with all #' + tag).darkGray()
            ])
            return
        }
    }
})
