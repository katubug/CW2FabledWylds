---
navigation:
  title: Taming Table
  parent: tameable_animals/index.md
  position: 0
---

# Taming Table

| Entity | Source | Taming Item(s) | Chance | Notes |
| --- | --- | --- | --- | --- |
| **Wolf** | Vanilla | Bone | ~33% | Standard taming; any bone item |
| **Cat** (stray) | Vanilla | Raw Cod, Raw Salmon | ~33% | Only untamed stray cats |
| **Parrot** | Vanilla | Wheat Seeds, Melon Seeds, Pumpkin Seeds, Beetroot Seeds, Torchflower Seeds | ~33% | Perches on shoulder |
| **Horse / Donkey** | Vanilla | *(mount repeatedly)* | Patience | Gold apple/carrot speeds up temper gain |
| **Llama** | Vanilla | *(mount repeatedly)* | Patience | Same mechanic as horse |
| **Frog** | Redomesticate | Spider Eye | 33% | Data-driven; `tame_frogs_with` item tag |
| **Rabbit** | Redomesticate | Hay Block | 33% | Data-driven |
| **Ocelot** | Redomesticate | Raw Cod, Raw Salmon | 33% | Vanilla 1.21.1 ocelot doesn't bond to player; Redomesticate adds that |
| **Axolotl** | Redomesticate | Tropical Fish Bucket | 33% | Data-driven |
| **Ferret** | Critters and Companions | Raw Rabbit | — | `ferret_tempt_items` tag; healed by raw chicken (`ferret_food`); 16 dye collar colors |
| **Red Panda** | Critters and Companions | Sweet Berries | — | `red_panda_tempt_items` tag; healed by bamboo (`red_panda_food`) |
| **Slabfish** | Environmental | Tropical Fish | — | `slabfish_tame_items` tag; 59 variants (58 base + 1 Maple/Autumnity); adv. `environmental:husbandry/tame_all_slabfish` |
| **Cacofey** | Hexalia | Galeberries Cookie (`hexalia:galeberries_cookie`) | — | After taming: anchor to a container with Hex Focus (Follow/Stay/Wander modes, crop harvesting) |
| **Crow** | Hexerei | Seed Mixture (`hexerei:seed_mixture`) | — | Can ride a broom (`#hexerei:can_ride_broom` tag) |
| **Owl** | Hexerei | Raw Fish (any) | — | Can ride a broom (`#hexerei:can_ride_broom` tag) |
| **Cat (Familiar)** | Enchanted | Rite of Summoning → Rite of Binding | — | Not traditional taming — requires altar ritual (see below) |
| **Mule** | Vanilla | *(mount repeatedly)* | Patience | Same temper system as horses; feeding wheat/sugar/apple +3, golden carrot +5, golden apples +10, Icy's horse snacks +3. Can't breed (horse × donkey only) |
| **Zombie Horse** | VanillaBackport | *(mount repeatedly)*; Red Mushroom (`minecraft:red_mushroom`) +3 temper | Patience | Vanilla 1.21.1 can't tame it; VanillaBackport makes it rideable-tameable. Holding any other item makes it rear. Spawns with a zombie rider. Burns in sun without armor. Not breedable. Also: Redomesticate Rotten Apple on your own tamed horse turns it into a tamed zombie horse |
| **Nautilus** | VanillaBackport | Pufferfish or Pufferfish Bucket (`#minecraft:nautilus_taming_items`) | 33% | Rideable underwater once saddled; takes nautilus armor; sneak-click for inventory. Breeds with `#minecraft:nautilus_food` (fish + fish buckets) |
| **Zombie Nautilus** | VanillaBackport | Pufferfish or Pufferfish Bucket | 33% | Same as Nautilus. Spawns with a drowned rider. Not breedable |
| **River Dragonfly** | Critters and Companions | Spider Eye | 10% | Item used up every try. Defends owner. **Not breedable**; spider eye only heals |
| **Jumping Spider** | Critters and Companions | Dragonfly Wing (`crittersandcompanions:dragonfly_wing`) | 10% | Attacks what its owner attacks. Breeds with dragonfly wing |
| **Shima Enaga** | Critters and Companions | Any seeds (`#c:seeds`) | 10% | Flying follower. Breeds with seeds |
| **Ladybug** | Critters and Companions | Any mushroom (`#c:mushrooms`) | 10% | Gives Regeneration I to nearby hurt tamed animals (not the player). Breeds with mushrooms |
| **Stag Beetle** | Critters and Companions | Any berry (`#c:foods/berry`) | 10% | Defends owner; immune to projectiles. Breeds with berries |
| **Roly-Poly** | Critters and Companions | Any mushroom (`#c:mushrooms`) | 10% | Owner clicks with a wooden chest to give it a 10-slot chest (sneak-click opens). Breeds with **Dead Bush**, even untamed |
| **Stick Bug** | Critters and Companions | Any leaves (`#minecraft:leaves`) | 10% | Follows, sits. Breeds with leaves |
| **Acorn Weevil** | Critters and Companions | Acorn (`crittersandcompanions:acorn`, drops from oak leaves) | 10% | Tamed: gets a mud-ball attack and defends owner. Breeds with acorns |
| **Icy's Horse and Donkey breeds** (all but Miniature Donkey) | Icy's Better Horses | *(mount repeatedly)* | Patience | Vanilla temper system. Temper foods: wheat/sugar/apple +3, golden carrot +5, golden apples +10, horse snacks (`#icys-better-horses:horse_snacks`: carrot, potato, beetroot, melon slice, sweet/glow berries, sugar cane) +3, corn/hops +3, sugar cube +5. Once tamed only the owner (and trusted players) can ride. Breeds with golden carrot/apples, needs opposite genders |
| **Miniature Donkey** | Icy's Better Horses | Golden Carrot | 20%, better each try | Tamed by hand, not by riding. Always works by the 5th carrot. Breeds with golden carrot/apples |
| **Mountain Zebra** | Environmental | *(mount repeatedly, empty hand only)* | Patience | **Any held item angers an untamed zebra**, so temper can't be fed up. Bucks and targets you on each fail. Breeds with golden carrot/apples once tamed; zebra × horse = Zorse, zebra × donkey = Zonkey |
| **Zorse / Zonkey** | Environmental | *(mount repeatedly, empty hand only)* | Patience | Same as zebra. Breeding only, no natural spawns. **Sterile.** Zonkey can take a chest |
| **Shiba Inu** | Quark | Bone | 33% | Wolf armor, holds a sword, fetches arrows. Breeds with meat (`#minecraft:meat`), both parents tamed |
| **Foxhound** | Quark | Coal | 5% | **Needs Fire Resistance** or the coal does nothing (coal still used up on fails). Hostile untamed. Tamed: wolf-like, sleeps on furnaces to speed them up. Breeds with wolf food |
| **Hedgehog** | Re:Animal | Spider Eye or Fermented Spider Eye | 100% | First feeding tames. No follow/sit; owner sneak + empty-hand click puts it on your head. Grabs the **whole stack** of any non-food item you click it with. Breeds with the same items |
| **Sporeling** (red/brown overworld only) | Creatures and Beasts | Bone Meal | 33% | Nether variants can't be tamed. Sits, follows; rides on your back with the Sporeling Backpack. Not breedable |
| **End Whale** | Creatures and Beasts | Chorus Fruit | 10% | Saddle only once tamed; flying mount. Anyone can ride a saddled one. Not breedable |
| **Primal Yeti** | Creatures and Beasts | Melon Slice, **baby only** | 100% | Becomes tamed when the baby grows up. On adults melon only makes it passive. No follow/sit; fights for owner. Breeds with sweet berries (untamed too) |
| **Beetle** | Roots | Melon Seeds | 33% | Sits but **won't follow**. Breeds with melon slice |
| **Fennec** | Roots | Apple | 33% | Sits, follows, fights for owner. Breeds with fox food (berries) |
| **Ghost** | Ghosts | Glow Berries | 33% | Click cycles sit / follow (places torches) / wander. Sneak-click: glow berries heal, head items or mushrooms become hats, other items it holds. **Owned ghosts force-load their chunk.** Not breedable |
| **Beehemoth** | The Bumblezone | Bee food (`#the_bumblezone:bee_feedable_items`) | Royal jelly bucket/bottle 100%, honey bucket or bee bread 25%, other honey items 10%, rest ~7% | Saddle to ride (flies). Feeding raises friendship; at 1000 it becomes a Queen. Not breedable |
| **Magpie** | Hearth and Harvest | Corn Kernels (hand-fed 20%, thrown on ground 12.5%), or drop a shiny item it steals (33%) | see left | Shiny = gems, ingots, nuggets, ores, armor, tools, enchanted book, glowstone, ender pearl/eye. Rides your shoulder, fetches. Sneak to build trust, sprinting scares it. Cookies kill it. Not breedable |
| **Fungling** (Red/Yellow/Brown Amanita, Wine Cap, Morel) | Mushroom Quest | Dead Bush | 33% | Wander / Stay / Follow with an empty hand, starts on Wander. Doesn't fight. Dead bush also heals and breeds them |
| **Crimson Fungling** | Mushroom Quest | Crimson Roots | 33% | Wander / Stay / Follow with an empty hand, starts on Wander. Fights for its owner. Crimson roots also heal and breed it |
| **Warped Fungling** | Mushroom Quest | Warped Roots | 33% | Wander / Stay / Follow with an empty hand, starts on Wander. Doesn't fight. Warped roots also heal and breed it |
| **Nautilus** | PikaFishing | Pufferfish or Pufferfish Bucket | 33% | Separate mob from the VanillaBackport one. Fights back if hit while untamed. Takes a saddle and nautilus armor; sneak-click for inventory. Breeds with any fish or fish bucket |
| **Zombie Nautilus** | PikaFishing | Pufferfish or Pufferfish Bucket | 33% | Same as the PikaFishing Nautilus. Not breedable |
| **Bog Toad, Crag Ram, Dire Polar Bear, Doom Horse, Dragon Turtle, Frost Sabrecat, Griffin, Hearthshell Snail, Jackalope, Leafcutter Ant, Mossback Treant, Nimbus Ram, Pack Llama, Pegasus, Qilin, Reindeer, Unicorn, War Mammoth, Warhorn Rhino** | Fantasy Mounts | *(mount repeatedly)* | Patience | Each buck-off calms them a bit. Feeding speeds it up, golden apples the most (rotten flesh for the Dire Polar Bear). All breed with golden carrot/apples, most have a second food too |
| **Crystal Stag** | Fantasy Mounts | Amethyst Shard | 25% | Breeds with glow berries / golden carrot / golden apples |
| **Emerald Dragonfly** | Fantasy Mounts | Lily Pad | 30% | Breeds with glow berries / golden carrot / golden apples |
| **Frost Drake** | Fantasy Mounts | Blue Ice | 25% | Breeds with any raw fish / golden carrot / golden apples |
| **Kitsune** | Fantasy Mounts | Sweet Berries or Blossom Berries | 20% | Breeds with raw meat / glow berries / golden carrot / golden apples |
| **Luna Moth** | Fantasy Mounts | Glow Berries | 25% | Breeds with honeycomb / golden carrot / golden apples |
| **Moonwolf** | Fantasy Mounts | Bone | 25% | Breeds with raw meat / golden carrot / golden apples |
| **Phoenix** | Fantasy Mounts | Blaze Rod | 20% | Breeds with glistering melon slice / golden carrot / golden apples |
| **Reef Kraken** | Fantasy Mounts | Tropical Fish | 25% | Breeds with any raw fish / golden carrot / golden apples |
| **Sky Whale** | Fantasy Mounts | Glow Ink Sac | 20% | Breeds with any raw fish / glow berries / golden carrot / golden apples |
| **Tide Narwhal** | Fantasy Mounts | Cod | 25% | Breeds with any raw fish / golden carrot / golden apples |
| **Basilisk** | Fantasy Mounts | 12 Eggs, one at a time | 100% | Fights back if hit. Breeds with raw meat / golden carrot / golden apples |
| **Thunderbird** | Fantasy Mounts | 3 Lightning Rods, one at a time | 100% | Fights back if hit, guards its owner. Breeds with raw meat / golden carrot / golden apples |
| **Giant Spider** | Fantasy Mounts | 5 Spider Eyes, then ride it | Patience | **Take your armor off first.** Hostile: the first eye stops it hunting you, hit it and you start over. You can also skip the eyes and just ride it. Breeds with fermented spider eye / golden carrot / golden apples |
