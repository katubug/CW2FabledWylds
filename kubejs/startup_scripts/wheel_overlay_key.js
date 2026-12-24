// toggle key for the wheel cheat sheet, see client_scripts/hud/wheel_overlay.js

KeyBindEvents.registry(event => {
    event.register('wheel_overlay', 'KEY_J')
        .inGame()
        .category('key.categories.control_freak')
})
