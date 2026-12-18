/* Exercises for the Improvisation section. Original lines written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;

module.exports = {
  "targets": {
    "from-below": {
      title: "A half step below the target", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/4 A4 A#4") },
        { chord: "G7",    solo: seq("B4/4 G4/4 F4/4 D4 D#4") },
        { chord: "Cmaj7", solo: seq("E4/4 G4/4 B4/4 G4 A#4") },
        { chord: "Cmaj7", solo: seq("B4/2 r/2") }
      ]
    },
    "from-above": {
      title: "A scale step above the target", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/4 A4/4 D4/4 E4 C4") },
        { chord: "G7",    solo: seq("B3/4 D4/4 G4/4 A4 F4") },
        { chord: "Cmaj7", solo: seq("E4/4 G4/4 A4/4 D5 C5") },
        { chord: "Cmaj7", solo: seq("B4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: every downbeat on a 3 or a 7", tempo: 100, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/2 A4/4. C5") },
        { chord: "G7",    solo: seq("B4/2 G4/4. F4") },
        { chord: "Cmaj7", solo: seq("E4/2 G4/4. A#4") },
        { chord: "Cmaj7", solo: seq("B4/2. r G4") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/4. A#4") },
        { chord: "G7",    solo: seq("B4/4 D5/4 A4/4 G4 F4") },
        { chord: "Cmaj7", solo: seq("E4/2 G4/4. A#4") },
        { chord: "Cmaj7", solo: seq("B4/1") }
      ]
    }
  },

  "enclosures": {
    "two-note": {
      title: "Above, then below", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/4 D4/4 A4/4 C5 A#4") },
        { chord: "G7",    solo: seq("B4/4 G4/4 D4/4 F4 D#4") },
        { chord: "Cmaj7", solo: seq("E4/4 C4/4 G4/4 C5 A#4") },
        { chord: "Cmaj7", solo: seq("B4/2 r/2") }
      ]
    },
    "three-note": {
      title: "Above, then two from below", tempo: 110, comp: "drop2", swing: true, line: { position: 5 },
      bars: [
        { chord: "Gm7",   solo: seq("Bb4/4 G4/4 A4 F4 D4 D#4") },
        { chord: "C7",    solo: seq("E4/4 G4/4 C5 Bb4 G4 G#4") },
        { chord: "Fmaj7", solo: seq("A4/4 C5/4 G4 F4 D4 D#4") },
        { chord: "Fmaj7", solo: seq("E4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: arriving from both sides", tempo: 100, comp: "drop2", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("Bb4/2 D5/4 F4 D#4") },
        { chord: "C7",    solo: seq("E4/2 G4/4 Bb4 G#4") },
        { chord: "Fmaj7", solo: seq("A4/2. r/4") },
        { chord: "Fmaj7", solo: seq("r/2 r A4 F4 F#4") },
        { chord: "Gm7",   solo: seq("G4/4 Bb4/4 r F4 D4 D#4") },
        { chord: "C7",    solo: seq("E4/2 G4 Bb4 G4 G#4") },
        { chord: "Fmaj7", solo: seq("A4/2 C5/4 E4/4") },
        { chord: "Fmaj7", solo: seq("F4/1") }
      ]
    }
  },

  "chromatic": {
    "passing": {
      title: "Chromatic notes on the offbeat", tempo: 120, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4 F#4 G4 G#4 A4 B4 C5 C#5") },
        { chord: "G7",    solo: seq("D5 C5 B4 Bb4 A4 Ab4 G4 F4") },
        { chord: "Cmaj7", solo: seq("E4 G4 B4 D5 C5 B4 A4 G#4") },
        { chord: "Cmaj7", solo: seq("A4 G4 E4/4 r/2") }
      ]
    },
    "descending": {
      title: "Down through the key of F", tempo: 120, comp: "drop2", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("D5 Db5 C5 Bb4 A4 Ab4 G4 F4") },
        { chord: "C7",    solo: seq("E4 G4 Bb4 D5 C5 Bb4 A4 G#4") },
        { chord: "Fmaj7", solo: seq("A4 Ab4 G4 Gb4 F4 E4 D4 C4") },
        { chord: "Fmaj7", solo: seq("E4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: up a slide, down a slide", tempo: 104, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/4 F4 F#4 G4/4 A4/4") },
        { chord: "G7",    solo: seq("B4/4 A4 A#4 B4/4 D5/4") },
        { chord: "Cmaj7", solo: seq("G4/4 G4 G#4 A4/4 B4/4") },
        { chord: "Cmaj7", solo: seq("C5/2. r/4") },
        { chord: "Dm7",   solo: seq("D5/4 D5 Db5 C5/4 A4/4") },
        { chord: "G7",    solo: seq("B4/4 A4 Ab4 G4/4 F4/4") },
        { chord: "Cmaj7", solo: seq("E4/4 E4 Eb4 D4/4 G4/4") },
        { chord: "Cmaj7", solo: seq("E4/1") }
      ]
    }
  },

  "superimposition": {
    "three-to-nine": {
      title: "From the third to the ninth", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F3 A3 C4 E4 F4 E4 C4 A3") },
        { chord: "G7",    solo: seq("B3 D4 F4 A4 B4 A4 F4 D4") },
        { chord: "Cmaj7", solo: seq("E4 G4 B4 D5 C5 B4 G4 E4") },
        { chord: "Cmaj7", solo: seq("D4/2 r/2") }
      ]
    },
    "upper-triads": {
      title: "Triads from the top of the chord", tempo: 100, comp: "drop2", swing: true, line: { position: 7 },
      bars: [
        { chord: "Dm7",   solo: seq("A3 C4 E4 A4 C5 A4 E4 A3") },
        { chord: "G7b9",  solo: seq("B3 E4 G#4 B4 G#4 E4 B3 G#3") },
        { chord: "Cmaj7", solo: seq("G3 B3 D4 G4 B4 G4 D4 B3") },
        { chord: "Cmaj7", solo: seq("B3/4 D4/4 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: singing the ninths", tempo: 92, comp: "drop2", swing: true, line: { position: 9 },
      bars: [
        { chord: "Dm7",   solo: seq("E5/2 C5/4 A4/4") },
        { chord: "G7",    solo: seq("A4/2 F4/4 D4/4") },
        { chord: "Cmaj7", solo: seq("D5/2 B4/4 G4/4") },
        { chord: "Cmaj7", solo: seq("E4/2. r/4") },
        { chord: "Dm7",   solo: seq("F4 A4 C5/4 E5/2") },
        { chord: "G7b9",  solo: seq("E5/4 B4 G#4 B4/2") },
        { chord: "Cmaj7", solo: seq("D5/4 B4 G4 E4/2") },
        { chord: "Cmaj7", solo: seq("G4/4 B4/4 D5/2") }
      ]
    }
  },

  "motifs": {
    "sequence": {
      title: "One motif through the changes", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Fmaj7", solo: seq("A4/4. G4 F4/4 r/4") },
        { chord: "D7",    solo: seq("F#4/4. E4 D4/4 r/4") },
        { chord: "Gm7",   solo: seq("Bb4/4. A4 G4/4 r/4") },
        { chord: "C7",    solo: seq("E4/4. D4 C4/4 r/4") }
      ]
    },
    "develop": {
      title: "Repeat, extend, move", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("r/4 r D4 F4 A4 C5/4") },
        { chord: "G7",    solo: seq("B4/2 r/2") },
        { chord: "Cmaj7", solo: seq("r/4 r C4 E4 G4 B4/4") },
        { chord: "Cmaj7", solo: seq("A4/2 r/2") },
        { chord: "Dm7",   solo: seq("r/4 D4 F4 A4 C5 B4 A4") },
        { chord: "G7",    solo: seq("B4/4 A4 G4 F4/2") },
        { chord: "Cmaj7", solo: seq("C4 E4 G4 B4/4 r r/4") },
        { chord: "Cmaj7", solo: seq("E4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one small idea, five ways", tempo: 100, comp: "drop2", swing: true, line: { position: 7 },
      bars: [
        { chord: "Fmaj7",   solo: seq("r/4 G4 A4 C5/2") },
        { chord: "D7",      solo: seq("r/4 E4 F#4 A4/2") },
        { chord: "Gm7",     solo: seq("r/4 A4 Bb4 D5/2") },
        { chord: "C7",      solo: seq("r/4 D4 E4 G4/2") },
        { chord: "Fmaj7",   solo: seq("r/4 G4 A4 C5/2") },
        { chord: "D7",      solo: seq("r/4 E4 F#4 A4/4 C5/4") },
        { chord: "Gm7 C7",  solo: seq("r/4 r A4 Bb4 D5/4.") },
        { chord: "Fmaj7",   solo: seq("r/4 G4 A4 F4/2") }
      ]
    }
  },

  "phrasing": {
    "anticipation": {
      title: "The next chord, an eighth early", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Cm7",    solo: seq("r/4 Eb4 G4 Bb4/4 r A4") },
        { chord: "F7",     solo: seq("r/4 C5 A4 F4/4 r D4") },
        { chord: "Bbmaj7", solo: seq("r/4 F4 A4 C5/4 r/4") },
        { chord: "Bbmaj7", solo: seq("D4/2 r/4 r Eb4") }
      ]
    },
    "displacement": {
      title: "The same phrase, an eighth later", tempo: 110, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7", solo: seq("D4 F4 A4 C5/4 r r/4") },
        { chord: "Dm7", solo: seq("r D4 F4 A4 C5/4 r/4") },
        { chord: "Dm7", solo: seq("r/4 D4 F4 A4 C5/4 r") },
        { chord: "Dm7", solo: seq("r/4 r D4 F4 A4 C5/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: leaning forward, leaving space", tempo: 100, comp: "drop2", swing: true, line: { position: 8 },
      bars: [
        { chord: "Cm7",    solo: seq("r/4 G4/4 Bb4/4 r A4") },
        { chord: "F7",     solo: seq("r/4 C5/4 A4/4 r D5") },
        { chord: "Bbmaj7", solo: seq("r/4 C5 Bb4 A4/4 r/4") },
        { chord: "Bbmaj7", solo: seq("F4/2 r/2") },
        { chord: "Cm7",    solo: seq("r G4/4 Bb4/4 r/4 A4") },
        { chord: "F7",     solo: seq("r C5/4 A4/4 r/4 D5") },
        { chord: "Bbmaj7", solo: seq("r/4 C5 Bb4 A4/4 F4/4") },
        { chord: "Bbmaj7", solo: seq("D4/2 r/2") }
      ]
    }
  },

  "triad-pairs": {
    "f-and-g": {
      title: "F and G over Dm7", tempo: 110, comp: "drop2", swing: true, line: { position: 7 },
      bars: [
        { chord: "Dm7", solo: seq("F4 A4 C5 A4 G4 B4 D5 B4") },
        { chord: "Dm7", solo: seq("C5 A4 F4 C4 D4 G4 B4 D5") },
        { chord: "Dm7", solo: seq("A4 F4 C4 F4 G4 D4 B3 D4") },
        { chord: "Dm7", solo: seq("F4 A4 G4 B4 D5/2") }
      ]
    },
    "two-five-one": {
      title: "Two pairs through a ii-V-I", tempo: 110, comp: "drop2", swing: true, line: { position: 10 },
      bars: [
        { chord: "Dm7",   solo: seq("C5 A4 F4 A4 B4 G4 D4 G4") },
        { chord: "G7",    solo: seq("F4 A4 C5 A4 B4 D5 B4 G4") },
        { chord: "Cmaj7", solo: seq("G4 B4 D5 B4 C5 E5 C5 A4") },
        { chord: "Cmaj7", solo: seq("D5 B4 A4 C5 E5/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: two triads, then the next two", tempo: 96, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4 A4 C5/4 D5 B4 G4/4") },
        { chord: "G7",    solo: seq("A4 C5 F4/4 G4 B4 D5/4") },
        { chord: "Cmaj7", solo: seq("E5/4 C5 A4 B4/4 G4/4") },
        { chord: "Cmaj7", solo: seq("D5/4 B4/4 C5/2") },
        { chord: "Dm7",   solo: seq("D5/4 B4 G4 A4/4 F4/4") },
        { chord: "G7",    solo: seq("D4 G4 B4/4 A4 F4/4.") },
        { chord: "Cmaj7", solo: seq("E4 A4 C5/4 B4 D5 G4/4") },
        { chord: "Cmaj7", solo: seq("E4/1") }
      ]
    }
  },

  "octaves": {
    "octaves": {
      title: "A melody in octaves", tempo: 100, comp: "drop2", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("D3/4+D4 F3/4+F4 A3/4.+A4 G3+G4") },
        { chord: "C7",    solo: seq("Bb3/4+Bb4 A3+A4 G3+G4 E3/2+E4") },
        { chord: "Fmaj7", solo: seq("A3/4+A4 C4/4+C5 E4/4.+E5 D4+D5") },
        { chord: "Fmaj7", solo: seq("A3/2+A4 r/2") }
      ]
    },
    "thirds-and-sixths": {
      title: "Thirds, then sixths", tempo: 100, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/4+A4 E4/4+G4 D4/4+F4 C4/4+E4") },
        { chord: "G7",    solo: seq("B3/4+D4 D4/4+F4 F4/4+A4 G4/4+B4") },
        { chord: "Cmaj7", solo: seq("B3/4+G4@2 C4/4+A4 E4/4+C5 D4/4+B4") },
        { chord: "Cmaj7", solo: seq("E4/2+C5 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one melody in octaves, then in sixths", tempo: 88, comp: "drop2", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("F3/4+F4 G3/4+G4 Bb3/2+Bb4") },
        { chord: "C7",    solo: seq("A3/4+A4 G3/4+G4 E3/2+E4") },
        { chord: "Fmaj7", solo: seq("A3/4+A4 C4/4+C5 D4/2+D5") },
        { chord: "Fmaj7", solo: seq("A3/1+A4") },
        { chord: "Gm7",   solo: seq("A3/4+F4 Bb3/4+G4 D4/2+Bb4") },
        { chord: "C7",    solo: seq("C4/4+A4 Bb3/4+G4 G3/2+E4") },
        { chord: "Fmaj7", solo: seq("C4/4+A4 E4/4+C5 F4/2+D5") },
        { chord: "Fmaj7", solo: seq("C4/1+A4") }
      ]
    }
  },
  "say-it-again": {
    "tune": {
      title: "Say It Again", tempo: 100, comp: "drop2", swing: true, line: { open: 20 },
      bars: [
        { chord: "Fmaj7",  solo: seq("C5/4. Bb4 A4/4 G4/4") },
        { chord: "D7",     solo: seq("F#4/2. r/4") },
        { chord: "Gm7",    solo: seq("D5/4. C5 Bb4/4 F4 D#4") },
        { chord: "C7",     solo: seq("E4/2. r/4") },
        { chord: "Fmaj7",  solo: seq("C5/4. Bb4 A4/4 G4/4") },
        { chord: "D7",     solo: seq("F#4 A4 C5/4@2 E5/2") },
        { chord: "Gm7",    solo: seq("D5 C#5 C5 Bb4 A4/2") },
        { chord: "C7",     solo: seq("Bb4/4 G4/4 E4/4 r Eb4") },
        { chord: "Cm7",    solo: seq("r/4 r G4 Bb4/4 D5/4") },
        { chord: "F7",     solo: seq("C5/4 A4/4 r/4 r D5") },
        { chord: "Bbmaj7", solo: seq("F4 Bb4 D5/4 G4@3 C5@2 E5/4") },
        { chord: "Bbmaj7", solo: seq("D5/4. C5 A4/2") },
        { chord: "Gm7",    solo: seq("D4/4.+D5 C4+C5 Bb3/4+Bb4 A3/4+A4") },
        { chord: "C7",     solo: seq("G3/4+G4 Bb3/4+Bb4 E3/2+E4") },
        { chord: "Fmaj7",  solo: seq("F4/4+D5 E4/4+C5 C4/2+A4") },
        { chord: "Fmaj7",  solo: seq("A3/1+F4") }
      ]
    }
  }
};
