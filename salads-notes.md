# Salad's Notes

## Mods to add
- quick pack: gets you the same gain as having the resourcepacks unzipped (15-20 seconds)

## Mods to remove

- KubeJS Create: no script uses it
- KubeJS Delight: no script uses it
- MoreCulling: the same job is basically already done by Sodium and EntityCulling, on my machine it cut down startup time from 75 seconds to around 60 seconds with noticeable performance impact



## Potential Changes
- Remove Clumps mod and instead enable the config setting in Servercore `xp-merge-radius` and `xp-merge-fraction`
- Remove logbegone since Utilitarion can do the same
- flower_doubling.js can be removed since Utilitarian can do it too




## Performance related
- Change `"use_fog_occlusion": false` to `true` in `sodium-options.json`
- Change `"ingredientDedupe": false` to `true` in `alltheleaks.json`
- Disable `"Inventory Sorting"`, `"Easy Transferring"`, `"Hoe Harvesting"`, and `"Glass Item Frame"` in `quark-common.toml` since we got mods dedicated for that
- Disable `"disableSearchTree": true` in `alltheleaks.json` (this needs some more testing)
- Change `"retainDetailOnLowFps": true` to `false` in `entity_model_features.json` so EMF lowers animation detail automatically when FPS drops