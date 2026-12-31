// hexalia earplugs block the enchanted mandrake's scream too

const $ScreamDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const $ScreamEffectEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable')
const $ScreamEffectResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable$Result')
const $HexaliaAccessories = Java.loadClass('net.astralya.hexalia.integration.accessories.AccessoriesIntegration')

// player uuid -> tick the scream got blocked
let blockedScreams = {}

NativeEvents.onEvent($ScreamDamageEvent, (event) => {
    let entity = event.getEntity()
    if (!entity.isPlayer()) return
    let key = event.getSource().typeHolder().unwrapKey()
    if (!key.isPresent()) return
    // needs String() or the compare never matches
    if (String(key.get().location()) != 'enchanted:sound') return
    if (!$HexaliaAccessories.isWearingEarplugs(entity)) return
    blockedScreams[String(entity.uuid)] = Number(entity.level.getGameTime())
    event.setCanceled(true)
})

// nausea is added right after the damage, same tick
NativeEvents.onEvent($ScreamEffectEvent, (event) => {
    let entity = event.getEntity()
    if (!entity.isPlayer() || entity.level.isClientSide()) return
    if (String(event.getEffectInstance().getEffect().getRegisteredName()) != 'minecraft:nausea') return
    if (blockedScreams[String(entity.uuid)] !== Number(entity.level.getGameTime())) return
    event.setResult($ScreamEffectResult.DO_NOT_APPLY)
})
