/* Exercises for the Modern Jazz section. Original lines written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;

/* quartal comping on a minor vamp: two stacks of fourths, alternating bar by bar */
var QUARTAL = {
  "Dm7": ["x 5 5 5 6 x", "x 7 7 7 8 x"],     /* D G C F and E A D G */
  "Ebm7": ["x 6 6 6 7 x", "x 8 8 8 9 x"]     /* Eb Ab Db Gb and F Bb Eb Ab */
};
/* bars of a vamp: chords[i] over lines[i], each minor chord in its fourths */
function vamp(chords, lines) {
  return lines.map(function (line, i) {
    var c = chords[i], v = QUARTAL[c];
    var bar = { chord: c, solo: seq(line) };
    if (v) bar.voicing = v[i % 2];
    return bar;
  });
}
function rep(c, n) { var out = []; for (var i = 0; i < n; i++) out.push(c); return out; }

module.exports = {
  "dorian-vamp": {
    "one-chord": {
      title: "D dorian over one chord", tempo: 120, swing: true, comp: "drop2", line: { position: 10 },
      bars: vamp(rep("Dm7", 8), [
        "D4/4 F4 A4 C5/4 B4/4",
        "A4/2 r/4 G4 F4",
        "E4 F4 A4 B4 D5/4 B4/4",
        "C5/4 A4/4 B4/2",
        "D5 C5 B4 A4 G4 F4 E4 D4",
        "F4/4 A4/4 C5/4 E5/4",
        "D5 B4 A4 F4 G4/4 E4/4",
        "D4/2 r/2"
      ])
    },
    "half-step-up": {
      title: "The vamp moves up a half step", tempo: 120, swing: true, comp: "drop2", line: { position: 10, open: 20 },
      bars: vamp(rep("Dm7", 4).concat(rep("Ebm7", 2), rep("Dm7", 2)), [
        "A4 B4 C5 D5 E5/4 D5/4",
        "C5/4 A4/4 F4/4 E4/4",
        "D4 E4 F4 G4 A4 B4 C5 A4",
        "B4/2 A4/2",
        "Bb4 C5 Db5 Eb5 F5/4 Eb5/4",
        "Db5/4 Bb4/4 Gb4/4 F4/4",
        "E4 F4 A4 B4 C5/4 A4/4",
        "D5/2 r/2"
      ])
    },
    "bonus": {
      title: "Bonus phrase: a tune in D dorian", tempo: 112, swing: true, comp: "drop2", line: { position: 10 },
      bars: vamp(rep("Dm7", 8), [
        "D5/4. B4 A4/2",
        "r/4 G4 A4 F4/2",
        "C5/4. B4 A4/2",
        "r/4 G4 F4 D4/2",
        "F5/4. E5 D5/2",
        "r/4 C5 B4 A4/2",
        "C5/4. B4 G4/4 F4/4",
        "D4/2 r/2"
      ])
    }
  },
  "pedal-points": {
    "dominant-pedal": {
      title: "Chords over a G pedal", tempo: 110, swing: true, comp: "drop2", bass: "pedal", line: { position: 10, open: 20 },
      bars: [
        { chord: "Dm7/G",   voicing: "3 x 3 5 3 5", solo: seq("D4 F4 A4 C5 D5/4 C5/4") },
        { chord: "Em7/G",   voicing: "3 x 2 4 3 x", solo: seq("B4 G4 E4 G4 B4/4 D5/4") },
        { chord: "Fmaj7/G", voicing: "3 x 3 5 5 5", solo: seq("C5 A4 F4 A4 C5/4 E5/4") },
        { chord: "Em7/G",   voicing: "3 x 2 4 3 x", solo: seq("D5 B4 G4 E4 D4/4 E4/4") },
        { chord: "Dm7/G",   voicing: "3 x 3 5 3 5", solo: seq("F4 A4 C5 A4 F4/4 D4/4") },
        { chord: "Dm7/G",   voicing: "3 x 3 5 3 5", solo: seq("C4/2 r/4 D4/4") },
        { chord: "G7",      solo: seq("B4 D5 F5 D5 B4/4 F4/4") },
        { chord: "Cmaj7",   solo: seq("E4/2 r/2") }
      ]
    },
    "tonic-pedal": {
      title: "Chords over a C pedal", tempo: 110, swing: true, comp: "drop2", bass: "pedal", line: { position: 10, open: 20 },
      bars: [
        { chord: "Cmaj7",   solo: seq("E4 G4 B4 D5 C5/4 B4/4") },
        { chord: "Dm7/C",   solo: seq("A4 F4 D4 F4 A4/4 C5/4") },
        { chord: "Cmaj7",   solo: seq("B4/2 G4/2") },
        { chord: "Fmaj7/C", voicing: "x 3 3 2 5 x", solo: seq("A4 C5 E5 C5 A4/4 F4/4") },
        { chord: "Cmaj7",   solo: seq("E4/2 G4/2") },
        { chord: "Dm7/C",   solo: seq("F4 A4 C5 D5 C5/4 A4/4") },
        { chord: "Fm6/C",   voicing: "x 3 3 1 3 x", solo: seq("Ab4/4 C5/4 D5/4 Ab4/4") },
        { chord: "Cmaj7",   solo: seq("G4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: waiting on G", tempo: 100, swing: true, comp: "drop2", bass: "pedal", line: { position: 10, open: 20 },
      bars: [
        { chord: "Dm7/G",   voicing: "3 x 3 5 3 5", solo: seq("A4/4. C5 D5/2") },
        { chord: "Fmaj7/G", voicing: "3 x 3 5 5 5", solo: seq("E5/4. C5 A4/2") },
        { chord: "Dm7/G",   voicing: "3 x 3 5 3 5", solo: seq("F4/4. A4 C5/2") },
        { chord: "Fmaj7/G", voicing: "3 x 3 5 5 5", solo: seq("E5/2 r/2") },
        { chord: "Dm7/G",   voicing: "3 x 3 5 3 5", solo: seq("A4/4. C5 D5/2") },
        { chord: "Fmaj7/G", voicing: "3 x 3 5 5 5", solo: seq("E5/4. C5 A4/4 F4/4") },
        { chord: "G7",      solo: seq("D5/4. B4 F5/2") },
        { chord: "Cmaj7",   solo: seq("E5/1") }
      ]
    }
  },
  "sus-chords": {
    "sus-to-dominant": {
      title: "From sus4 to the dominant", tempo: 110, swing: true, comp: ["drop2", "shell"], line: { position: 10, open: 20 },
      bars: [
        { chord: "Dm7",         solo: seq("F4 A4 C5 E5 D5/4 C5/4") },
        { chord: "G7sus4 G7",   solo: seq("C5/2 B4/2") },
        { chord: "Cmaj7",       solo: seq("C5 B4 G4 E4 G4/2") },
        { chord: "Cmaj7",       solo: seq("E4/2 r/2") },
        { chord: "Dm7",         solo: seq("D4 F4 A4 C5 E5/4 D5/4") },
        { chord: "G9sus4",      solo: seq("A4 C5 D5 F5 C5/4 A4/4") },
        { chord: "G7",          solo: seq("B4 D5 F5 D5 B4/4 F4/4") },
        { chord: "Cmaj7",       solo: seq("E4/2 r/2") }
      ]
    },
    "floating": {
      title: "Sus chords that do not resolve", tempo: 120, swing: true, comp: ["drop2", "shell"], line: { position: 10 },
      bars: [
        { chord: "G9sus4",  solo: seq("D5 C5 A4 G4 F4/4 G4/4") },
        { chord: "G9sus4",  solo: seq("A4 C5 D5 F5 D5/2") },
        { chord: "Bb9sus4", solo: seq("F5 Eb5 C5 Bb4 Ab4/4 Bb4/4") },
        { chord: "Bb9sus4", solo: seq("Ab4 Bb4 C5 Eb5 C5/2") },
        { chord: "Ab9sus4", solo: seq("Eb5 Db5 Bb4 Ab4 Gb4/4 Ab4/4") },
        { chord: "Ab9sus4", solo: seq("Gb4 Ab4 Bb4 Db5 Bb4/2") },
        { chord: "G9sus4",  solo: seq("A4 C5 D5 F5 D5 C5 A4 G4") },
        { chord: "G9sus4",  solo: seq("G4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: held over, then home", tempo: 104, swing: true, comp: ["drop2", "shell"], line: { position: 10, open: 20 },
      bars: [
        { chord: "Dm7",       solo: seq("F4/2 A4/4 C5/4") },
        { chord: "G7sus4 G7", solo: seq("D5/4 C5/4 B4/2") },
        { chord: "Cmaj7",     solo: seq("E5/2 D5/4 C5/4") },
        { chord: "Cmaj7",     solo: seq("B4/2 r/2") },
        { chord: "Dm7",       solo: seq("F4/2 A4/4 C5/4") },
        { chord: "G9sus4",    solo: seq("D5/4 C5/4 A4/2") },
        { chord: "G7sus4 G7", solo: seq("D5/4 C5/4 B4/2") },
        { chord: "Cmaj7",     solo: seq("C5/2 r/2") }
      ]
    }
  },
  "quartal-lines": {
    "stacks": {
      title: "Stacks of fourths up the scale", tempo: 100, swing: true, comp: "drop2", line: { open: 20 },
      bars: vamp(rep("Dm7", 4), [
        "D3 G3 C4 F4 E3 A3 D4 G4",
        "F3 B3 E4 A4 G3 C4 F4 B4",
        "A3 D4 G4 C5 B3 E4 A4 D5",
        "C4 F4 B4 E5 D4 G4 C5 F5"
      ])
    },
    "fourths-line": {
      title: "A line in fourths", tempo: 120, swing: true, comp: "drop2", line: { position: 10, open: 20 },
      bars: vamp(rep("Dm7", 8), [
        "D4 G4 C5 G4 A4/4 D5/4",
        "C5/2 r/4 G4/4",
        "E4 A4 D5 A4 B4/4 E5/4",
        "D5/2 r/2",
        "F5 C5 G4 D4 E4/4 A4/4",
        "B4/4 F4/4 E4/2",
        "D4 G4 C5 F5 E5 C5 A4 G4",
        "D4/2 r/2"
      ])
    },
    "bonus": {
      title: "Bonus phrase: open fourths", tempo: 100, swing: true, comp: "drop2", line: { open: 20 },
      bars: vamp(rep("Dm7", 8), [
        "D4/4 G4/4 C5/2",
        "A4/2 r/2",
        "E4/4 A4/4 D5/2",
        "C5/2 r/2",
        "F5/4 C5/4 G4/2",
        "A4/2 r/2",
        "G4/4 C5/4 F5/4 E5/4",
        "D5/2 r/2"
      ])
    }
  },
  "outside": {
    "side-slip": {
      title: "Out a half step, and back", tempo: 120, swing: true, comp: "drop2", line: { open: 20 },
      bars: vamp(rep("Dm7", 8), [
        "D4 F4 G4 A4 C5/4 A4/4",
        "C5 D5 F5 D5 C5/4 A4/4",
        "Bb4 Db5 Eb5 Db5 Bb4 Ab4 Gb4 Eb4",
        "D4/4 F4 A4 D5/2",
        "A4 C5 D5 E5 F5/4 E5/4",
        "D5 C5 A4 G4 A4/2",
        "C#5 B4 G#4 F#4 E4 F#4 G#4 B4",
        "C5/4 A4/4 D4/2"
      ])
    },
    "moving-shape": {
      title: "A shape that moves out and comes back", tempo: 120, swing: true, comp: "drop2", line: { position: 8, open: 20 },
      bars: vamp(rep("Dm7", 8), [
        "D4 F4 A4 F4 Eb4 Gb4 Bb4 Gb4",
        "E4 G4 B4 G4 F4 Ab4 C5 Ab4",
        "E4 G4 B4 G4 Eb4 Gb4 Bb4 Gb4",
        "D4/4 F4/4 A4/2",
        "D4 G4 C5 G4 Eb4 Ab4 Db5 Ab4",
        "E4 A4 D5 A4 F4 Bb4 Eb5 Bb4",
        "E4 A4 D5 A4 Eb4 Ab4 Db5 Ab4",
        "D4/4 G4/4 A4/2"
      ])
    },
    "bonus": {
      title: "Bonus phrase: one motif, out and back", tempo: 112, swing: true, comp: "drop2", line: { open: 20 },
      bars: vamp(rep("Dm7", 8), [
        "D5/4. C5 A4/2",
        "r/4 F4 G4 A4/2",
        "Eb5/4. Db5 Bb4/2",
        "r/4 Gb4 Ab4 A4/2",
        "D5/4. C5 A4/2",
        "r/4 F4 G4 A4/2",
        "C#5/4. B4 G#4/2",
        "A4/4 F4/4 D4/2"
      ])
    }
  },
  "slash-chords": {
    "triads-over-c": {
      title: "Two triads over C", tempo: 100, swing: true, comp: "drop2", bass: "pedal", line: { position: 10 },
      bars: [
        { chord: "Cmaj7", solo: seq("C4 E4 G4 B4 E5/4 B4/4") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("A4 F#4 D4 F#4 A4/4 D5/4") },
        { chord: "Cmaj7", solo: seq("E5/2 B4/2") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("F#4 A4 D5 F#5 D5/4 A4/4") },
        { chord: "Bb/C",  voicing: "x 3 x 3 3 1", solo: seq("Bb4 D5 F5 D5 Bb4/4 F4/4") },
        { chord: "Bb/C",  voicing: "x 3 x 3 3 1", solo: seq("D4 F4 Bb4 D5 C5/2") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("D5 A4 F#4 D4 F#4/4 A4/4") },
        { chord: "Cmaj7", solo: seq("G4/2 r/2") }
      ]
    },
    "hybrids": {
      title: "Slash chords and a polychord in two keys", tempo: 100, swing: true, comp: ["drop2", "shell"], line: { position: 10 },
      bars: [
        { chord: "Dm7",   solo: seq("F4 A4 C5 E5 D5/4 C5/4") },
        { chord: "F/G",   voicing: "3 x 3 2 1 x", solo: seq("A4 C5 F5 C5 A4/4 C5/4") },
        { chord: "Cmaj7", solo: seq("B4/2 G4 E4 G4/4") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("D4 F#4 A4 D5 A4/4 F#4/4") },
        { chord: "Gm7",   solo: seq("G4 Bb4 D5 F5 E5/4 D5/4") },
        { chord: "C7#9",  voicing: "x 3 2 3 4 3", solo: seq("G4 Bb4 Eb5 Bb4 G4/4 E4/4") },
        { chord: "Fmaj7", solo: seq("F4/4 A4 C5 E5/2") },
        { chord: "G/F",   voicing: "x 8 9 7 8 x", solo: seq("D5 B4 G4 B4 D5/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: three colours over C", tempo: 96, swing: true, comp: "drop2", bass: "pedal", line: { position: 10 },
      bars: [
        { chord: "Cmaj7", solo: seq("E5/4. D5 B4/2") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("D5/4. A4 F#4/2") },
        { chord: "Cmaj7", solo: seq("G4/4. B4 E5/2") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("A4/2 F#4/4 A4/4") },
        { chord: "Bb/C",  voicing: "x 3 x 3 3 1", solo: seq("Bb4/4. D5 F5/2") },
        { chord: "Bb/C",  voicing: "x 3 x 3 3 1", solo: seq("D5/2 C5/2") },
        { chord: "D/C",   voicing: "x 3 x 2 3 2", solo: seq("F#4/4. A4 D5/2") },
        { chord: "Cmaj7", solo: seq("E5/2 r/2") }
      ]
    }
  },
  "fourth-floor": {
    "tune": {
      title: "Fourth Floor", tempo: 112, swing: true, comp: "drop2", line: { open: 20 },
      bars: vamp(rep("Dm7", 8), [
        "E4/4 A4/4 D5/2",
        "C5/4 B4/4 A4/2",
        "G4/4 C5/4 F5/2",
        "E5/4 D5/4 B4/2",
        "E4/4 A4/4 D5/2",
        "F4/4 Bb4/4 Eb5/2",
        "D5/4 C5/4 A4/2",
        "F4/2 r/2"
      ]).concat([
        { chord: "Dm7/G", voicing: "3 x 3 5 3 5", solo: seq("G4/4 C5/4 D5/2") },
        { chord: "Fmaj7/G", voicing: "3 x 3 5 5 5", solo: seq("E5/2 C5/4 A4/4") },
        { chord: "Dm7/G", voicing: "3 x 3 5 3 5", solo: seq("G4/4 C5/4 F5/2") },
        { chord: "Eb/G", voicing: "3 x 1 3 4 x", solo: seq("Eb5/4 Bb4/4 G4/2") }
      ], vamp(rep("Dm7", 4), [
        "A4/4 E4/4 A4/4 D5/4",
        "C5/4 B4/4 A4/2",
        "G4/4 C5/4 F5/4 E5/4",
        "D5/1"
      ]))
    }
  }
};
