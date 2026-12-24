// J toggles a little list of control freak wheels and their current keys

const RenderGuiPost = Java.loadClass('net.neoforged.neoforge.client.event.RenderGuiEvent$Post')
const CfState = Java.loadClass('com.craisinlord.controlfreak.client.State')
const CfMain = Java.loadClass('com.craisinlord.controlfreak.client.ControlFreak')
const JArrays = Java.loadClass('java.util.Arrays')
const McScreen = Java.loadClass('net.minecraft.client.gui.screens.Screen')
const KeyModifierNone = Java.loadClass('net.neoforged.neoforge.client.settings.KeyModifier').NONE

let wheelOverlayOn = false

// kubekey.mapping is transient so rhino can't see it, find it in options instead
let wheelOverlayKm = null
function wheelOverlayMapping() {
    if (wheelOverlayKm != null) return wheelOverlayKm
    let all = JArrays.asList(Client.options.keyMappings)
    for (let i = 0; i < all.size(); i++) {
        if (String(all.get(i).getName()) == 'key.kubejs.wheel_overlay') wheelOverlayKm = all.get(i)
    }
    return wheelOverlayKm
}

KeyBindEvents.pressed('wheel_overlay', event => {
    if (Client.screen != null) return
    // shift+j is the hexerei broom, plain j still fires on it
    let km = wheelOverlayMapping()
    if (km != null && km.getKeyModifier() == KeyModifierNone && McScreen.hasShiftDown()) return
    wheelOverlayOn = !wheelOverlayOn
})

// [key, name] for every wheel that has a key
function wheelOverlayRows() {
    let rows = []
    let state = CfState.I
    if (!state.loaded) return rows
    let keys = JArrays.asList(CfMain.WHEEL_OPEN)
    let list = state.wheels.list
    for (let i = 0; i < list.size(); i++) {
        let w = list.get(i)
        let km = keys.get(w.slot - 1)
        if (km == null || km.isUnbound()) continue
        let name = String(w.name || '')
        if (name == '') name = 'Wheel ' + w.slot
        rows.push([w.slot, String(km.getTranslatedKeyMessage().getString()), name])
    }
    rows.sort((a, b) => a[0] - b[0])
    return rows
}

NativeEvents.onEvent(RenderGuiPost, event => {
    if (!wheelOverlayOn) return
    if (Client.screen != null || Client.options.hideGui) return
    // render errors crash to desktop, so turn it off instead
    try {
        let rows = wheelOverlayRows()
        let font = Client.font
        let g = event.getGuiGraphics()
        let keyW = 0
        let km = wheelOverlayMapping()
        let hint = (km ? String(km.getTranslatedKeyMessage().getString()) : 'J') + ' to hide'
        let nameW = font.width('Wheels')
        rows.forEach(r => {
            keyW = Math.max(keyW, font.width(r[1]))
            nameW = Math.max(nameW, font.width(r[2]))
        })
        let x = 6
        let y = 6
        let w = Math.max(keyW + nameW + 16, font.width(hint) + 6)
        let h = 24 + rows.length * 10 + (rows.length ? 0 : 10)
        // argb has to fit a java int, so negative. 5-arg drawString + Text.of, the 6-arg one is ambiguous and crashes
        g.fill(x - 3, y - 3, x + w, y + h, -0x70000000)
        g.drawString(font, Text.of('Wheels'), x, y, 0xFFD27F)
        if (!rows.length) g.drawString(font, Text.of('none bound'), x, y + 12, 0xAAAAAA)
        rows.forEach((r, i) => {
            let ry = y + 12 + i * 10
            g.drawString(font, Text.of(r[1]), x, ry, 0xFFFF55)
            g.drawString(font, Text.of(r[2]), x + keyW + 8, ry, 0xFFFFFF)
        })
        // so nobody gets stuck with it after a stray J
        g.drawString(font, Text.of(hint), x, y + h - 11, 0x888888)
    } catch (e) {
        wheelOverlayOn = false
        console.error('wheel overlay: ' + e)
    }
})
