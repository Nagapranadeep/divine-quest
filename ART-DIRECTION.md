# Character artwork specifications

Built-in image generation supplies the final complete character illustrations. Naga uses the young man's photo likeness with light stubble. Samanvitha uses the face, loose wavy hair, and expedition design of the latest olive-jacket character reference, as explicitly requested. Both share that reference's realistic adventure style. Personal photographs are reference inputs and are not distributed. Portraits are cropped from the same final character texture used in the game.

Current production wardrobe: eight complete figures per hero, generated in a two-column, four-row sheet and isolated by connected components. The rig texture is one column of eight outfits, each in a 256 by 320 cell with foot baseline 308. Outfits: city, rain, field, camp, dive, stealth, winter, ritual. The compatibility wardrobe atlas repeats these final figures; it cannot substitute older faces.

Continuous animation uses ten clipped parts from the same native illustration, joint rotations, two-bone leg positioning, and eased state transitions. Independently rendered limbs prevent stretched cloth triangles between arms and torsos. Canvas 2D rendering works without WebGL. Gameplay and cutscenes share the same rig and faces. Props attach to the animated hands. Performances include umbrella holding, map reading, pointing, kneeling, seated gestures, swimming, bowing, protection, and escape.

Ordinary opponents use the new four-row human army atlas: olive scout, navy heavy infantry, combat diver, and charcoal elite. Each row has ready, walking contacts, and action. Named mythological bosses and Nandi retain their story-specific designs.

Current environments: twelve standalone landscape plates packed from three generated four-panel atlases. Settlements: city, village, jungle, home. Wilderness: camp, ocean, mountain, cave. Mythic: temple, outpost, sanctum, abyss. Chapters select explicit locations rather than recoloring the same forest. Rain, snow, bubbles, fireflies, and terrain palettes supplement the plates.

Cutscenes are real-time staged body animation with captions; facial lip synchronization and recorded movie sequences are not implemented. The following older sheet specifications document retained supporting assets; they no longer drive the protagonists' animation or facial design.

## Retained legacy hero motion sheets

Transparent four-column, three-row atlases, complete head-to-boots figures inside every padded cell, consistent physical scale. Realistic cinematic adventure illustration, natural adult proportions around 7.5 heads tall. No chibi proportions, enlarged heads, motion blur, cropped limbs, labels, or backgrounds. Consistent right-facing side-on three-quarter camera.

Rows one and two: eight gait poses, right contact, compression, passing, push-off, left contact, compression, passing, push-off. Row three: idle, ascending jump, tucked apex, compressed landing. Natural opposite arm swing and free hands.

- Naga: preserve the referenced man's face, thick wavy hair, short beard, and skin tone. Charcoal jacket, ivory shirt, brown cargo trousers, boots, crossbody bag.
- Samanvitha: preserve the referenced woman's face, hair, and skin tone. Olive jacket, rust scarf, ivory shirt, cargo trousers, boots, compact pack.

Production packing discards isolated neighboring-cell pixels and aligns connected characters on padded, shared foot baselines.

## Enemy motion

Transparent four-by-four sheet. Complete left-facing figures: masked navy-clad Cortex guard with three steps and baton attack; turquoise-cracked stone sentinel with three steps and fist attack; pale Nandi with gold bells, three steps and charge; burgundy-coated Rishi with idle, step, cast, and stagger. Keep all horns, feet, weapons, and tails within cells.

## Named bosses

Transparent four-column, two-row complete-body sheet. Top row: Andhaka in dark armor, gold-armored Akshay, violet illusion caster Indrajit, black-gold crowned Ravana. Bottom row: horned Asmodeus, violet-robed Lilith, regal Yama, axe-bearing Parshurama. Realistic painterly textures, distinctive silhouettes, left-facing combat stances, generous margins.

## Mythological portraits

Transparent four-by-four complete head-and-shoulders sheet. Row one: Shiva, Vishnu, Brahma, Parshurama. Row two: Agni, Varuna, Yama, Vishwakarma. Row three: Shakti, Rama, Ravana, Andhaka. Row four: Akshay, Indrajit, Lilith, Asmodeus. Respectful cinematic Indian mythological fantasy art, complete faces, no text or overlap. Rama's game dialogue uses Naga's portrait to match the identical-double description.

## Supporting portraits

Transparent four-column, two-row sheet. Top row: kind mother in a maroon sari, newspaper editor with glasses, elderly temple stranger in a shawl, Sri Lankan village chief. Bottom row: white-bearded saffron-robed sage, protective golden cobra, dignified pale Nandi with bells, collective memorial portrait of six expedition researchers. Original character designs; no personal reference identities beyond the two protagonists.

Every dialogue portrait is exported separately and displayed with containment rather than sheet-position offsets.

