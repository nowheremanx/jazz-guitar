/* Exercises for the Jazz Scales section. Original lines written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;

module.exports = {
  "chord-scales": {
    "from-the-root": {
      title: "Three scales from one key", tempo: 100, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("D4 E4 F4 G4 A4 B4 C5 A4") },
        { chord: "G7",    solo: seq("G4 A4 B4 C5 D5 E5 F5 D5") },
        { chord: "Cmaj7", solo: seq("C5 D5 E5 F5 G5 E5 B4 D5") },
        { chord: "Cmaj7", solo: seq("C5/2 G4/2") }
      ]
    },
    "fourth-off-the-beat": {
      title: "The fourth between two thirds", tempo: 110, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("D4 E4 F4 G4 A4 B4 C5 A4") },
        { chord: "G7",    solo: seq("B4 C5 B4 G4 F4 E4 D4 F4") },
        { chord: "Cmaj7", solo: seq("E4 F4 E4 D4 C4 D4 E4 G4") },
        { chord: "Cmaj7", solo: seq("B4/2 G4/4 r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: scale steps between chord tones", tempo: 96, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("A4/4. B4 C5/2") },
        { chord: "G7",    solo: seq("B4/4. A4 G4/2") },
        { chord: "Cmaj7", solo: seq("E4/4. F4 G4/2") },
        { chord: "Cmaj7", solo: seq("G4/4. A4 B4/2") },
        { chord: "Dm7",   solo: seq("D5/4. C5 A4/2") },
        { chord: "G7",    solo: seq("B4/4. C5 D5/2") },
        { chord: "Cmaj7", solo: seq("E5/4. D5 C5/4 B4/4") },
        { chord: "Cmaj7", solo: seq("C5/1") }
      ]
    }
  },

  "modes": {
    "dorian": {
      title: "Dorian: the sixth", tempo: 110, comp: "drop2",
      bars: [
        { chord: "Dm7", solo: seq("D4 E4 F4 A4 B4/4 A4/4") },
        { chord: "Dm7", solo: seq("C5 B4 A4 F4 E4 D4 E4/4") },
        { chord: "Dm7", solo: seq("D4 F4 A4 C5 B4 A4 G4 F4") },
        { chord: "Dm7", solo: seq("G4 B4 A4 F4 D4/2") }
      ]
    },
    "lydian": {
      title: "Lydian: the raised fourth", tempo: 100, comp: "drop2", line: { position: 5 },
      bars: [
        { chord: "Cmaj7", solo: seq("C4 E4 G4 B4 C5 B4 G4 E4") },
        { chord: "Fmaj7", solo: seq("F4 A4 B4 C5 A4/4 B4/4") },
        { chord: "Cmaj7", solo: seq("C5 B4 G4 E4 D4 E4 G4 B4") },
        { chord: "Fmaj7", solo: seq("A4/4 B4/4 E4/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one note, two colours", tempo: 96, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("D5/4 A4/4 B4/2") },
        { chord: "Dm7",   solo: seq("A4/4. G4 F4/2") },
        { chord: "Fmaj7", solo: seq("A4/4 C5/4 B4/2") },
        { chord: "Fmaj7", solo: seq("A4/4. G4 E4/2") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 B4/2") },
        { chord: "Dm7",   solo: seq("C5/4. B4 A4/2") },
        { chord: "Fmaj7", solo: seq("E5/4 C5/4 B4/2") },
        { chord: "Fmaj7", solo: seq("A4/1") }
      ]
    }
  },

  "melodic-minor": {
    "lydian-dominant": {
      title: "Lydian dominant on II7", tempo: 110, comp: "drop2",
      bars: [
        { chord: "Cmaj7", solo: seq("E4 G4 B4 D5 C5 B4 A4 F#4") },
        { chord: "D9",    solo: seq("E4 F#4 G#4 A4 C5 B4 G#4/4") },
        { chord: "Dm7",   solo: seq("A4 G4 F4 E4 D4 F4 A4 C5") },
        { chord: "G7",    solo: seq("B4 G4 F4 D4 B3/4 D4/4") }
      ]
    },
    "altered": {
      title: "The altered scale on V", tempo: 110, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("F4 A4 C5 E5 D5 C5 A4 F4") },
        { chord: "G7#9",  solo: seq("F5 Eb5 Db5 B4 Bb4 B4 Ab4/4") },
        { chord: "Cmaj7", solo: seq("G4/4 E4 C4 D4 E4 G4 B4") },
        { chord: "Cmaj7", solo: seq("D5 B4 G4 E4 G4/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a raised eleven and an altered five", tempo: 96, comp: "drop2",
      bars: [
        { chord: "Cmaj7",    solo: seq("E4/4 G4/4 A4/2") },
        { chord: "D9",       solo: seq("A4/4 F#4/4 G#4/2") },
        { chord: "Dm7",      solo: seq("A4/4 C5/4 F4/2") },
        { chord: "G7#9",     solo: seq("B4/4 Bb4/4 Ab4/2") },
        { chord: "Cmaj7",    solo: seq("G4/4 E4/4 B4/2") },
        { chord: "D9",       solo: seq("C5/4 A4/4 G#4/2") },
        { chord: "Dm7 G7#9", solo: seq("A4/4 F4/4 Eb4/4 Db4/4") },
        { chord: "Cmaj7",    solo: seq("C4/1") }
      ]
    }
  },

  "harmonic-minor": {
    "phrygian-dominant": {
      title: "Phrygian dominant on V of minor", tempo: 100, comp: "drop2",
      bars: [
        { chord: "Dm7b5",  solo: seq("Ab4 G4 F4 Eb4 D4 F4 Ab4 C5") },
        { chord: "G7b9",   solo: seq("D5 C5 B4 Ab4 G4 F4 Eb4 D4") },
        { chord: "Cm(maj7)", solo: seq("Eb4 F4 G4 B4 C5/4 G4/4") },
        { chord: "Cm(maj7)", solo: seq("F4 Eb4 D4 B3 C4/2") }
      ]
    },
    "diminished-inside": {
      title: "The diminished chord inside V7b9", tempo: 100, comp: ["drop2", "triad"],
      bars: [
        { chord: "Bm7b5", solo: seq("D4 F4 A4 C5 B4 A4 G#4 F4") },
        { chord: "E7b9",  solo: seq("E4 G#4 B4 D5 F5 D5 B4 G#4") },
        { chord: "Am",    solo: seq("A4/4 C5 E5 D5 C5 B4 G#4") },
        { chord: "Am",    solo: seq("A4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a minor ii-V-i in A", tempo: 92, comp: ["drop2", "triad"],
      bars: [
        { chord: "Bm7b5", solo: seq("F4/4 A4/4 D5/2") },
        { chord: "E7b9",  solo: seq("C5/4 B4/4 F4/2") },
        { chord: "Am",    solo: seq("E4/4 A4/4 C5/2") },
        { chord: "Am",    solo: seq("B4/4. A4 E4/2") },
        { chord: "Bm7b5", solo: seq("D5/4 B4/4 A4/2") },
        { chord: "E7b9",  solo: seq("G#4/4 B4/4 D5/4 F5/4") },
        { chord: "Am",    solo: seq("E5/4 C5/4 A4/2") },
        { chord: "Am",    solo: seq("A4/1") }
      ]
    }
  },

  "bebop": {
    "dominant-bebop": {
      title: "The dominant and major bebop scales", tempo: 120, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4 A4 C5 E5 D5 C5 A4 F4") },
        { chord: "G7",    solo: seq("G4 F#4 F4 E4 D4 C4 B3 A3") },
        { chord: "Cmaj7", solo: seq("G3 B3 C4 E4 G4 A4 B4 D5") },
        { chord: "Cmaj7", solo: seq("C5 B4 A4 G#4 G4 F4 E4 D4") }
      ]
    },
    "from-the-third": {
      title: "Down from the third", tempo: 120, comp: "drop2", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("D4 F4 A4 Bb4 C5 D5 F5 D5") },
        { chord: "C7",    solo: seq("E5 D5 C5 B4 Bb4 A4 G4 F4") },
        { chord: "Fmaj7", solo: seq("E4 F4 A4 C5 E5 D5 C5 A4") },
        { chord: "Fmaj7", solo: seq("C5 Bb4 A4 G4 F4 E4 D4 C#4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: short bebop tails", tempo: 112, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("D5/4 A4/4 C5/2") },
        { chord: "G7",    solo: seq("B4/4 G4 F#4 F4/4 D4/4") },
        { chord: "Cmaj7", solo: seq("E4/2. G4/4") },
        { chord: "Cmaj7", solo: seq("A4 G#4 G4 E4 C4/2") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/2") },
        { chord: "G7",    solo: seq("D5 C5 B4 A4 G4 F#4 F4 D4") },
        { chord: "Cmaj7", solo: seq("E4/2 G4/2") },
        { chord: "Cmaj7", solo: seq("C5/2 r/2") }
      ]
    }
  },

  "symmetric": {
    "half-whole": {
      title: "Half-whole on V7b9", tempo: 100, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("D4 F4 A4 C5 B4 A4 F4 A4") },
        { chord: "G7b9",  solo: seq("G4 Ab4 Bb4 B4 Db5 D5 E5 F5") },
        { chord: "Cmaj7", solo: seq("E5 D5 C5 B4 G4 A4 B4 D5") },
        { chord: "Cmaj7", solo: seq("C5/2 r/2") }
      ]
    },
    "whole-tone": {
      title: "Whole-tone on V7#5", tempo: 100, comp: "drop2",
      bars: [
        { chord: "Gm7",   solo: seq("D4 F4 A4 Bb4 D5 F5 E5 D5") },
        { chord: "C7#5",  solo: seq("C5 Bb4 G#4 F#4 E4 F#4 G#4 Bb4") },
        { chord: "Fmaj7", solo: seq("A4 G4 F4 E4 C4 E4 G4 A4") },
        { chord: "Fmaj7", solo: seq("F4/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: diminished and whole-tone colours", tempo: 92, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("F4/4 A4/4 D5/2") },
        { chord: "G7b9",  solo: seq("E5/4 Db5/4 Bb4/4 Ab4/4") },
        { chord: "Cmaj7", solo: seq("G4/4 C5/4 E5/2") },
        { chord: "A7b9",  solo: seq("C#5/4 Bb4/4 G4/4 E4/4") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/2") },
        { chord: "G7#5",  solo: seq("B4/4 C#5/4 D#5/2") },
        { chord: "Cmaj7", solo: seq("E5/4 D5/4 B4/2") },
        { chord: "Cmaj7", solo: seq("C5/1") }
      ]
    }
  },

  "pentatonics": {
    "one-shape": {
      title: "One pentatonic over a ii-V-I", tempo: 110, comp: "drop2", line: { position: 7 },
      bars: [
        { chord: "Dm7",   solo: seq("E4 G4 A4 D5 B4 A4 G4 E4") },
        { chord: "G7",    solo: seq("D4 E4 G4 A4 B4 D5 B4 A4") },
        { chord: "Cmaj7", solo: seq("B4 G4 E4 D4 E4 G4 A4 B4") },
        { chord: "Cmaj7", solo: seq("D5/4 B4/4 G4/2") }
      ]
    },
    "altered-pentatonic": {
      title: "A minor third above the root", tempo: 110, comp: "drop2", line: { position: 3 },
      bars: [
        { chord: "Dm7",   solo: seq("C4 D4 F4 G4 A4 F4 G4 A4") },
        { chord: "G7#9",  solo: seq("Bb4 Ab4 F4 Eb4 Db4 Eb4 F4 Ab4") },
        { chord: "Cmaj7", solo: seq("G4 E4 D4 B3 D4 E4 G4 D4") },
        { chord: "Cmaj7", solo: seq("B3/2. r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a pentatonic tune", tempo: 96, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("A4/4 B4 D5 E5/2") },
        { chord: "G7",    solo: seq("D5/4 B4/4 A4/2") },
        { chord: "Cmaj7", solo: seq("B4/4 A4 G4 E4/2") },
        { chord: "Cmaj7", solo: seq("D4/4 E4/4 G4/2") },
        { chord: "Dm7",   solo: seq("A4/4 B4 D5 E5/2") },
        { chord: "G7#9",  solo: seq("F5/4 Eb5 Db5 Bb4/2") },
        { chord: "Cmaj7", solo: seq("B4/4 A4 G4 E4/2") },
        { chord: "Cmaj7", solo: seq("D4/4 E4/4 G4/2") }
      ]
    }
  },
  "colour-wheel": {
    "tune": {
      title: "Colour Wheel", tempo: 104, comp: ["drop2", "triad"], swing: true, line: { open: 20 },
      bars: [
        { chord: "Cmaj7",  solo: seq("G4/4. A4 B4/4 D5/4") },
        { chord: "Fmaj7",  solo: seq("C5/4 B4/4 A4/2") },
        { chord: "Dm7",    solo: seq("F4/4@3 A4/4 B4/4. C5") },
        { chord: "G7b9",   solo: seq("B4/4 Ab4/4 F4/4 D4/4") },
        { chord: "Cmaj7",  solo: seq("E4/2 G4/4 C5/4") },
        { chord: "D9",     solo: seq("F#4/4 A4/4 B4/4 G#4/4") },
        { chord: "Dm7",    solo: seq("A4/2. F4/4") },
        { chord: "G7",     solo: seq("G4 F#4 F4 E4 D4/2") },
        { chord: "Bm7b5",  solo: seq("D5/4. C5 B4/4 F4/4") },
        { chord: "E7b9",   solo: seq("E4/4 F4/4 G#4/4 B4/4") },
        { chord: "Am",     solo: seq("C5/2 A4/4 E4/4") },
        { chord: "Am",     solo: seq("F4/4 G#4/4 A4/2") },
        { chord: "Dm7",    solo: seq("D5/4 B4/4 A4/4 G4/4") },
        { chord: "G7#9",   solo: seq("Bb4/4 Db5/4 Bb4/4 Ab4/4") },
        { chord: "Cmaj7",  solo: seq("G4/4 A4/4 B4/4 D5/4") },
        { chord: "Cmaj7",  solo: seq("E5/2 r/2") }
      ]
    }
  }
};
