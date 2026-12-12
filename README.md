# Jazz Guitar

An open-source jazz guitar course: lessons on the website (GitHub Pages) and an offline practice app for
[Lo-PDA](https://github.com/nowheremanx/lopda). Both share the zero-dependency code in `core/`.

The order of topics was inspired by [The Jazz Piano Site](https://www.thejazzpianosite.com/jazz-piano-lessons/).
All lesson text and musical examples here are original.

## core/line.js

Places a single-note line on the neck so a hand can play it: one finger per fret, stretches allowed at a cost,
the whole phrase fingered at once (Viterbi). Pins and a position lock let the author override it.
`Line.toAlphaTex()` writes the result for alphaTab with standard notation and tab stacked.

```js
const r = Line.solve(["D4", "F4", "A4", "C5"]);
r.notes[0]; // { midi: 62, s: 2, f: 12, finger: 1, p: 12, string: 4, ... }
```

`npm test` runs the tests; one of them parses the alphaTex output with alphaTab itself.

Code: MIT. Lesson text and examples: CC BY 4.0.
