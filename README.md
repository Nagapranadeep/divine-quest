# Divine Quest — The Blue Linga

A twelve-chapter browser adventure starring **Naga and Samanvitha**, adapted from the supplied *Enigma of the Divine Quest* story. An original implementation inspired by the side-scrolling exploration of [GEN63](https://kudouetachi.github.io/Gen63/).

## Play

Open `index.html` through any static web server, or visit the GitHub Pages deployment. No build step, backend, API key, or dependencies are needed.

```sh
python -m http.server 8000
```

Move with A/D or arrows, hold Space/W/↑ to jump, E/Enter to interact, Q to switch characters, Escape to pause, and J for the journal. Touch controls are available on mobile. Recover three memory shards per chapter and interact with the shrine at the far right. Lanterns provide retry checkpoints.

Naga moves faster; Samanvitha jumps higher. Chapters include dialogue choices, chapter saves, a field journal, animated layered environments, joint-animated characters, weather, optional synthesized audio, and changing clothes for rain, diving, camp, mountains, and temple scenes.

## Story and art

The twelve playable chapters cover the Blue Linga mystery through a complete shared ending. This adaptation changes the betrayal arc so Samanvitha survives and remains a playable partner. It adds an umbrella scene, river crossing, campfire confession, and riverside epilogue. Later mythology from the longer supplied manuscript is outside this game's twelve-chapter arc.

Character likeness artwork was generated with the built-in image generation tool using the user's supplied couple photograph as a reference. Original personal photographs and video are not included in this public repository. The generated likeness sheet is in `assets/couple.webp`; the supporting cast is in `assets/cast.webp`. Character animation uses a canvas body rig with likeness crops from the sheet. Environment art is in `assets/temple.webp`.

Google Fonts are optional; local serif and sans-serif fallbacks are provided. Progress is stored locally in your browser, not on a server. Sound starts muted and requires a click to enable.

## Deployment

GitHub Pages serves the repository root from `main`. All asset URLs are relative and support project subpaths.

## Files

- `index.html` — menu, game frame, accessible controls and dialogue
- `style.css` — responsive cinematic interface, reduced-motion handling
- `story.js` — all twelve chapters, choices, and journal entries
- `game.js` — fixed-step physics, animation, rendering, audio, and persistence
- `assets/` — generated game art

Mythological events are fictionalized for the adventure.
