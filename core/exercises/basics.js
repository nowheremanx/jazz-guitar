/* Exercises for the Basics section. Original lines written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;

module.exports = {
  "fretboard": {
    "octave-shapes": {
      title: "Octave shapes", tempo: 90, comp: "drop2",
      bars: [
        { chord: "Cmaj7", solo: seq("C4/4@3 C5/4@1 C4/4@3 C5/4@1") },
        { chord: "Am7",   solo: seq("A3/4@4 A4/4@2 A3/4@4 A4/4@2") },
        { chord: "Dm7",   solo: seq("D4/4@3 D5/4@1 D4/4@3 D5/4@1") },
        { chord: "G7",    solo: seq("G3/4@5 G4/4@3 G3/4@5 G4/4@3") }
      ]
    },
    "two-positions": {
      title: "One phrase in two positions", tempo: 100, comp: "drop2",
      bars: [
        { chord: "Dm7", solo: seq("D4@3 F4@2 A4@1 C5@1 A4/4@1 F4/4@2") },
        { chord: "G7",  solo: seq("B4/4@1 G4@2 F4@2 D4/2@3") },
        { chord: "Dm7", solo: seq("D4@4 F4@3 A4@2 C5@2 A4/4@2 F4/4@3") },
        { chord: "G7",  solo: seq("B4/4@2 G4@3 F4@3 D4/2@4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a tune, then the tune in octaves", tempo: 84, comp: "drop2",
      bars: [
        { chord: "Cmaj7", solo: seq("E4/4 G4/4 B4/4. A4") },
        { chord: "Am7",   solo: seq("G4/2 E4/2") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/4. B4") },
        { chord: "G7",    solo: seq("A4/4 B4/4 G4/2") },
        { chord: "Cmaj7", solo: seq("E3/4+E4 G3/4+G4 B3/4.+B4 A3+A4") },
        { chord: "Am7",   solo: seq("G3/2+G4 E3/2+E4") },
        { chord: "Dm7",   solo: seq("F3/4+F4 A3/4+A4 C4/4.+C5 B3+B4") },
        { chord: "G7",    solo: seq("A3/4+A4 B3/4+B4 G3/2+G4") }
      ]
    }
  },

  "intervals": {
    "from-c": {
      title: "Every interval above C", tempo: 90, comp: "drop2", line: { position: 5 },
      bars: [
        { chord: "Cmaj7", solo: seq("C4 D4 C4 E4@2 C4 F4 C4 G4") },
        { chord: "Cmaj7", solo: seq("C4 A4 C4 B4 C5/2") },
        { chord: "Cmaj7", solo: seq("C5 B4 C5 A4 C5 G4 C5 F4") },
        { chord: "Cmaj7", solo: seq("C5 E4 C5 D4 C4/2") }
      ]
    },
    "thirds": {
      title: "The scale in thirds", tempo: 110, comp: "drop2",
      bars: [
        { chord: "Dm7",   solo: seq("F4 A4 G4 B4 A4 C5 B4 D5") },
        { chord: "G7",    solo: seq("F5 D5 E5 C5 D5 B4 C5 A4") },
        { chord: "Cmaj7", solo: seq("B4 G4 A4 F4 G4 E4 F4 D4") },
        { chord: "Cmaj7", solo: seq("E4/2 G4/4 E4/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: leaps of a sixth", tempo: 88, comp: "drop2", line: { position: 7 },
      bars: [
        { chord: "Cmaj7", solo: seq("E4/4 C5/2 B4/4") },
        { chord: "Am7",   solo: seq("C4/4 A4/2 G4/4") },
        { chord: "Fmaj7", solo: seq("F4/4 D5/2 C5/4") },
        { chord: "G7",    solo: seq("B3/4@4 G4/2 F4/4") },
        { chord: "Cmaj7", solo: seq("E4/4 C5/4. B4 A4/4") },
        { chord: "Am7",   solo: seq("G4/2 E4/2") },
        { chord: "Fmaj7", solo: seq("F4/4 D5/4. C5 A4/4") },
        { chord: "G7",    solo: seq("B4/4 G4/4 F4/2") }
      ]
    }
  },

  "major-scale": {
    "seventh-position": {
      title: "C major in seventh position", tempo: 100, comp: "drop2", line: { position: 7 },
      bars: [
        { chord: "Cmaj7", solo: seq("E3 F3 G3 A3 B3 C4 D4 E4") },
        { chord: "Dm7",   solo: seq("F4 G4 A4 B4 C5 D5 C5 B4") },
        { chord: "G7",    solo: seq("A4 G4 F4 E4 D4 C4 B3 A3") },
        { chord: "Cmaj7", solo: seq("G3 F3 E3 G3 C4/2") }
      ]
    },
    "second-position": {
      title: "C major in second position", tempo: 100, comp: "drop2", line: { position: 2 },
      bars: [
        { chord: "Am7",   solo: seq("G4 F4 E4 D4 C4 B3 A3 G3") },
        { chord: "Dm7",   solo: seq("D3 E3 F3 G3 A3 B3 C4 D4") },
        { chord: "G7",    solo: seq("F4 E4 D4 C4 B3 A3 G3 F3") },
        { chord: "Cmaj7", solo: seq("E3 F3 G3 A3 B3 C4 D4 E4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a tune in seventh position", tempo: 92, comp: "drop2", line: { position: 7 },
      bars: [
        { chord: "Cmaj7", solo: seq("C4/4 D4 E4 G4/2") },
        { chord: "Fmaj7", solo: seq("A4/4. G4 F4/2") },
        { chord: "Cmaj7", solo: seq("E4/4 F4 G4 A4/4 G4/4") },
        { chord: "Am7",   solo: seq("C4/4. D4 E4/2") },
        { chord: "Dm7",   solo: seq("F4/4 G4 A4 C5/4 A4/4") },
        { chord: "G7",    solo: seq("B4/4. A4 G4/2") },
        { chord: "Cmaj7", solo: seq("E4/4 D4/4 C4/2") },
        { chord: "G7",    solo: seq("r/2 G3/4 B3/4") }
      ]
    }
  },

  "keys": {
    "sharps": {
      title: "One sharp at a time", tempo: 100, comp: "drop2", line: { position: 7 },
      bars: [
        { chord: "Cmaj7", solo: seq("C4 D4 E4 G4 B4 G4 E4 D4") },
        { chord: "Gmaj7", solo: seq("G3 A3 B3 D4 F#4 D4 B3 A3") },
        { chord: "Dmaj7", solo: seq("D4 E4 F#4 A4 C#5 A4 F#4 E4") },
        { chord: "Amaj7", solo: seq("A3 B3 C#4 E4 G#4 E4 C#4 B3") }
      ]
    },
    "flats": {
      title: "One flat at a time", tempo: 100, comp: "drop2", line: { position: 5 },
      bars: [
        { chord: "Cmaj7",  solo: seq("C4 D4 E4 F4 G4 F4 E4 D4") },
        { chord: "Fmaj7",  solo: seq("F4 G4 A4 Bb4 C5 Bb4 A4 G4") },
        { chord: "Bbmaj7", solo: seq("Bb3 C4 D4 Eb4 F4 Eb4 D4 C4") },
        { chord: "Ebmaj7", solo: seq("Eb4 F4 G4 Ab4 Bb4 Ab4 G4 F4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one tune in C, then in G", tempo: 96, comp: "drop2",
      bars: [
        { chord: "Cmaj7", solo: seq("E4/4 G4/4 B4/2") },
        { chord: "Am7",   solo: seq("A4/4. G4 E4/2") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/4 B4/4") },
        { chord: "G7",    solo: seq("A4/4 F4/4 D4/2") },
        { chord: "Gmaj7", solo: seq("B3/4@4 D4/4 F#4/2") },
        { chord: "Em7",   solo: seq("E4/4. D4 B3/2") },
        { chord: "Am7",   solo: seq("C4/4 E4/4 G4/4 F#4/4") },
        { chord: "D7 G7", solo: seq("E4/4 F#4/4 F4/2") }
      ]
    }
  },

  "triads": {
    "c-inversions": {
      title: "C major up the top strings", tempo: 90, comp: "triad",
      bars: [
        { chord: "C", voicing: "x x x 5 5 3",   solo: seq("C4/4@3 E4/4@2 G4/4@1 E4/4@2") },
        { chord: "C", voicing: "x x x 9 8 8",   solo: seq("E4/4@3 G4/4@2 C5/4@1 G4/4@2") },
        { chord: "C", voicing: "x x x 12 13 12", solo: seq("G4/4@3 C5/4@2 E5/4@1 C5/4@2") },
        { chord: "C", voicing: "x x x 9 8 8",   solo: seq("C5/4@1 G4/4@2 E4/2@3") }
      ]
    },
    "closest-shape": {
      title: "I-vi-ii-V with the closest triads", tempo: 100, comp: "triad",
      bars: [
        { chord: "C",  voicing: "x x 5 5 5 x", solo: seq("G3@4 C4@3 E4@2 C4@3 G3@4 C4@3 E4/4@2") },
        { chord: "Am", voicing: "x x 7 5 5 x", solo: seq("A3@4 C4@3 E4@2 C4@3 A3@4 C4@3 E4/4@2") },
        { chord: "Dm", voicing: "x x 7 7 6 x", solo: seq("A3@4 D4@3 F4@2 D4@3 A3@4 D4@3 F4/4@2") },
        { chord: "G",  voicing: "x x 9 7 8 x", solo: seq("B3@4 D4@3 G4@2 D4@3 B3@4 D4@3 G4/4@2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a melody on top of the triads", tempo: 80, comp: "none",
      bars: [
        { chord: "C",  solo: seq("x-x-x-9-8-8/4. D5@1 x-x-x-12-13-12/2") },
        { chord: "Am", solo: seq("x-x-x-14-13-12/4. D5@1 x-x-x-9-10-8/2") },
        { chord: "Dm", solo: seq("x-x-x-10-10-10/4. E5@1 x-x-x-14-15-13/2") },
        { chord: "G",  solo: seq("x-x-x-12-12-10/4. C5@1 x-x-x-7-8-7/2") }
      ]
    }
  },

  "swing": {
    "straight-then-swung": {
      title: "Straight, then swung", tempo: 120, comp: ["shell", "drop2"], compRhythm: "four",
      bars: [
        { chord: "Dm7", swing: false, solo: seq("A4 G4 F4 E4 D4 F4 A4 C5") },
        { chord: "G7",  swing: false, solo: seq("B4 G4 F4 D4 B3@3 D4 F4 G4") },
        { chord: "Dm7", swing: true,  solo: seq("A4 G4 F4 E4 D4 F4 A4 C5") },
        { chord: "G7",  swing: true,  solo: seq("B4 G4 F4 D4 B3@3 D4 F4 G4") }
      ]
    },
    "anticipations": {
      title: "Off the beat", tempo: 130, comp: ["shell", "drop2"], compRhythm: "four", swing: true,
      bars: [
        { chord: "Cmaj7", solo: seq("r/4 G4 E4 B4/4 r A4") },
        { chord: "A7",    solo: seq("r/4 C#5 A4 G4/4 r F4") },
        { chord: "Dm7",   solo: seq("r/4 A4 F4 C5/4 r B4") },
        { chord: "G7",    solo: seq("r/4 D5 B4 F4/4 r E4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a riff and its answer", tempo: 120, comp: ["shell", "drop2"], compRhythm: "four", swing: true,
      bars: [
        { chord: "Cmaj7", solo: seq("r/4 G4 A4 C5/4 A4/4") },
        { chord: "A7",    solo: seq("r C#5/4 A4 G4/4 r/4") },
        { chord: "Dm7",   solo: seq("r/4 A4 C5 D5/4 C5/4") },
        { chord: "G7",    solo: seq("r B4/4 G4 F4/4 r E4") },
        { chord: "Cmaj7", solo: seq("r/4 G4 A4 C5/4 A4/4") },
        { chord: "A7",    solo: seq("r C#5/4 A4 G4/4 r F4") },
        { chord: "Dm7",   solo: seq("r/4 A4 G4 F4/4 D4/4") },
        { chord: "G7",    solo: seq("B3/4 D4/4 F4/4. E4") }
      ]
    }
  },
  "position-seven": {
    "tune": {
      title: "Position Seven", tempo: 112, comp: ["shell", "drop2"], compRhythm: "four", swing: true, line: { open: 20 },
      bars: [
        { chord: "Cmaj7", solo: seq("E4/4@3 G4/4 C5/4. B4") },
        { chord: "Am7",   solo: seq("A4/2 r/2") },
        { chord: "Dm7",   solo: seq("F4/4@3 A4/4 D5/4. C5") },
        { chord: "G7",    solo: seq("B4/2 r/2") },
        { chord: "Cmaj7", solo: seq("E4/4 G4/4 C5/2") },
        { chord: "Am7",   solo: seq("r D5 C5 A4 G4/2") },
        { chord: "Dm7 G7", solo: seq("F4/4 A4/4 B4/4 D5/4") },
        { chord: "Cmaj7", solo: seq("C5/2 r/2") },
        { chord: "Fmaj7", voicing: "x x x 10 10 8", solo: seq("x-x-x-10-10-8/4 r x-x-x-10-10-8/4. r/4") },
        { chord: "Em7",   voicing: "x x x 9 8 7",   solo: seq("x-x-x-9-8-7/4 r x-x-x-9-8-7/4. r/4") },
        { chord: "Dm7",   voicing: "x x x 7 6 5",   solo: seq("x-x-x-7-6-5/4 r x-x-x-7-6-5/4. r/4") },
        { chord: "G7",    voicing: "x x x 7 8 7",   solo: seq("x-x-x-7-8-7/4 r x-x-x-7-8-7/4. r/4") },
        { chord: "Cmaj7", solo: seq("E3/4@5+E4 G3/4@5+G4 C4/4.@4+C5 B3@4+B4") },
        { chord: "Am7",   solo: seq("A3/2@4+A4 r/2") },
        { chord: "Dm7 G7", solo: seq("F4/4 A4/4 B4/4 D5/4") },
        { chord: "Cmaj7", solo: seq("C5/2 r/2") }
      ]
    }
  }
};
