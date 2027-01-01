<p align="center">
  <img src="docs/images/cover.jpg" alt="Emotional Baggage. A man called Doug waits at airport security at night, beside Janet, a beagle in an orange vest. The X-ray of his suitcase shows a laptop, a rubber duck, some shirts and a huge anvil, labelled: Something his dad said in 1988" width="800">
</p>

<h1 align="center">Emotional Baggage</h1>

<p align="center">You work the night X-ray at a small airport.<br>The limit is seven kilos, and it's never clothes.</p>

<p align="center"><a href="https://baby-grand-amusements.github.io/emotional-baggage/"><b>Play it in your browser</b></a></p>

A short comedy puzzle game about airport security. You can ask people about what they're carrying, which takes a minute and usually makes it lighter. Or you can take it off them, which is free, but it has to go somewhere. Janet helps. Janet is a beagle.

It takes about ten minutes and has two endings. It runs in any modern browser, on desktop or phone.

| | |
| --- | --- |
| ![Memo 2, rules, corrected. Shoes off is crossed out and replaced with: Shoes on. It has always been this. Signed, Linda, Regional](docs/images/memo.jpg) | ![Otis, aged seven, holds one arm up while a security wand passes over him. The meter says: Very warm](docs/images/wand.jpg) |
| **Read the memo.** The rules change every night, and twice before morning. | **Do a random check.** It's completely random. |
| ![Phil and Jo stand apart over an X-ray of one suitcase. It holds a trophy, a megaphone, a blender and a snow globe called The good years](docs/images/split.jpg) | ![An X-ray of a roast turkey with a timer inside, wired like a bomb. Mom says: You look tired](docs/images/dinner.jpg) |
| **Split a bag.** Two people, two flights. | **Defuse a family dinner.** Choose your words. |

Nothing you do can lose you the game. If you break a rule, you get a pink slip, which weighs 0.3 kg.

## Play

**[Play online](https://baby-grand-amusements.github.io/emotional-baggage/)**, nothing to install. If you leave partway through, you can pick up again at the same passenger. It also remembers how many nights you've worked. All you need is a mouse or a finger. Turn the sound on if you can.

To run it yourself, you need [Node.js](https://nodejs.org) 20.11 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5192. To jump to a scene, add `?at=` and one of `doug`, `dee`, `rush`, `split`, `ken`, `otis` or `yours` to the address.

To get the whole game as one HTML file you can double-click or send to a friend, run `npm run build` and open `dist/emotional-baggage.html`.

## How it is made

Plain JavaScript modules, with no game engine, no framework and no build step while developing. The people, the X-rays, the airport, the music and the sounds are all made in code.

| Where | What |
| --- | --- |
| `src/shift.js` | The passengers, in order, and the title |
| `src/bag.js` | The suitcase puzzle |
| `src/memo.js` | Linda's memos, gray trays, pink slips and random checks |
| `src/ending.js` | The last bag and both endings |
| `src/people.js` | Draws the passengers and Janet |
| `src/things.js` | Draws everything in the bags |
| `src/core.js` | The airport, the talking, the departure board and petting the dog |
| `src/audio.js` | The synth, songs and sound effects |
| `tools/build.mjs` | The dev server and the bundler |

## Credits

- The [Departure Mono](https://departuremono.com) font is used under the [SIL Open Font License](vendor/licenses/departure-mono.txt).
- All the music is original.
- From the same place: [Uninstall Wizard](https://github.com/dills122/uninstall-wizard), [Nothing There](https://github.com/dills122/nothing-there) and [Shwimp Valley](https://github.com/dills122/shwimp-valley).

## License

The code is [MIT](LICENSE). The art and the characters are not: see the [art license](ART_LICENSE.md). The font keeps its own license, listed above.
