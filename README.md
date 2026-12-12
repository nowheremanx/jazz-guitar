# Jazz Guitar

An open-source jazz guitar course: lessons on the website (GitHub Pages) and an offline practice app for
[Lo-PDA](https://github.com/nowheremanx/lopda). Both share the zero-dependency code in `core/`.

The order of topics was inspired by [The Jazz Piano Site](https://www.thejazzpianosite.com/jazz-piano-lessons/).
All lesson text and musical examples here are original.

## Website

Astro + MDX, English first (pages live under `src/pages/en/`, so other languages can sit beside it later).
The outline (sections, lessons, titles) is `core/course.js`; it drives the home page, the section pages, the
contents column and the previous/next links. A lesson is `src/pages/en/<section>/<lesson>.mdx` with the
`Lesson.astro` layout. In it, `<Exercise lesson="..." id="..." />` builds its score from `core/` at build time, and
alphaTab draws it in the browser with notation and tab, a looping band, a "backing only" switch and speed;
`<ChordBox name="G7" frets="3 x 3 4 x x" />` draws a chord diagram with each note's degree, and
`<ScaleBox root="C" scale="major" from={7} to={10} />` draws a scale on a window of the fretboard.

```
npm ci
npm test         # the core's tests
npm run dev      # http://localhost:4321/jazz-guitar/
npm run build    # static site in dist/
```

Every push to `main` runs the tests, builds and deploys to GitHub Pages (`.github/workflows/pages.yml`).

## core/

- `line.js`: fingering for single-note lines (below).
- `chords.js`: chords and jazz voicings, copied from Lo-PDA's chord book.
- `score.js`: an exercise (chords + solo line) to alphaTex: solo, comping with smooth voice leading, bass.
- `course.js`: the course outline.
- `exercises/`: the exercises by section (`basics.js`, `chords.js`, `scales.js`, `improvisation.js`, `comping.js`, `progressions.js`), written with `seq.js`'s short form:
  `"C4 E4/4 r/2 F#4/4. G3@4 C3/4+C4"` (duration after `/`, default an eighth; a dot; `@n` pins the note to string n;
  `+note` adds a higher note on a higher string for a double stop or an octave; `x-3-2-4-3-x/4` strikes a chord shape,
  low E first). A note given as a number or a chord shape is spelled from its chord (F# in D7, Bb in C7).
  A bar may hold two chords (`"Dm7 G7"`, two beats each) and may fix the comping voicing (`voicing: "x 5 7 5 6 x"`).
  `swing: true` swings the eighths (per exercise or per bar) and `compRhythm: "four"` comps on every beat.
  `comp: "none"` silences the band's comping guitar when the solo line is the comping, and `bass: "none"` the bass.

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
