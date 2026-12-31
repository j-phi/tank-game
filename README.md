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

### URL shortcuts

Add `?level=12` to the game URL to jump straight into level 12 at your current difficulty. Replace `12` with the level you want, including levels in endless mode. Combine options with `&`, such as `?level=12&gun=solar-anvil&speed=2&shield=3&powerup=turbo,aegis`.

| Option | Values |
| --- | --- |
| `level` | A positive whole number. Defaults to level 1 when another valid option is present. |
| `gun` | A workshop weapon name with hyphens in place of spaces, such as `solar-anvil`, `mirror-crown`, or `field-cannon`. Internal weapon IDs also work. |
| `speed`, `shield` | Starting upgrade ranks from 0–15. Each speed rank adds 12% to drive speed, and each shield rank adds 1 hull point. |
| `powerup` | `repair`, `overdrive`, `turbo`, `aegis`, `rail`, `jam`, or `prototype`. Separate multiple power-ups with commas. They activate at the start of each round and follow their normal duration. |
| `boss` | `trishot`, `ironclad`, `scorpion`, `bastion`, `warden`, `dart-runner`, `longshot`, `crossjaw`, `bulwark`, `mitosis`, `mirrorback`, `furnace`, `aegis-prime`, `blitz-engine`, or `faultline`. You drive the boss chassis and get its default gun unless you pass `gun`. Mitosis splits only as a rival. |

The URL configures this run without changing your saved settings. Workshop upgrades earned during the run carry forward as usual.

To preview the victory screen, add `?preview=win` to the game URL. The preview returns to the title screen.

## Admin playground

From a local checkout, run `node admin-server.mjs`. Open the loopback address printed in the terminal and sign in with the displayed username and password. The launcher generates new credentials each time it starts.

Open **Playground** to equip either side, set upgrade ranks, and choose a rival squad or boss at any difficulty. Roll an arena or draw walls, rails, mines, and spawn points. **Play test** runs the arena, **R** replays the same setup, and **Return to game** restores your campaign. The public game and the offline HTML file open without playground controls.

## Workshop ammunition

Each tier offers one gun for each combat advantage. The first seven bosses unlock tiers 1–7. Later bosses keep offering tier 7 guns and tank upgrades. Hover over or focus an icon card to preview it, then select it to install. The preview compares each gun with your equipped weapon. Each drive upgrade makes the tank 12% faster than its current speed.

| Advantage | Tier 1 | Tier 2 | Tier 3 | Tier 4 | Tier 5 | Tier 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Suppression | Needle Driver sends a short arc to one nearby tank | Pulse Repeater trades range for cadence | Cycler fires stronger short-range bolts | Overclock fires fastest at short range | Arc Stapler chains farther and hits harder | Phase Lance pierces the first target |
| Spread | Scattergun fires three small explosive shells | Trident fires a wider, heavier trio | Shredder covers a lane with five shells | Flak Curtain fills a short corridor with seven | Ripple Volley fans out at staggered speeds | Crosswind sends a sixth shot backward |
| Area damage | Siege Slug bursts on near misses and breaks wood | Nova Mortar trades speed for a wider blast | Quake Orb hits harder across a broad radius | Sunburst has a wide proximity blast | Breach Charge damages stone cover | Kiln Breaker damages multiple exposed walls |
| Guidance | Tracker acquires visible tanks close by | Wasp Pair launches two light piercing seekers | Hunter reaches farther and hits harder | Oracle Swarm launches three long-range seekers | Latch Seeker detonates on a close pass | Counterturn locks on after banking |
| Ricochet | Rail Jack splits into two light shards on a bank | Bumper stacks damage over two banks | Switchblade fires two faster, stronger shards | Pinball Engine gains damage on all three banks | Corner Drill can break stone after banking | Lattice Driver splits into three banked shards |

Tier 7 adds **Ion Loom** (two chain jumps), **Starfall Array** (five staggered explosive shots), **Solar Anvil** (a wall-breaking shockwave), **Prism Wasp** (two piercing seekers), and **Mirror Crown** (five ricochet shards). Admins can try them directly in the Playground.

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

Trishot opens every run. The other fourteen bosses are shuffled within increasingly difficult groups. Mitosis splits into two smaller tanks on its third shot hit. Move during the opening after the split, then use the gaps between their bursts. Aegis Prime raises a shield at half hull, and Blitz Engine goes into overdrive.

From level 4, arenas mix mirrored and rotated cover patterns with angled and curved rails. Steel holds up under fire, wood splinters under sustained fire, and stone takes specialized ammunition such as Breach Charge, a banked Corner Drill, or Kiln Breaker. Later arenas add wooden panels that expose a splitter rail when broken, and marked volatile walls that detonate on their third projectile hit.

Repair restores one hull point. At full hull it adds one to both current and maximum hull for that level. Alongside Repair and Overdrive, arenas drop Turbo Treads, Aegis, Rail Charge, Shell Jammer, and Prototype Crates. A Prototype Crate only drops at low player hull and lends a gun one or two tiers above the equipped weapon for 13 seconds.
