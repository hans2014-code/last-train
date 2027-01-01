# Notes for Claude

This repository is the public copy of the game "Last train". The owner also keeps the game as a private Claude artifact, also titled "Last train", and wants the two kept identical.

## How changes are made

- `index.html` is the whole game and the only source. There is no build step. Edit it directly.
- `manifest.webmanifest`, `sw.js` and the `icons` folder only let phones install the game and play it without a connection. They live in this repository alone; the artifact holds just `index.html`, and the install features hide themselves there.
- After every change, update both places in the same turn:
  1. the "Last train" artifact, with the new `index.html`;
  2. this repository, by committing and pushing `index.html` to `main` and to `gh-pages`, keeping both branches on the same commit.
- The public page is https://hans2014-code.github.io/last-train/ and updates a minute or two after a push. Open it afterwards to check that the game loads.
- If the artifact and this file ever differ, ask the owner which one is newer before overwriting either.

## Things to keep

- The game opens on a full-page home screen. Play starts the next uncleared floor at once, because game sites allow one click at most before play; the floor choice has its own Floors button, and Play opens it only when every floor is cleared. Settings has a Home button during play. The floor choice is drawn as a train line with 5 stops per row; the CSS relies on that fixed 5, so change both together. The red ring round the next stop reaches 7px past its circle and must stay a whole ring: keep that much clear above it, beside it and between it and its stars on every screen size, down to 320px wide.
- The first session matters most on game sites (they judge play time, next-day return and how many visitors start playing). So: a machine appears from floor 2 and almost every floor up to 9 brings something new; a new player's first move is shown by moving arrows on the station as well as told; a cleared floor gets falling paper and a line showing how far off the next courier is. Keep these when changing the early game.
- Mist: the owner chose that on every floor the courier sees only the squares touching theirs, and that nothing seen is remembered, so the mist closes back in behind them. May sees one square further, a station map shows 3 squares around for 8 actions, and past 50% confusion the corners of sight go dark. The train's door always shows through the mist, so there is something to head for. `tools/days.js` has `blind`, a first-time player who cannot see ahead; after changing floors or sight, check that they still win every floor and every daily layout.
- Players' progress is saved in the browser under the key `lost-in-the-hedges`. Do not rename it, or saved progress is lost.
- Rules live between the comments `/* ---------- Enemies` and `/* ---------- Drawing` in `index.html`. Changing them changes the balance of all 20 floors, so replay the floors before publishing. Each floor's layout is a number in `SEED`; after changing what a floor holds (`SIZE`, `FOES` or the builder), pick a new one with the search in `tools/days.js` (`solve` and `direct`) so that three stars stay possible and a careless player still gets through.
- Today's floor is one extra layout a day, the same for everyone, opened by clearing floor 3. Each weekday borrows the rules of one ordinary floor (`WEEK`, Sunday first; `DLES` names the lesson each needs) and the date picks the layout. `DAYK` in `index.html` holds one checked layout per day from 24 December 2026 to 31 December 2029; after that the game still works but the layouts are unchecked. `tools/days.js` writes that list by playing every layout with the real rules, so run `node tools/days.js 1104 --write` again after any change to the rules or to `WEEK`, and with a larger number to add days. It is a helper only; the game does not load it.
- Today's floor keeps its progress in `S.day` inside the same save. The "Copy result" text ends with the public address, held in `SITE`; change it if the game moves.
- One file serves computers and phones. On a phone the game must fill the screen exactly with nothing to scroll, upright and sideways, with the buttons at the bottom; the styles for that sit under the comment `/* Phones.` in `index.html`. A swipe on the station is one step, and a tap is one step towards where it landed. After changing the layout, check phone sizes from 320 by 568 up to 412 by 915, and sideways.
- `sw.js` always fetches the page fresh when there is a connection and only falls back to its saved copy offline, so players get updates without any version number being changed. Change `CACHE` in it only if the list of files changes. The icons are the courier Sam on his sky-blue background; redraw all four if his art changes.
- `preview.png` is the picture shown when the link is shared: the home screen's title sign above its station scene, 1200 by 630. Retake it if either changes.
- The music is made in the page, with nothing downloaded. Floors with the big machine switch to a second, tenser tune (`CHB`, `MELB`) until the machine is beaten or the floor ends; keep the two tunes at about the same loudness.
- The art, names and music are original. Do not add names, characters or art from other games.
