# Mirrorbound

Mirrorbound is a single-player puzzle platformer built around two travelers who share one set of controls. In Mirror Step they move in opposite directions. To reach the same exit, the player must decide when to move together, when to hold one traveler in place, and how to use the terrain and its mechanisms.

## Play

[Play in your browser](https://lizhuolun22206-sketch.github.io/mirrorbound/) · [Watch the gameplay demo](https://lizhuolun22206-sketch.github.io/mirrorbound/demo.mp4) · [Download the source bundle](mirrorbound-source.zip)

Progress and audio settings are saved in the browser. Use the keyboard or the on-screen touch controls.

## Run locally

Clone the repository or extract the source bundle. Serve the project folder with any static server, for example:

```sh
python -m http.server --bind 127.0.0.1 8000
```

Open `http://127.0.0.1:8000/`. The game runs directly in the browser.

## Mechanics

- Thirteen levels introduce mirrored movement, independent jumps, pressure plates and gates, passages, and ordered mechanisms.
- The controls panel shows the actions available in each level. Touch controls appear on touch devices.
- Short introductions explain new mechanisms. The optional hint panel replays a route through the current level.

## Implementation

Canvas renders the 13 platforming levels. Shared movement, collision, and puzzle rules interpret each level’s data.

- [`index.html`](index.html) and [`interface.css`](interface.css) contain the screens and controls.
- [`game.js`](game.js) contains the game rules, rendering, and saved progress.
- [`assets/images/`](assets/images/) contains character art and scenery. [`assets/fonts/`](assets/fonts/) contains the display fonts and their license files.

## Credits

- Menu music: Claude Debussy, *Clair de lune*, performed by Laurens Goedhart. [Recording](https://commons.wikimedia.org/wiki/File:Clair_de_lune_(Claude_Debussy)_Suite_bergamasque.ogg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- Gameplay music: Kevin MacLeod, *Laid Back Guitars*. [Recording](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100181), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- AI tools assisted with implementation, visual assets, and demo production.
- Display type: [New Rocker](https://github.com/google/fonts/tree/main/ofl/newrocker), distributed under the [SIL Open Font License](assets/fonts/NewRocker-OFL.txt).
- The title artwork was generated with ImageGen from a brief for sharp, fractured gold lettering.
- The page backgrounds were made with ImageGen as relief prints in wine, coral, and lilac, with a refracting prism above and moths among mirror fragments below.
