// poison plants leave players, pets and mounts alone. wild mobs still get it

const MobEffectApplicable = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable')
const ApplicableResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable$Result')
const OwnableEntity = Java.loadClass('net.minecraft.world.entity.OwnableEntity')

const POISON_PLANTS = [
    'autumnity:foul_berry_bush',
    'autumnity:tall_foul_berry_bush',
    'hexalia:witchweed',
    'wetland_whimsy:fellcap_mushroom',
    'moresnifferflowers:gloomberry_vine'
]

function isProtected(entity) {
    if (entity.isPlayer()) return true
    if (entity instanceof OwnableEntity && entity.getOwnerUUID() != null) return true
    let rider = entity.getControllingPassenger()
    return rider != null && rider.isPlayer()
}

function inPoisonPlant(entity) {
    let box = entity.getBoundingBox()
    let level = entity.level
    for (let x = Math.floor(box.minX); x <= Math.floor(box.maxX); x++) {
        for (let y = Math.floor(box.minY); y <= Math.floor(box.maxY); y++) {
            for (let z = Math.floor(box.minZ); z <= Math.floor(box.maxZ); z++) {
                if (POISON_PLANTS.indexOf(String(level.getBlock(x, y, z).id)) >= 0) return true
            }
        }
    }
    return false
}

NativeEvents.onEvent(MobEffectApplicable, (event) => {
    // effect first, so the entity only reaches js for poison
    // needs String() or the compare never matches
    if (String(event.getEffectInstance().getEffect().getRegisteredName()) != 'minecraft:poison') return
    let entity = event.getEntity()
    if (entity.level.isClientSide()) return
    if (!isProtected(entity)) return
    if (inPoisonPlant(entity)) event.setResult(ApplicableResult.DO_NOT_APPLY)
})
