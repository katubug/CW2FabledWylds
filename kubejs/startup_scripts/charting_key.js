// key to start/finish charting a path, see client_scripts/charting_key.js
// KeyBindEvents doesn't exist on a dedicated server

if (typeof KeyBindEvents !== 'undefined') {
    KeyBindEvents.registry(event => {
        event.register('charting', 'KEY_F10')
            .inGame()
            .category('key.categories.misc')
    })
}
