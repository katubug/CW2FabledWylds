---
navigation:
  title: Goblin Traders
  parent: mob_spawn_locations/index.md
  position: 21
---

# Goblin Traders

| Mob | Where | Conditions | Group | Notes |
| --- | --- | --- | --- | --- |
| Goblin Trader<br />`goblintraders:goblin_trader` | Overworld, near a random player (5–16 blocks) | Tick spawner: first try after 24000 ticks, then every 12000; 25% chance, +25% after each fail. Y -64 to 50, not in Deep Dark. Needs doTraderSpawning and doMobSpawning | 1 | Despawns after 24000 ticks |
| Vein Goblin Trader<br />`goblintraders:vein_goblin_trader` | Nether, near a random player | Same timer and chance as above. Y 0 to 128 | 1 | Registered for `Level.NETHER` in `Bootstrap`. The config comment says "over world", but that's wrong |
