# Notes for Claude

This repository is the public copy of the game "Last train". The owner also keeps the game as a private Claude artifact, also titled "Last train", and wants the two kept identical.

## How changes are made

- `index.html` is the whole game and the only source. There is no build step. Edit it directly.
- After every change, update both places in the same turn:
  1. the "Last train" artifact, with the new `index.html`;
  2. this repository, by committing and pushing `index.html` to `main` and to `gh-pages`, keeping both branches on the same commit.
- The public page is https://hans2014-code.github.io/last-train/ and updates a minute or two after a push. Open it afterwards to check that the game loads.
- If the artifact and this file ever differ, ask the owner which one is newer before overwriting either.

## Things to keep

- The game opens on a full-page home screen. Play leads to the floor choice, and choosing a floor starts the game. Settings has a Home button during play. The floor choice is drawn as a train line with 5 stops per row; the CSS relies on that fixed 5, so change both together.
- Players' progress is saved in the browser under the key `lost-in-the-hedges`. Do not rename it, or saved progress is lost.
- Rules live between the comments `/* ---------- Enemies` and `/* ---------- Drawing` in `index.html`. Changing them changes the balance of all 20 floors, so replay the floors before publishing.
- `preview.png` is the picture shown when the link is shared. Retake it if the look of the game changes a lot.
- The art, names and music are original. Do not add names, characters or art from other games.
