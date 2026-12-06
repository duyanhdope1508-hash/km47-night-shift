# Km 47: Night Shift

> **Work in progress.** This is an early prototype that demos the initial design: one complete night shift, playable from start to finish. Mechanics, pacing, art and sound are all still being worked out, and nothing here is final.

A first-person horror game with a PS1 look. You work the night shift alone at a petrol station on an empty highway. The same customer keeps coming back, a little more *wrong* each time, and near dawn he is no longer there to buy anything.

![In game](screenshot.png)

## What the prototype covers

- A small station to explore: the shop, the storage room, the restroom, the forecourt with two pumps, and the road.
- Five chores to fill the shift: restocking, mopping, taking out the trash, checking the pumps, cleaning the mirror.
- One customer, four visits, each with a new detail that is off.
- A final hunt: he follows sound, searches where he last saw you, and backs off after a long chase. You can hide in a locker or a restroom stall, but staying in one place too long gets him to check it.
- Checkpoints at the start of each visit, and two endings.
- PS1-style rendering: a low-resolution frame, wobbling vertices and ordered dithering. All sound is synthesised in code.

## Not done yet

- Not yet playtested. Difficulty and pacing are first guesses.
- Only one night. A longer story across several nights is planned.
- English text in game.
- Sound that is muffled by walls and doors.

![Characters](characters.png)

## Credits

- Rendering by [three.js](https://threejs.org) (MIT licence), bundled in `vendor/three.js`.
- All models and sounds are generated in code. There are no external asset files.
