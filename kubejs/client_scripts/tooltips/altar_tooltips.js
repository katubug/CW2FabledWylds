// altar power tooltips. the table comes from /registrydump (dev) -> kubejs/config/altar_tooltips.json,
// so nothing here touches item or block classes. the old version read item.block on every item and
// rhino kept a method cache for every class it saw, ~300MB

const ALTAR_SLOT_NAMES = { torch: 'candle', chalice: 'chalice', skull: 'skull', infinity_egg: 'egg' }

const altarLoadTable = () => {
    // missing file comes back as a java null, String() of that is "null"
    let raw = String(JsonIO.readString('kubejs/config/altar_tooltips.json'))
    let table = raw && raw != 'null' ? JSON.parse(raw) : null
    if (!table || typeof table != 'object') {
        console.warn('[altar tooltips] no kubejs/config/altar_tooltips.json, run /registrydump')
        return {}
    }
    return table
}

const altarLines = entry => {
    let lines = []
    if (entry.up) {
        let bits = []
        if (entry.up[1] > 0) bits.push('+' + Math.round(entry.up[1] * 100) + '% max power')
        if (entry.up[2] > 0) bits.push('+' + Math.round(entry.up[2] * 100) + '% recharge')
        lines.push(Text.of('Altar upgrade: ' + bits.join(', ')).lightPurple())
        lines.push(Text.of('Only the best ' + (ALTAR_SLOT_NAMES[entry.up[0]] || entry.up[0]) + ' on the altar counts').darkGray())
    }
    if (entry.src) {
        lines.push(Text.of('Witchery power: +' + entry.src[0] + ' each, up to ' + entry.src[1]).lightPurple())
    } else if (entry.tag) {
        lines.push(Text.of('Witchery power: +' + entry.tag[1] + ' each, up to ' + entry.tag[2]).lightPurple())
        lines.push(Text.of('Limit shared with all #' + entry.tag[0]).darkGray())
    }
    return lines
}

ItemEvents.modifyTooltips(event => {
    let table = altarLoadTable()
    // items with the same text share one add() call
    let groups = {}
    Object.keys(table).forEach(id => {
        let key = JSON.stringify(table[id])
        if (!groups[key]) groups[key] = { entry: table[id], ids: [] }
        groups[key].ids.push(id)
    })
    Object.keys(groups).forEach(key => event.add(groups[key].ids, altarLines(groups[key].entry)))
})
