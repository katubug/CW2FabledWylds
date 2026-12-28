// toggle key for the wheel cheat sheet, see client_scripts/hud/wheel_overlay.js
// KeyBindEvents doesn't exist on a dedicated server

if (typeof KeyBindEvents !== 'undefined') {
    KeyBindEvents.registry(event => {
        event.register('wheel_overlay', 'KEY_J')
            .inGame()
            .category('key.categories.control_freak')
    })
}
