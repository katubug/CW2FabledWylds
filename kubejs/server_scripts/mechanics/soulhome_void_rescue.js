// items and mobs that fall off the soulhome island get plopped back at spawn
// players are left alone, soulhome already boots them out itself

// broom_closet knows where each island's custom spawn is
const SoulHomeArrival = Java.loadClass('heykatu.broom_closet.soulhome.SoulHomeArrival')

// everything under y 0. 8k out is way past any island, a bigger box gets slow
const SoulHomeAABB = Java.loadClass('net.minecraft.world.phys.AABB')
const SOULHOME_VOID_BOX = new SoulHomeAABB(-8192, -2048, -8192, 8192, 0, 8192)

ServerEvents.tick((event) => {
    let server = event.server
    if (server.getTickCount() % 10 != 0) return

    server.getAllLevels().forEach((level) => {
        // soulhome dims are soulhome:<player uuid>
        if (String(level.getDimension().getNamespace()) != 'soulhome') return

        // only looked up if something actually fell
        let spawn = null

        // box query so only stuff that actually fell reaches js
        level.getEntitiesWithin(SOULHOME_VOID_BOX).forEach((entity) => {
            if (entity.isPlayer()) return
            // void kills at -64, nothing can be built below 0
            if (entity.getY() >= 0) return
            // only items and mobs, boats/minecarts etc keep falling
            if (!entity.isLiving() && String(entity.getType()) != 'minecraft:item') return
            // hop out of the boat first or it drags them back
            if (entity.isPassenger()) entity.stopRiding()

            // same spot a player arrives at, falls back to the default spawn
            if (spawn == null) spawn = SoulHomeArrival.adjust(level, 0.5, 72, 0.5)

            entity.teleportTo(spawn.x(), spawn.y(), spawn.z())
            entity.setMotion(0, 0, 0)
            entity.resetFallDistance()
        })
    })
})
