# Last train

A maze game set in an underground station at night. The station has shut, none of the exit signs can be trusted, and your courier has to reach the last train on each floor before they get completely lost.

**Play it in your browser:** https://hans2014-code.github.io/last-train/

![The game: a courier in a station maze, with a confusion bar beside it](preview.png)

## How to play

- Walk to the last train on each of the 20 floors.
- Mist fills the station: you see only the squares next to your courier, and it closes in again behind them. The train's door glows through it.
- Every 3 steps add 5% confusion, and so does every swing at a machine. At 100% the floor restarts.
- Cold drinks, station maps, headphones and mints in the dead ends clear confusion.
- Cleaning robots, ticket gates and ticket drones chase you if you get too close. You can fight them, walk around them, or wait for them to pass.
- On floors 10 and 20 a giant ticket machine guards the train. Beat it, or collect 3 tokens and buy a ticket.
- Each floor has 3 stars: reach the train, arrive at 50% confusion or less, and find every token.
- Tokens unlock three more couriers and four upgrades.
- After floor 3, Today's floor opens: a new layout every day, the same for everyone, with extra tokens for clearing it on days in a row.

## Controls

| Input | What it does |
|---|---|
| W A S D or arrow keys | Move, push crates and hit machines |
| Space | Wait one action |
| Esc | Open or close Settings |
| Tap or click | One step that way, or hit a machine next to you |
| Swipe on the station | Move one step, push a crate or hit a machine |

Arrow buttons for phones, volume, walking speed and speech bubbles are under Settings.

## On a phone

Open the link on your phone and the game switches to a phone layout: the station fills the screen, you swipe to take a step or tap the way you want to go, and the buttons sit at the bottom.

You can also put it on your home screen, where it opens full screen like an app and plays without a connection:

- **Android (Chrome):** open Settings in the game and tap Install Last train, or use the browser menu and choose Install app.
- **iPhone or iPad (Safari):** tap Share, then Add to Home Screen.

Progress is saved on the device. On an iPhone, the home-screen app keeps its own progress, separate from Safari.

## About

The whole game is one file, `index.html`, with no build step and nothing to install. The art is drawn in SVG and the music is generated in the browser, so there are no image or sound files to load. Progress is saved in your own browser.

To run it yourself, download this repository and open `index.html`.

This is an early version with 20 floors. Feedback is welcome under Issues, especially which floor first feels too hard or too boring.

Made by hans2014-code, built with help from Claude.

© 2026 hans2014-code. All rights reserved.
