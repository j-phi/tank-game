# Ricochet Rally

Ricochet Rally is a browser arcade game. Bank shots around cover and face a stronger boss every three levels. Defeat all 15 bosses through level 45 to finish the campaign, then keep playing in endless mode. After each boss, use the Tank Workshop to improve drive speed, add shield, or equip a new ammunition type. After level three, mines appear near cover and rotating rail layouts allow up to three banks per shot.

[Play Ricochet Rally in your browser](https://j-phi.github.io/tank-game/).

For offline play, open [index.html](index.html). Open [requirements/index.html](requirements/index.html) for the Tank Lab concept showcase. Both pages require no build step.

- **Keyboard** — WASD or arrow keys to drive and aim, Space to fire, R to restart.
- **Touch** — Drag the joystick to steer and tap or hold Fire. Open the in-game menu for settings, fullscreen, or restart.
- **Charged weapons** — Hold Fire or Space until the animated muzzle cue reaches Ready, then release to fire at full power. A quick press and release fires the equipped weapon's lighter attack, such as a dart, fan, or seeker.
- **Fullscreen** — Use the expand icon beside Settings or the in-game menu. On iPhone, use Safari’s **Add to Home Screen** and open the game from that icon for play without Safari’s address bar.
- **Controller** — Use the left stick or D-pad to steer and pick workshop upgrades. Fire with A on Xbox, Cross on PlayStation, or the right trigger. Start or Options pauses, resumes, and continues between levels.
- **Between levels** — Press Enter or use the on-screen button to continue. Space stays reserved for shooting. Easy and Medium retry the same level with the upgrades you earned. Insane starts a new run at level one after a loss.
- **Settings** — Choose Easy, Medium, or Insane. Difficulty and base life changes apply at the next level or new game. The gear also opens the visual controls guide and lets you toggle CRT scanlines, corners, phosphor, glow, impact, sound, and aiming guides.

## URL modifiers

Add a `?` after the game URL, then enter a modifier as `name=value`. Use `&` to combine modifiers in any order. This also works offline by adding the same suffix to the address of your local `index.html`.

- [Jump to level 12](https://j-phi.github.io/tank-game/?level=12)
- [Start level 12 with Solar Anvil, two drive upgrades, three shield upgrades, Turbo Treads, and Aegis](https://j-phi.github.io/tank-game/?level=12&gun=solar-anvil&speed=2&shield=3&powerup=turbo,aegis)
- [Play level 6 as Trishot with its Triple Cannon](https://j-phi.github.io/tank-game/?level=6&boss=trishot)
- [Start an endless-mode level as Faultline with Mirror Crown](https://j-phi.github.io/tank-game/?level=48&boss=faultline&gun=mirror-crown)
- [Preview the campaign victory animation](https://j-phi.github.io/tank-game/?preview=win)

| Modifier | Accepted values and effect |
| --- | --- |
| `level` | A whole number from 1 to 9,007,199,254,740,991. The [level list](#levels) shows which levels have bosses, workshop unlocks, and new arena features. |
| `gun` | Any name or ID in the [weapon list](#weapons). The gun is equipped from the first round of the run, regardless of its usual workshop unlock. |
| `speed` | A starting drive upgrade rank from 0 to 15. Each rank makes the tank 12% faster than the previous rank. Rank 2 is about 25% faster than stock. |
| `shield` | A starting shield upgrade rank from 0 to 15. Each rank adds one point to current and maximum starting hull. |
| `powerup` | Any key in the [power-up list](#power-ups). Use a comma-separated list or repeat the modifier, as in `?powerup=turbo&powerup=aegis`. Duplicate power-ups apply once per round. |
| `boss` | Any name or ID in the [playable boss list](#playable-bosses). Selects your tank chassis and default gun. Add `gun` to override the gun. |
| `preview` | `win` opens the campaign victory screen directly. It takes precedence over all other modifiers. **Back to title** closes the preview. |

Use lowercase modifier names. Weapon and boss values are case-insensitive. For names with spaces, use hyphens as shown in the tables or encode each space as `%20`.

A valid modifier starts play immediately at the requested level, or at level 1 if you omit `level`. Unknown modifiers and invalid values are ignored. If there are no valid modifiers, the game opens at the title screen. Difficulty and base hull come from **Settings**, and URL options leave saved settings alone.

### Upgrades and retries

Drive speed, shield, and ammunition type are the three upgrade choices. Gun choice determines reload, damage, shot speed, shots per volley, and special effects. The workshop opens after each boss win and lets you install one upgrade. Its normal caps are four drive upgrades and eight shield upgrades. Higher URL ranks work, and the corresponding workshop choice appears maxed out.

URL power-ups reapply at the start of every round, including retries. Easy and Medium retry the same level with your current build. **Restart**, or retrying after a loss on Insane, starts level 1 with the opening URL loadout. Reload the URL to return to its specified level and original loadout. Open the game URL without modifiers for a normal run.

### Levels

Bosses appear every third level. Trishot opens at level 3. Within each later band, boss order is shuffled without repeats. A direct level jump gives you the encounter for that level with the starting tank or the build you specify in the URL.

| Regular levels | Boss level | Workshop ammunition after the boss |
| --- | --- | --- |
| 1–2 | 3 | Tier 1 |
| 4–5 | 6 | Tier 2 |
| 7–8 | 9 | Tier 3 |
| 10–11 | 12 | Tier 4 |
| 13–14 | 15 | Tier 5 |
| 16–17 | 18 | Tier 6 |
| 19–20 | 21 | Tier 7 |
| 22–23 | 24 | Tier 7 |
| 25–26 | 27 | Tier 7 |
| 28–29 | 30 | Tier 7 |
| 31–32 | 33 | Tier 7 |
| 34–35 | 36 | Tier 7 |
| 37–38 | 39 | Tier 7 |
| 40–41 | 42 | Tier 7 |
| 43–44 | 45, campaign finale | Tier 7 |
| 46 onward, except multiples of 3 | 48, 51, 54, and every third level thereafter | Tier 7 |

Level 4 introduces generated arenas, mines, and layouts that allow up to three rail bounces. Level 7 adds a splitter rail behind a breakable wooden gate, level 9 adds volatile walls, and level 11 adds angled cover. Winning the level 45 fight plays the campaign finale. Continue through the workshop to level 46 for endless play, where boss lineups cycle in new 45-level series and opponents keep scaling. Use `?level=45` to play the final battle and `?preview=win` to see the animation directly.

### Weapons

Each row gives both accepted values for `gun`. In normal progression, the workshop previews the five guns in the unlocked tier. Hover or focus a card to preview it, then select it to install. Charged guns fire their lighter shot on a quick release and their full shot when released after **Ready**.

| Tier | Weapon | Name for the URL | ID alias | Firing pattern |
| --- | --- | --- | --- | --- |
| 0 | Field Cannon | `field-cannon` | `field` | Standard single shell |
| 1 | Needle Driver | `needle-driver` | `needle` | Rapid darts with a short chain jump |
| 1 | Scattergun | `scattergun` | `scatter` | Three short-range explosive shells |
| 1 | Siege Slug | `siege-slug` | `slug` | Slow proximity blast that breaks wood |
| 1 | Tracker | `tracker` | `tracker` | Short-range homing shot |
| 1 | Rail Jack | `rail-jack` | `railjack` | Two light shards after a bank |
| 2 | Pulse Repeater | `pulse-repeater` | `pulse` | Faster fire with shorter reach |
| 2 | Trident | `trident` | `trident` | Three widely spaced shots |
| 2 | Nova Mortar | `nova-mortar` | `nova` | Slow orb with a wider blast |
| 2 | Wasp Pair | `wasp-pair` | `wasp` | Two light piercing seekers |
| 2 | Bumper | `bumper` | `bumper` | Bonus damage on the first two banks |
| 3 | Cycler | `cycler` | `cycler` | Fast, full-strength short-range bolts |
| 3 | Shredder | `shredder` | `shredder` | Five shots across a wide lane |
| 3 | Quake Orb | `quake-orb` | `quake` | Heavy orb with a broad shockwave |
| 3 | Hunter | `hunter` | `hunter` | Stronger seeker with longer lock-on |
| 3 | Switchblade | `switchblade` | `switchblade` | Two shards that retain a bank bonus |
| 4 | Overclock | `overclock` | `overclock` | Very rapid short-range fire |
| 4 | Flak Curtain | `flak-curtain` | `flak` | Seven pellets in a wide corridor |
| 4 | Sunburst | `sunburst` | `sunburst` | Charged proximity blast with a wide radius |
| 4 | Oracle Swarm | `oracle-swarm` | `oracle` | Three independently guided seekers |
| 4 | Pinball Engine | `pinball-engine` | `pinball` | Bonus damage on each of the first three banks |
| 5 | Arc Stapler | `arc-stapler` | `arc` | Chains to one nearby exposed tank |
| 5 | Ripple Volley | `ripple-volley` | `ripple` | Five shells with a staggered fan |
| 5 | Breach Charge | `breach-charge` | `breach` | Heavy direct hit that damages wood and stone |
| 5 | Latch Seeker | `latch-seeker` | `latch` | Guided shell that detonates on a close pass |
| 5 | Corner Drill | `corner-drill` | `drill` | Banks before breaching wood or stone |
| 6 | Phase Lance | `phase-lance` | `phase` | Charged shell that pierces the first tank |
| 6 | Crosswind | `crosswind` | `crosswind` | Five forward shots and one rear shot |
| 6 | Kiln Breaker | `kiln-breaker` | `kiln` | Charged shot with wall-breaking splash |
| 6 | Counterturn | `counterturn` | `counterturn` | Locks onto a target after banking |
| 6 | Lattice Driver | `lattice-driver` | `lattice` | Three shards with individual bank bonuses |
| 7 | Ion Loom | `ion-loom` | `ion-loom` | Charged dart that chains up to twice |
| 7 | Starfall Array | `starfall-array` | `starfall` | Charged fan of five explosive shells |
| 7 | Solar Anvil | `solar-anvil` | `solar-anvil` | Charged siege orb with a wall-breaking shockwave |
| 7 | Prism Wasp | `prism-wasp` | `prism-wasp` | Two charged, piercing seekers |
| 7 | Mirror Crown | `mirror-crown` | `mirror-crown` | Charged shot that banks into five shards |

### Power-ups

| `powerup` value | Pickup | Effect |
| --- | --- | --- |
| `repair` | Repair | Restores one hull point. At full hull, adds one point to both current and maximum hull for the round. |
| `overdrive` | Overdrive | Shortens reload and charge time for 7 seconds. |
| `turbo` | Turbo Treads | Increases drive speed by 26% for 7 seconds. |
| `aegis` | Aegis | Absorbs up to one point of damage. |
| `rail` | Rail Charge | For 10 seconds, fired shots gain 0.75 damage if they bank. |
| `jam` | Shell Jammer | Slows incoming shells near your tank for 8 seconds. |
| `prototype` | Prototype Crate | Lends a gun one or two tiers above the equipped gun for 13 seconds. The URL gives it to you immediately. In normal play, it only drops at low player hull. |

### Playable bosses

Use either value in the table with `boss`. Your tank takes on that boss's appearance and size and uses normal player controls. The starting gun usually comes from the boss's weapon class, with its tier selected from the starting level and the saved difficulty. Trishot, Furnace, and Faultline have fixed starting guns. The opposing encounter still follows the level schedule.

| Boss | Name for the URL | ID alias | Rival boss levels | Default weapon or class |
| --- | --- | --- | --- | --- |
| Trishot | `trishot` | `triple` | 3 | Triple Cannon |
| Ironclad | `ironclad` | `armor` | 6, 9, 12, or 15 | Area damage |
| Scorpion | `scorpion` | `claws` | 6, 9, 12, or 15 | Guidance |
| Dart Runner | `dart-runner` | `dart` | 6, 9, 12, or 15 | Suppression |
| Longshot | `longshot` | `lance` | 6, 9, 12, or 15 | Guidance with faster shots |
| Bastion | `bastion` | `siege` | 18, 21, 24, 27, or 30 | Ricochet |
| Warden | `warden` | `warden` | 18, 21, 24, 27, or 30 | Spread |
| Crossjaw | `crossjaw` | `jaw` | 18, 21, 24, 27, or 30 | Spread |
| Bulwark | `bulwark` | `bulwark` | 18, 21, 24, 27, or 30 | Area damage and two extra starting hull points |
| Mitosis | `mitosis` | `mitosis` | 18, 21, 24, 27, or 30 | Suppression |
| Mirrorback | `mirrorback` | `mirror` | 33, 36, 39, 42, or 45 | Ricochet |
| Furnace | `furnace` | `furnace` | 33, 36, 39, 42, or 45 | Breach Charge |
| Aegis Prime | `aegis-prime` | `aegis` | 33, 36, 39, 42, or 45 | Guidance |
| Blitz Engine | `blitz-engine` | `blitz` | 33, 36, 39, 42, or 45 | Suppression |
| Faultline | `faultline` | `fault` | 33, 36, 39, 42, or 45 | Kiln Breaker |

Aegis Prime raises a shield at half hull, and Blitz Engine boosts movement and firing at half hull. Mitosis splits into two smaller tanks on its third shot hit when fought as a rival.

## Admin playground

From a local checkout, run `node admin-server.mjs`. Open the loopback address printed in the terminal and sign in with the displayed username and password. The launcher generates new credentials each time it starts.

Open **Playground** to equip either side, set upgrade ranks, and choose a rival squad or boss at any difficulty. Roll an arena or draw walls, rails, mines, and spawn points. **Play test** runs the arena, **R** replays the same setup, and **Return to game** restores your campaign. The public game and the offline HTML file open without playground controls.

## Weapon design notes

The ten concepts in tiers 5–6 were selected from twenty. The other ten concepts are:

| Concept | Advantage |
| --- | --- |
| Afterimage | Leaves a delayed second shot along the same lane |
| Streak Mine | Drops a stationary charge at the end of its flight |
| Frost Dart | Slows the target’s next turn |
| Hookshot | Pulls a struck tank a short distance |
| Screen Shredder | Spreads a cloud of close-range fragments |
| Halo Burst | Rings the tank with outward shots |
| Compass Round | Turns toward the closest wall gap mid-flight |
| Shatter Wake | Leaves damaging fragments along a banked path |
| Drill Swarm | Sends several short-range breaching charges |
| Ghost Marker | Tags an opponent to amplify a follow-up shot |

Easy gives the player extra hull and caps rival squads at two. Medium caps them at three. Insane has tougher, faster rivals with shorter warnings and adds a fourth squad member from level 7. Some rivals chase, others set up bank shots, and later squads flank. Across all three difficulties, advancing rivals react sooner, lead moving targets, and can find two-bank shots.

When fighting Mitosis, move during the opening after the split, then use the gaps between the clones' bursts.

Steel holds up under fire, wood splinters under sustained fire, and stone takes specialized ammunition such as Breach Charge, a banked Corner Drill, or Kiln Breaker. Marked volatile walls detonate on their third projectile hit.
