<p align="center">
  <a href="https://nowheremanx.github.io/jazz-guitar/en/"><img src="public/logo.svg" width="96" height="96" alt="Jazz Guitar logo"></a>
</p>

<h1 align="center">Jazz Guitar</h1>

<p align="center">
  Free, open-source jazz guitar lessons with notation, tab and a band that plays along.<br>
  <a href="https://nowheremanx.github.io/jazz-guitar/en/"><b>Open the course: nowheremanx.github.io/jazz-guitar</b></a>
</p>

64 lessons in 9 sections, from the fretboard to modern jazz. Every exercise shows standard notation and tab, plays
with a band (comping guitar, bass and drums) that loops, can mute the solo so you improvise over the backing, and
plays at 50% to 125% speed. Chord and scale diagrams mark each note's degree, and the tab is fingered by a solver that
keeps each line under one hand.

| Section | Lessons | Covers |
|---|---|---|
| [Basics](https://nowheremanx.github.io/jazz-guitar/en/basics/) | 6 | positions, intervals, the major scale, keys, triads, swing |
| [Jazz Chords](https://nowheremanx.github.io/jazz-guitar/en/chords/) | 6 | seventh chords, shells, drop 2, sixths, extensions, altered dominants |
| [Jazz Scales](https://nowheremanx.github.io/jazz-guitar/en/scales/) | 7 | modes of major, melodic and harmonic minor, bebop, symmetric scales, pentatonics |
| [Improvisation](https://nowheremanx.github.io/jazz-guitar/en/improvisation/) | 8 | target notes, enclosures, arpeggios, motifs, rhythm, triad pairs, octaves |
| [Voicings and Comping](https://nowheremanx.github.io/jazz-guitar/en/comping/) | 7 | comping rhythms, drop 3, quartal voicings, walking bass, chord melody |
| [Chord Progressions](https://nowheremanx.github.io/jazz-guitar/en/progressions/) | 9 | ii-V-I, turnarounds, backdoor, blues, rhythm changes, Coltrane cycles |
| [Reharmonization](https://nowheremanx.github.io/jazz-guitar/en/reharmonization/) | 6 | tritone subs, related ii chords, diminished and approach chords, modal interchange |
| [Modern Jazz](https://nowheremanx.github.io/jazz-guitar/en/modern/) | 6 | modal vamps, pedal points, sus chords, quartal lines, playing outside |
| [Styles](https://nowheremanx.github.io/jazz-guitar/en/styles/) | 9 | swing, bebop, bossa nova, ballads, waltz, soul jazz, funk, la pompe |

The site also feeds an offline practice app for [Lo-PDA](https://github.com/nowheremanx/lopda); both share the
zero-dependency code in `core/`. The order of topics was inspired by
[The Jazz Piano Site](https://www.thejazzpianosite.com/jazz-piano-lessons/). All lesson text and musical examples
here are original.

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
- `exercises/`: the exercises by section (`basics.js`, `chords.js`, `scales.js`, `improvisation.js`, `comping.js`,
  `progressions.js`, `reharmonization.js`, `modern.js`, `styles.js`), written with `seq.js`'s short form:
  `"C4 E4/4 r/2 F#4/4. G3@4 C3/4+C4"` (duration after `/`, default an eighth; a dot; `@n` pins the note to string n;
  `+note` adds a higher note on a higher string for a double stop or an octave; `x-3-2-4-3-x/4` strikes a chord shape,
  low E first). `#`, `b`, `x` or `##` and `bb` spell a note as written; a note given as a number or a chord shape is
  spelled from its chord (F# in D7, Bb in C7, Eb as the #9 of C7#9).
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

## Logo

`public/logo.svg` is the logo and the site icon: a Roman numeral ii (the ii of a ii-V-I) over a six-line tab staff.
`python3 docs/logo-png.py` draws its PNG versions, `public/apple-touch-icon.png` and `public/social-preview.png`
(the repo's social preview and the site's link previews).

Code: MIT. Lesson text and examples: CC BY 4.0.
