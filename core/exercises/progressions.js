/* Exercises for the Progressions section (the ii-V-I lesson keeps its own file). Original lines written for this
   course. CC BY 4.0. */
var seq = require("./seq.js").seq;

module.exports = {
  "ii-v-i": require("./ii-v-i.js"),

  "minor-ii-v-i": {
    "guide-tones": {
      title: "Minor ii-V-i: guide tones", tempo: 100, comp: ["drop3", "drop2"],
      bars: [
        { chord: "Dm7b5", solo: seq("F4/2 C5/2") },
        { chord: "G7b9",  solo: seq("F4/2 B4/2") },
        { chord: "Cm6",   solo: seq("Eb4/2 A4/2") },
        { chord: "Cm6",   solo: seq("G4/2 Eb4/2") }
      ]
    },
    "minor-line": {
      title: "Minor ii-V-i: a line", tempo: 120, comp: ["drop3", "drop2"],
      bars: [
        { chord: "Dm7b5", solo: seq("D4 F4 Ab4 C5 Eb5/4 D5 C5") },
        { chord: "G7b9",  solo: seq("B4 Ab4 F4 D4 B3/4 D4 F4") },
        { chord: "Cm6",   solo: seq("Eb4 G4 A4 C5 D5/4 C5 A4") },
        { chord: "Cm6",   solo: seq("G4/2 F4 Eb4 D4 C4") }
      ]
    }
  },

  "turnarounds": {
    "i-vi-ii-v": {
      title: "I-vi-ii-V", tempo: 120, comp: "drop2",
      bars: [
        { chord: "Cmaj7 Am7", solo: seq("E4 G4 B4 G4 A4 E4 C4 E4") },
        { chord: "Dm7 G7",    solo: seq("D4 F4 A4 C5 B4 G4 F4 D4") },
        { chord: "Cmaj7 Am7", solo: seq("C4 E4 G4 B4 C5 A4 G4 E4") },
        { chord: "Dm7 G7",    solo: seq("F4 A4 C5 E5 D5 B4 G4 F4") }
      ]
    },
    "secondary-dominants": {
      title: "Turnarounds with secondary dominants", tempo: 120, comp: ["rootless", "drop2"],
      bars: [
        { chord: "Cmaj7 A7b9", solo: seq("E4 G4 B4 C5 Bb4 G4 E4 C#4") },
        { chord: "Dm7 G7b9",   solo: seq("D4 F4 A4 C5 B4 Ab4 F4 D4") },
        { chord: "Em7 A7b9",   solo: seq("E4 G4 B4 D5 C#5 Bb4 G4 E4") },
        { chord: "Dm7 G7b9",   solo: seq("F4 A4 C5 E5 D5 B4 Ab4 F4") }
      ]
    }
  },

  "jazz-blues": {
    "guide-tones": {
      title: "Jazz blues in F: guide tones", tempo: 120, comp: ["shell", "drop2"],
      bars: [
        { chord: "F7",       solo: seq("Eb4/2 A4/2") },
        { chord: "Bb7",      solo: seq("D4/2 Ab4/2") },
        { chord: "F7",       solo: seq("Eb4/2 A4/2") },
        { chord: "Cm7 F7",   solo: seq("Bb4/2 A4/2") },
        { chord: "Bb7",      solo: seq("Ab4/2 D4/2") },
        { chord: "Bdim7",    solo: seq("F4/2 D4/2") },
        { chord: "F7",       solo: seq("Eb4/2 A4/2") },
        { chord: "D7",       solo: seq("F#4/2 C5/2") },
        { chord: "Gm7",      solo: seq("Bb4/2 F4/2") },
        { chord: "C7",       solo: seq("E4/2 Bb4/2") },
        { chord: "F7 D7",    solo: seq("A4/2 C5/2") },
        { chord: "Gm7 C7",   solo: seq("Bb4/2 E4/2") }
      ]
    },
    "blues-line": {
      title: "Jazz blues in F: a chorus", tempo: 130, comp: ["shell", "drop2"],
      bars: [
        { chord: "F7",       solo: seq("F4 A4 C5 Eb5 D5/4 C5/4") },
        { chord: "Bb7",      solo: seq("D5 C5 Ab4 F4 D4/4 r/4") },
        { chord: "F7",       solo: seq("r C4 Eb4 E4 F4 A4 C5/4") },
        { chord: "Cm7 F7",   solo: seq("Bb4 G4 Eb4 C4 A4 C5 Eb5/4") },
        { chord: "Bb7",      solo: seq("D5/4 Ab4 F4 D4/4 F4/4") },
        { chord: "Bdim7",    solo: seq("Ab4 B4 D5 B4 Ab4 F4 D4/4") },
        { chord: "F7",       solo: seq("C4/4 F4 A4 C5/2") },
        { chord: "D7",       solo: seq("r A4 F#4 D4 C4 D4 Eb4 E4") },
        { chord: "Gm7",      solo: seq("F4 G4 Bb4 D5 C5/4 Bb4/4") },
        { chord: "C7",       solo: seq("G4/4 E4 G4 Bb4 A4 G4 E4") },
        { chord: "F7 D7",    solo: seq("F4 A4 C5 A4 F#4 A4 C5 Eb5") },
        { chord: "Gm7 C7",   solo: seq("D5 Bb4 G4 F4 E4 G4 Bb4 E4") }
      ]
    }
  }
};
