# Prompt: finish the jazz guitar course

You are continuing an open-source jazz guitar course at https://github.com/nowheremanx/jazz-guitar
(live at https://nowheremanx.github.io/jazz-guitar/en/). Two of its nine sections are finished and approved
by the owner as the model for the rest: **Jazz Chords** and **Chord Progressions**, four lessons each. Your job is
to write the remaining seven sections to the same standard, and to grow Chord Progressions, without changing the
look or the player the owner has approved.

Read this whole file before you start. Then read the two finished sections in `src/pages/en/chords/` and
`src/pages/en/progressions/`, `core/exercises/chords.js`, `core/exercises/progressions.js` and `core/score.js`.
Copy what they do.

## 1. What the site is

- A jazz guitar course whose order of topics is inspired by The Jazz Piano Site
  (https://www.thejazzpianosite.com/jazz-piano-lessons/). Theory is the same on any instrument; everything that is
  specific to the piano is rewritten for the guitar (section 5).
- Every lesson has solo exercises. Each exercise is a chord progression that loops (comping guitar + bass) with a
  written solo line over it, shown as standard notation and tab (stacked, or either alone), with a "Backing only"
  switch so the student can improvise over the band.
- The tab is fingered by a solver (`core/line.js`) so every line is playable: one finger per fret, small stretches,
  few position shifts.
- English only for now, but every page lives under `/en/` and every title sits in an `en` field, so other languages
  can be added beside it later. Do not hard-code English outside `src/pages/en/` and the `en` fields.
- Code is MIT; lesson text and musical examples are CC BY 4.0.

## 2. Repository layout

```
core/                  zero-dependency JavaScript shared with a future offline app (keep it ES5-style: var, function,
                       no imports; `module.exports` at the bottom)
  course.js            the outline: sections and lessons in order with en titles and blurbs. Drives the home page,
                       section pages, the contents column and previous/next links. A section with no lessons is
                       shown greyed out as "soon".
  line.js              fingering solver for single-note lines (Viterbi). Options in Line.DEFAULTS: maxFret 15,
                       position lock, pins, costs.
  chords.js            chord parsing, qualities, jazzVoicings() (families shell, drop2, drop3, rootless, triad),
                       strings() (each fretted note's degree in the chord), assignFingers(), position().
                       Copied from the owner's Lo-PDA chord book: do not reformat it.
  score.js             an exercise -> alphaTex (Solo: notation+tab, Comping: tab, Bass: notation) + voicings.
  exercises/seq.js     short form for solo bars (below) and arp() for arpeggiating a fixed voicing.
  exercises/<section>.js   one file per section, keyed by lesson slug, then exercise id.
  exercises/index.js   merges the section files. Add every new section file here.
src/
  layouts/Base.astro   page shell, credit footer (keep the credit line).
  layouts/Lesson.astro lesson page: contents column (folds on phones), crumbs "Section · Lesson n of m ·
                       k exercises", <h1> from course.js, previous/next links.
  pages/en/index.astro           home: all nine sections, numbered.
  pages/en/[section]/index.astro section page, generated from course.js.
  pages/en/<section>/<lesson>.mdx   one lesson.
  components/Exercise.astro      the player (alphaTab). Do not change its controls (section 8).
  components/ChordBox.astro      chord diagram: <ChordBox name="G7" frets="3 x 3 4 x x" caption="V" />
  components/ChordRow.astro      a wrapping row of ChordBoxes.
  lib/course.mjs                 helpers over course.js for the pages.
public/site.css        all styles.
tests/                 node:test; `npm test` must pass.
scripts/copy-alphatab.mjs      copies alphaTab's script, fonts and SoundFont into public/ at build.
.github/workflows/pages.yml    test, build and deploy to GitHub Pages on every push to main.
```

Commands:

```
npm ci
npm test            # core tests, including every exercise parsed by alphaTab
npm run dev         # http://localhost:4321/jazz-guitar/
npm run build       # dist/
```

## 3. Writing a lesson

1. Add the lesson to `core/course.js` under its section: `{ slug, en: { title, blurb } }`. Slugs are short, lowercase,
   hyphenated and never change once published.
2. Add its exercises to `core/exercises/<section>.js` (create the file and register it in `exercises/index.js` for a
   new section).
3. Write `src/pages/en/<section>/<slug>.mdx`:

```mdx
---
layout: ../../../layouts/Lesson.astro
section: chords
lesson: drop-2
---
import Exercise from "../../../components/Exercise.astro";
import ChordBox from "../../../components/ChordBox.astro";
import ChordRow from "../../../components/ChordRow.astro";

Opening paragraph: what this is and why a jazz player needs it. No <h1>: the layout prints the title.

## Theory heading(s)
...

## On the guitar
How the idea sits on the neck, with ChordBoxes or a short explanation of positions and fingers.

## Exercise 1: <name>
One paragraph: what to listen for and what the tab shows.

<Exercise lesson="drop-2" id="inversions" />

## Exercise 2: <name>
...

## Practice ideas
- Three short, concrete things to do with the band (Backing only, a slower speed, a selected passage, another key).
```

Style of the text (match the finished lessons):

- Plain, warm, exact English. Short paragraphs. Explain why before how. No filler, no hype, no emoji.
- Name notes in the key of the example (C, F, Bb...). Name chord tones by degree: R, 3, b7, 9, #11, b13.
- Link earlier lessons with relative links, e.g. `[shell voicings](../../chords/shell-voicings/)`.
- Every claim about an exercise must be true of the exercise as written (which note lands where, which position the
  tab sits in, which voicing the band plays). Check it against the built score, not your intention.
- Two exercises per lesson is the norm; three if the topic needs it. 4, 8 or 12 bars each.

## 4. Writing exercises

```js
var S = require("./seq.js"), seq = S.seq, arp = S.arp;
module.exports = {
  "lesson-slug": {
    "exercise-id": {
      title: "Short title", tempo: 120,
      comp: "shell",                 // or "drop2", "drop3", "rootless", or a list in order of preference;
                                     // a chord with no voicing in that family falls back down the list
      line: { position: 5 },         // optional solver options (lock a position, change costs)
      bars: [
        { chord: "Dm7",       solo: seq("D4 F4 A4 C5 E5/4 D5 C5") },
        { chord: "Em7 A7b9",  solo: seq("E4 G4 B4 D5 C#5 Bb4 G4 E4") },   // two chords, two beats each
        { chord: "Cmaj7", voicing: "x 3 5 4 5 x",  solo: arp("x 3 5 4 5 x") } // fixed comping voicing
      ]
    }
  }
};
```

`seq` tokens: `note[/duration][.][@string]`. Duration 1 2 4 8 16, default 8 (an eighth). A trailing dot makes it
dotted. `@n` pins the note to string n (1 = high E), for when the lesson is about a specific shape. `r` is a rest.

Rules that `score.js` and the tests enforce:

- Every bar holds exactly four beats. A two-chord bar must have a note or rest starting on beat 3.
- Chord names must parse in `chords.js` (maj7, m7, 7, m7b5, dim7, 6, m6, 9, m9, maj9, 13, m11, m13, 7b9, 7#9,
  7#5/aug7, maj7#11, mMaj7, 6/9, sus4, 7sus4, 9sus4 and more: see `QUALS` and `ALIAS` in chords.js).
- Spell accidentals the way the harmony wants them (`F#4` over D7, `Bb4` over C7). The score keeps the spelling.
  Numbers (MIDI) default to flats.
- Keep solo notes between E3 and about C6 (fret 15 on the first string is G5... check the solver's output).

Musical rules (not enforced by code, but the owner will notice):

- Write every line yourself. Each must make musical sense over its chords: chord tones or clear colour tones on strong
  beats, tensions that resolve, a line that connects into the next bar and across the loop back to bar 1.
- Before you publish, print each note's degree against its chord and read it (a 10-line script with
  `Chords.parse`, `Line.midi` and `Chords.degree` is enough). Fix anything you cannot justify in the lesson text.
- Check the solver's result: positions and shifts (`Score.build(ex).line.notes`, `.line.shifts`). A lesson about one
  position should not shift; use `line: { position: n }` or `@string` pins when it does.
- Check every ChordBox: print `Chords.strings(frets, chord)` labels and the fret span (≤ 4 frets for anything you
  call easy). Never publish a diagram whose labels include an unexplained note.

## 5. Guitar instead of piano

The Jazz Piano Site teaches some topics through the piano's two hands. Keep the theory, rewrite the technique:

| Piano topic | On this site |
|---|---|
| Left-hand shells, right-hand melody | Shell voicings (done), two-note 3-7 guide-tone comping, chord melody with the melody on top of a drop 2 |
| Close and open voicings, rootless A/B voicings | Drop 2, drop 3, drop 2 and 4, rootless four-note voicings on string sets |
| Locked hands, block chords | Drop 2 chord melody, harmonising a line with drop 2 on the top four strings |
| Stride, left-hand walking bass | Walking bass lines on the low strings, then bass + chord (two-part) comping |
| Quartal voicings, So What chords | Quartal shapes on adjacent strings (stacked fourths fall naturally on guitar) |
| Upper structures | Triads on the top three strings over a bass note or the band's bass |
| Pianists' comping patterns | Freddie Green style four-to-the-bar on three strings, Charleston, bossa nova and jazz waltz patterns |
| Scales in two hands | Scales in positions: CAGED shapes or three-notes-per-string, with fingerings the solver agrees with |

Add guitar topics the piano site does not have, where they fit: the fretboard and positions (Basics), octaves and
double stops (Improvisation or Styles), chord melody (Voicings and Comping), and an original lesson in the manner of
the great guitarists' phrasing (Styles) without copying any recorded solo.

## 6. Originality and copyright (do not break)

- Theory is free; expression is not. Every sentence and every musical example on this site is written new.
- Never translate, paraphrase closely or restructure the text of The Jazz Piano Site. Do not copy its examples,
  exercises, figures or audio, and do not "move them to guitar".
- Use its order of topics as a guide, not a mirror: choose your own lesson titles and split or merge topics as the
  guitar needs. Do not reproduce its full list of lesson titles.
- No melodies of copyrighted songs, no transcriptions of recorded solos, however short. Chord progressions are fine
  (rhythm changes, a minor blues, the changes of a standard written as chords only), but name standards sparingly.
- Keep the credit in the footer: "The order of topics was inspired by The Jazz Piano Site".

## 7. The plan: what is left

Done (do not rewrite, but you may link to them):

- **Jazz Chords**: seventh-chords, shell-voicings, drop-2, extensions.
- **Chord Progressions**: ii-v-i, minor-ii-v-i, turnarounds, jazz-blues.

To write, in this order. The lesson lists are suggestions; adjust them to the guitar and keep each section at 4-8
lessons.

1. **Basics** (`basics`): the notes on the neck and positions; intervals on the fretboard; the major scale in
   positions; keys and the cycle of fifths; triads and their inversions on string sets; swing eighths and feel.
2. **Jazz Scales** (`scales`): chord-scales (which scale over which chord); the modes of major; melodic minor and its
   modes (lydian dominant, altered); harmonic minor and phrygian dominant; bebop scales; diminished (half-whole) and
   whole-tone; pentatonics over jazz chords.
3. **Improvisation** (`improvisation`): target notes and approach notes; enclosures; chromatic passing tones;
   arpeggio superimposition (3-to-9 arpeggios, upper-structure arpeggios); motifs and development; rhythm and
   phrasing (anticipation, displacement, space); triad pairs; side-slipping; octaves and double stops.
4. **Voicings and Comping** (`comping`): comping rhythms (Charleston, four to the bar, anticipations); drop 3 and
   drop 2 and 4; quartal voicings; triads over a bass (upper structures); walking bass lines; bass and chords
   together; chord melody basics.
5. **Chord Progressions** (`progressions`, extend): rhythm changes; the minor blues; the backdoor ii-V; a bebop-style
   blues with descending ii-Vs; Coltrane-style major-third cycles; a modal vamp.
6. **Reharmonization** (`reharmonization`): tritone substitution; adding related ii chords; diminished passing chords;
   chromatic approach chords; modal interchange; reharmonizing a simple original melody step by step.
7. **Modern Jazz** (`modern`): modal playing on a dorian vamp; pedal points; sus chords; quartal lines; playing
   outside and coming back; slash chords and polychords.
8. **Styles** (`styles`): medium swing; bebop lines; bossa nova (the guitar's comping pattern); ballads; jazz waltz
   in 3/4; soul jazz and funk comping; gypsy-jazz "la pompe".

## 8. The player and the look (approved by the owner; keep them)

- The player bar: Play, Notation + Tab / Tab / Notation, Backing only, Loop, Click, Speed. Nothing else.
- **No progress bar, no "Bar x / y" status line, no Clear selection button.** The owner removed all three. Clicking a
  note starts playback there, dragging across notes loops that passage, and a single click clears the selection:
  alphaTab does all of that already.
- **No automatic scrolling on page load.** alphaTab's own `scrollMode` stays `Off`; the page follows only the
  exercise that is playing, and only when its cursor leaves the view.
- The playback cursor stays visible (shaded bar, orange beat line through notation and tab, played notes orange).
- One exercise plays at a time: starting one pauses the others.
- Comping is not drawn (only the solo track is rendered), but it plays.
- Chord diagrams label each note with its degree, root in orange.
- On phones the contents fold up, the default view is Tab only, and everything must fit 360 px wide.

If a section needs something the player cannot do, extend `core/score.js` (and `Exercise.astro` only if unavoidable),
add tests for it, and keep the bar above unchanged. Features you will probably need, each with tests:

- swing feel (alphaTex triplet feel) as an exercise option, on by default for swing styles;
- triplets in `seq` (for bebop lines);
- 3/4 time (jazz waltz) and other bar lengths;
- comping rhythms beyond two half notes (`compRhythm: "charleston" | "four" | "bossa" | ...`);
- a scale-diagram component (a fretboard window with the scale's notes labelled by degree) for Basics and Scales;
- double stops and octaves in the solo line (the solver handles one note at a time: pin both notes or add a
  two-note mode with a span check).

## 9. Checks before every push

1. `npm test` passes. Every exercise is built and parsed by alphaTab in the tests (bar counts, pitches, spelling,
   chord names); new features get their own tests.
2. `npm run build` succeeds with no warnings about missing exercises.
3. Open each new lesson in a browser (Playwright with Chromium is fine): no console errors, every player loads,
   the page does not scroll on load, the score renders at 1280 px and 390 px wide. Look at the screenshots.
4. Read each new lesson once more against its built score (section 4).

## 10. Deploying

- Every push to `main` runs the tests, builds and deploys GitHub Pages (`.github/workflows/pages.yml`). Wait for the
  run to pass, then check the live pages.
- Work one section at a time. Commit each section separately with a message that says what it adds; end commit
  messages with the attribution line your session asks for.
- Do not change the repository's settings, licence, credit footer or the approved player behaviour.
- When a section is live, report to the owner with the section's link and one line per lesson.
