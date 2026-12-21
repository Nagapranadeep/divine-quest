# Divine Quest — The Blue Linga

[Play on Vercel](https://divine-quest.vercel.app/)

A 26-chapter browser adventure starring Naga and Samanvitha, adapted from the supplied three-part Enigma of the Divine Quest manuscript. The responsive platform exploration takes inspiration from GEN63 (https://kudouetachi.github.io/Gen63/). This is an original implementation.

## Controls

Move with A/D or arrows, hold Space/W/up to jump or swim, hold F to attack, Shift to dodge, Q to switch heroes, E/Enter to interact, R for a special, and J for the journal. Phone buttons provide the same actions. Naga uses melee weapons available at that point in the story; Samanvitha fires ranged crystal pulses and jumps higher. Energy regenerates. Nandi assist unlocks after his trial; the Chakra ability requires physically collecting the forged Chakra.

## Missions and combat

Investigation, villager and prisoner rescues, rebuilt crossings, swimming with air management, three camp-defense waves, ordered runes, hero-specific elemental seals, shield conduits, and boss encounters replace repeated generic shard collection. Complete the displayed objective before using the blue exit. Orange enemy warnings announce attacks; dodge and counter during recovery.

Boss encounters include Nandi's nonlethal peace trial, Rishi, Asmodeus, Rama's corruption, Andhaka, Akshay, Indrajit, and Ravana. Mechanics include charges, recovery windows, spell spreads, breakable shields, and fading doubles. Named bosses have distinct designs.

## Full manuscript cast

The journal lists 27 named figures or distinct speaking roles: Naga, Samanvitha, Rambabu, Rishi, Nandi, Shiva, Vishnu, Brahma, Parshurama, Agni, Varuna, Yama, Vishwakarma, Shakti, Rama, Ravana, Andhaka, Akshay, Indrajit, Lilith, Asmodeus, Naga's mother, the editor, the stranger, village chief, the sage, and the protective serpent. The six unnamed archaeologists appear collectively in a record and memorial portrait. Supporting factions and creatures are represented through records, rescues, and encounters.

This is a condensed adaptation, not a word-for-word reproduction of every manuscript chapter. Naga replaces Raghava; Samanvitha replaces Hansika and survives as a playable partner. Nandi/Nandhi are one guardian. The unnamed double is consolidated with Rama. Conflicting Chakra origins are presented as different tales, and Rama's ending is resolved through redemption. Mythology is fictionalized for the adventure.

## Realistic animation and portraits

Naga's youthful facial likeness comes from the supplied photograph. Both heroes share the realistic expedition design style from the olive-jacket reference; Samanvitha now uses that reference's face and loose wavy hair as explicitly requested. Each hero has eight actual outfits: city, rain, field, camp, dive, stealth, winter, and ritual. Gameplay, title characters, portraits, and cutscenes use the same final artwork. Personal photographs and video are not distributed.

Walking uses eight complete, illustrated body frames per hero and outfit. Jumping, guarding, map reading, conversation, kneeling, sitting, and weapon attacks use intact poses. No hand, leg, face, or weapon is cut up and rotated separately. Each weapon strike uses a drawn grip. Attack input buffers into the next combo, jump input has forgiving timing, and completed tasks restore health. The partner follows the leader’s recorded route and jump arc. Falls and deaths return both heroes to the latest safe platform, preserving current task progress.

Cutscene performances include holding the umbrella, reading a map, pointing, reaching, sitting around the fire, kneeling at repairs, swimming, bowing, protecting a partner, and walking or escaping together. Maps and melee weapons are drawn into their complete poses. Ordinary enemies are human army scouts, heavy infantry, combat divers, and elite troops; named mythological guardians and bosses retain their story roles.

Twelve illustrated locations replace the repeated jungle backdrop: old-town temple street, flooded village, jungle crossing, riverside home, expedition camp, submerged sanctuary, mountain, serpent archive, guardian court, Cortex outpost, inner sanctum, and abyss. Chapters choose their setting and clothing together; weather and platform palettes follow the location. Cutscene staging leaves feet above the captions.

Combat has anticipation, a single damage contact, recovery, three-hit combos, cancellable dodges, hit reactions, and velocity-based knockback. In-engine cutscenes stage both heroes with camera movement, body acting, props, and timed captions. Skipping preserves story choices. Rescue, bridge, camp, conduit, peaceful guardian, and rewind beats follow the actual mission state; the final rewind changes the world once.

## Run and deploy

Serve this folder with python -m http.server 8000. No build step, backend, API keys, or dependencies are required. Vercel imports Nagapranadeep/divine-quest, deploys main, and serves the repository root using the Other preset. GitHub Pages is disabled at the user's request. Progress remains in browser local storage and existing chapter saves are preserved.

## Code

- story.js / saga.js: dialogue, adaptation, and cast audit
- missions.js: objectives, combat, enemies, bosses, and abilities
- actors.js: hero animation and equipment rendering
- wardrobe.js: complete character poses and chapter outfits
- rig.js / rig-parts.js: continuous joints, poses, and articulated texture rendering
- acting.js: character performances and hand-attached props
- army.js: human military enemy presentation
- locations.js: chapter environments and weather
- quest-flow.js: contextual objective props, repair visuals, and next-objective directions
- combat.js: timed contacts, combos, knockback, and rewind
- cinematics.js / story-sync.js: staged cutscenes and objective-linked story timing
- game.js: fixed-step platform physics, input, camera, audio, UI, and persistence
- style.css / index.html: responsive interface and touch controls
- assets/: production portraits and sprite atlases

Validation checks combat damage, cooldowns, retaliation, dodge protection, shields, peace seals, puzzles, elemental seals, rebuilt bridges, oxygen, defense waves, all chapter objective locations, portrait containment, and phone layouts. Phone checks use browser emulation rather than physical hardware.


## Clues and equipment

Weapons are earned and collected with E; chapter entry does not grant them. Rambabu’s note and a crate pressure plate unlock the field staff. A far sea inscription unlocks the fragment cache; the archive pattern and six elemental seals release the Trishul. The sage’s verse and three offerings lead to Parshurama’s axe. The captive’s testimony identifies Asmodeus’s three crystal wards; breaking them and defeating him releases Demonbane. Vishwakarma’s plan, Demonbane, and ordered forge seals produce the Chakra. The journal records clues, requirements, collected weapons, and the equipped weapon. Earlier completed saves migrate their earned equipment.

Additional tasks include holding a bridge winch, gathering wood before camp-defense waves, charging an archive lens with Samanvitha, breaking an outpost generator with Naga, and avoiding telegraphed rocks and flame vents. Elemental seals produce animated fire, water, wind, and earth effects after their actual activation. Dialogue waits for the player by default; optional Auto mode advances captions.

## Clear directions and story locks

A persistent Next step panel and NEXT world marker share the same target. The panel explains left/right, above/below, which hero to use, the required button and action. Tasks & clues opens the current required checklist, and the journal keeps full decoded clue directions. Follow-up story beats wait for the chapter tasks and preparation; boss confrontation beats require their setup tasks and wards first. Chapter completion checks every mission requirement and collected quest weapon, even if the completion function is called directly. Pending chapter dialogue or choices play before the exit can advance.
