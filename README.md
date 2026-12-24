# Mathletix

A 60-second mental-maths race through ten 3D worlds, from number bonds in a meadow to mixed operations in orbit.

**Play:** https://ahmedamrtawfik1.github.io/mathletix/

- **Ten levels, 41 topics.** Every level is its own world. Earn up to three stars in each.
- **Race** three rivals, your own best run, or a friend on the same device.
- **Coach** tracks accuracy and speed by topic, then trains your weak spots.
- **Runner** holds the kits, trails and finishes you unlock. They never change a race.
- **Offline.** Add it to your home screen, or download `index.html` and open it.

Progress is saved only in your browser.

## How it is built

The whole game is `index.html`: plain HTML, CSS and JavaScript with a small WebGL2 renderer, no libraries and no build step. `sw.js`, `manifest.webmanifest` and the icons only add home-screen install and offline play.

- `#selftest` at the end of the address checks every question generator, world and layout at the current window size.
- `?flat` shows the version used on devices without WebGL2.

The typeface is [Archivo](https://github.com/Omnibus-Type/Archivo), embedded under the SIL Open Font License ([FONT-LICENSE.txt](FONT-LICENSE.txt)).
