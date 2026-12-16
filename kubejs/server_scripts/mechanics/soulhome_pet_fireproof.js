// pets dont burn in soulhome lava, soulhome only protects players
// owned stuff only (tamed pets, tamed horses/llamas), livestock still cooks

const $SoulPetDamageEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent')
const $SoulPetOwnable = Java.loadClass('net.minecraft.world.entity.OwnableEntity')

const SOUL_PET_FIRE_DAMAGE = ['minecraft:lava', 'minecraft:in_fire', 'minecraft:on_fire', 'minecraft:hot_floor', 'minecraft:campfire']

NativeEvents.onEvent($SoulPetDamageEvent, (event) => {
    let entity = event.getEntity()
    let key = event.getSource().typeHolder().unwrapKey()
    if (!key.isPresent()) return
    // needs String() or includes never matches
    if (!SOUL_PET_FIRE_DAMAGE.includes(String(key.get().location()))) return
    if (!(entity instanceof $SoulPetOwnable) || entity.getOwnerUUID() == null) return
    // soulhome dims are soulhome:<player uuid>
    if (String(entity.level().getDimension().getNamespace()) != 'soulhome') return

    event.setCanceled(true)
    entity.clearFire()
})
