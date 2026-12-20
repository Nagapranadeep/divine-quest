# Divine Quest — The Blue Linga

[Play on Vercel](https://divine-quest.vercel.app/)

A 26-chapter browser adventure starring Naga and Samanvitha, adapted from the supplied three-part Enigma of the Divine Quest manuscript. The responsive platform exploration takes inspiration from GEN63 (https://kudouetachi.github.io/Gen63/). This is an original implementation.

## Controls

Move with A/D or arrows, hold Space/W/up to jump or swim, hold F to attack, Shift to dodge, Q to switch heroes, E/Enter to interact, R for a special, and J for the journal. Phone buttons provide the same actions. Naga uses melee weapons available at that point in the story; Samanvitha fires ranged crystal pulses and jumps higher. Energy regenerates. Nandi assist unlocks after his trial; the Chakra unlocks after the Astral Citadel.

## Missions and combat

Investigation, villager and prisoner rescues, rebuilt crossings, swimming with air management, three camp-defense waves, ordered runes, hero-specific elemental seals, shield conduits, and boss encounters replace repeated generic shard collection. Complete the displayed objective before using the blue exit. Orange enemy warnings announce attacks; dodge and counter during recovery.

Boss encounters include Nandi's nonlethal peace trial, Rishi, Asmodeus, Rama's corruption, Andhaka, Akshay, Indrajit, and Ravana. Mechanics include charges, recovery windows, spell spreads, breakable shields, and fading doubles. Named bosses have distinct designs.

## Full manuscript cast

The journal lists 27 named figures or distinct speaking roles: Naga, Samanvitha, Rambabu, Rishi, Nandi, Shiva, Vishnu, Brahma, Parshurama, Agni, Varuna, Yama, Vishwakarma, Shakti, Rama, Ravana, Andhaka, Akshay, Indrajit, Lilith, Asmodeus, Naga's mother, the editor, the stranger, village chief, the sage, and the protective serpent. The six unnamed archaeologists appear collectively in a record and memorial portrait. Supporting factions and creatures are represented through records, rescues, and encounters.

This is a condensed adaptation, not a word-for-word reproduction of every manuscript chapter. Naga replaces Raghava; Samanvitha replaces Hansika and survives as a playable partner. Nandi/Nandhi are one guardian. The unnamed double is consolidated with Rama. Conflicting Chakra origins are presented as different tales, and Rama's ending is resolved through redemption. Mythology is fictionalized for the adventure.

## Realistic animation and portraits

The hero atlases use the latest user-supplied couple photograph as a likeness reference. Each contains eight walking poses plus idle, ascent, apex, and landing, with natural adult proportions and a shared padded foot baseline. Motion uses speed-dependent gait, blended transitions, independent companion movement, landing compression, and attack/dodge effects.

Dialogue displays individual portrait images with object-fit containment. It no longer positions oversized sheets inside narrow background boxes, fixing the half-face crop. Original personal photographs and video are not published. Artwork was generated with the built-in image-generation tool; see ART-DIRECTION.md.

## Run and deploy

Serve this folder with python -m http.server 8000. No build step, backend, API keys, or dependencies are required. Vercel imports Nagapranadeep/divine-quest, deploys main, and serves the repository root using the Other preset. GitHub Pages is disabled at the user's request. Progress remains in browser local storage and existing chapter saves are preserved.

## Code

- story.js / saga.js: dialogue, adaptation, and cast audit
- missions.js: objectives, combat, enemies, bosses, and abilities
- actors.js: hero animation and equipment rendering
- game.js: fixed-step platform physics, input, camera, audio, UI, and persistence
- style.css / index.html: responsive interface and touch controls
- assets/: production portraits and sprite atlases

Validation checks combat damage, cooldowns, retaliation, dodge protection, shields, peace seals, puzzles, elemental seals, rebuilt bridges, oxygen, defense waves, all chapter objective locations, portrait containment, and phone layouts. Phone checks use browser emulation rather than physical hardware.
