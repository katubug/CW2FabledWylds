# Salad's Notes

## Mods to add
- quick pack: gets you the same gain as having the resourcepacks unzipped (15-20 seconds)
- Structure Layout Optimizer speeds up structure placement
- BadOptimizations caches lightmaps and sky colors and skips some debug HUD work
- Dynamic FPS reduces CPU and GPU use when the game window loses focus or is minimized
- AsyncParticles moves particle ticks off the main thread

## Mods to remove

- KubeJS Create: no script uses it
- KubeJS Delight: no script uses it
- MoreCulling: the same job is basically already done by Sodium and EntityCulling, on my machine it cut down startup time from 75 seconds to around 60 seconds with noticeable performance impact
- If there is an easy way, these could be "skipped" when exporting the actual Player pack, since they are only good for development
  - ProbeJS
  - KubeJS Studio
  - Euphoria Patcher



## Potential Changes
- Remove Clumps mod and instead enable the config setting in Servercore `xp-merge-radius` and `xp-merge-fraction`
- Remove logbegone since Utilitarion can do the same
  - Copy the filter lists from `config/logbegone.json` into `config/utilitarian-common.toml` and set `logSuppressorEnabled = true`
- flower_doubling.js can be removed since Utilitarian can do it too
- Visual Workbench takes about 5.26 seconds to bake its models at startup, could be removed if the 3D crafting grid is worth less than the time it adds
- There are like 10 unused resourcepacks, could be removed?




## Performance related
- Change `"use_fog_occlusion": false` to `true` in `sodium-options.json`
- Change `"ingredientDedupe": false` to `true` in `alltheleaks.json`
- Disable `"Inventory Sorting"`, `"Easy Transferring"`, `"Hoe Harvesting"`, and `"Glass Item Frame"` in `quark-common.toml` since we got mods dedicated for that
- Disable `"disableSearchTree": true` in `alltheleaks.json` (this needs some more testing)
- Change `"retainDetailOnLowFps": true` to `false` in `entity_model_features.json` so EMF lowers animation detail automatically when FPS drops
- In `config/entity_texture_features.json`, change `"textureUpdateFrequency_V2"` from `"Fast"` to `"Average"` or `"Slow"` to reduce CPU use per frame near mobs and villagers, If you do not need these features, set `"alwaysCheckVanillaEmissiveSuffix"`, `"enableEmissiveBlockEntities"`, and `"skinFeaturesEnabled"` to `false`
- In `config/entity_model_features.json`, lower `"animationLODDistance"` from `20` to `12` or `16`, you can also set `"modelUpdateFrequency"` to `"Slow"`
- In `config/jei/jei-client.ini`, change `tooltipSearchMode` from `ENABLED` to `REQUIRE_PREFIX` so JEI does not index every tooltip in RAM
- Set `dynamic.enabled: true` in `config/servercore/config.yml` so ServerCore adjusts mob caps, chunk tick distance, and simulation distance when MSPT rises, also consider `breeding-cap.enabled: true`
- In `config/particlerain/config.json`, lower `"particleAmount"` from `1500` to a value from `500` to `800`, Lower `"particleStormDensity"` from `1.5` to `1.0`
- In `config/sound_physics_remastered/soundphysics.properties`, lower these values
  - `environment_evaluation_ray_count` from `32` to `16`
  - `environment_evaluation_ray_bounces` from `4` to `2`
  - `max_occlusion_rays` from `16` to `8`
  - `max_sound_processing_distance` from `128.0` to `64.0`
- In `config/dynamicwaters-common.toml`, lower `riverFoamAmount` and `riverMistAmount` from `100` to values from `30` to `50`. Change `normalRiverDensity` from `"HIGH"` to `"NORMAL"`
- Set `"verbose": false` in `config/wover/main.json`