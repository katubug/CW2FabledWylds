// job ribbits get "Fisherman Ribbit" etc as a name so jade/maps can tell them apart
// translatable name so we can tell our names apart from name-tagged ones, never touches those

const $RibbitNameComponent = Java.loadClass('net.minecraft.network.chat.Component')

const RIBBIT_JOB_NAMES = {
    fisherman: 'Fisherman Ribbit',
    merchant: 'Merchant Ribbit',
    gardener: 'Gardener Ribbit',
    sorcerer: 'Sorcerer Ribbit'
}

function ribbitJobName(job) {
    return $RibbitNameComponent.translatableWithFallback('entity.fabled_wylds.ribbit.' + job, RIBBIT_JOB_NAMES[job])
}

function ribbitHasOurName(name) {
    return Object.keys(RIBBIT_JOB_NAMES).some(job => name.equals(ribbitJobName(job)))
}

function ribbitApplyJobName(ribbit) {
    if (!ribbit.isAlive()) return
    let current = ribbit.getCustomName()
    // player named it, hands off
    if (current != null && !ribbitHasOurName(current)) return

    let job = String(ribbit.getRibbitData().getProfession().getId().getPath())
    if (!RIBBIT_JOB_NAMES[job]) {
        // nitwits stay plain "Ribbit"
        if (current != null) ribbit.setCustomName(null)
        return
    }
    let wanted = ribbitJobName(job)
    if (current == null || !current.equals(wanted)) ribbit.setCustomName(wanted)
}

EntityEvents.spawned('ribbits:ribbit', event => {
    let ribbit = event.entity
    // spawn eggs set the job right after spawning, wait a tick
    ribbit.getServer().scheduleInTicks(1, () => ribbitApplyJobName(ribbit))
})
