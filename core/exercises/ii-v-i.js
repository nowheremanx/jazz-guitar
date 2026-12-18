/* Exercises for the ii-V-I lesson, in C. Original lines written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;
var EX_II_V_I = {
  "guide-tones": {
    title: "ii-V-I: guide tones",
    tempo: 100,
    comp: "shell",
    bars: [
      { chord: "Dm7",   solo: [{ note: "F4", dur: 2 }, { note: "C5", dur: 2 }] },
      { chord: "G7",    solo: [{ note: "B4", dur: 2 }, { note: "F4", dur: 2 }] },
      { chord: "Cmaj7", solo: [{ note: "E4", dur: 2 }, { note: "B4", dur: 2 }] },
      { chord: "Cmaj7", solo: [{ note: "C5", dur: 1 }] }
    ]
  },
  "arpeggio-line": {
    title: "ii-V-I: arpeggios with a b9",
    tempo: 120,
    comp: "drop2",
    bars: [
      { chord: "Dm7",   solo: "D4 F4 A4 C5 E5 D5 C5 A4".split(" ").map(function (n) { return { note: n, dur: 8 }; }) },
      { chord: "G7",    solo: "B3 D4 F4 A4 Ab4 F4 D4 B3".split(" ").map(function (n) { return { note: n, dur: 8 }; }) },
      { chord: "Cmaj7", solo: "C4 E4 G4 B4 D5 B4 G4 E4".split(" ").map(function (n) { return { note: n, dur: 8 }; }) },
      { chord: "Cmaj7", solo: [{ note: "E4", dur: 4 }, { note: "D4", dur: 8 }, { note: "C4", dur: 8 }, { rest: true, dur: 2 }] }
    ]
  },
  "bonus": {
    title: "Bonus phrase: guide tones you can sing", tempo: 100, comp: "drop2",
    bars: [
      { chord: "Dm7",   solo: seq("F4/4. A4 C5/2") },
      { chord: "G7",    solo: seq("B4/2 Ab4/4 F4/4") },
      { chord: "Cmaj7", solo: seq("E4/4. G4 B4/2") },
      { chord: "Cmaj7", solo: seq("A4/4 G4/4 E4/2") },
      { chord: "Dm7",   solo: seq("C5/2 A4/4 F4/4") },
      { chord: "G7",    solo: seq("B4/4. D5 Ab4/4 F4/4") },
      { chord: "Cmaj7", solo: seq("E4/4 G4/4 B4/4 D5/4") },
      { chord: "Cmaj7", solo: seq("C5/1") }
    ]
  }
};
if (typeof module !== "undefined" && module.exports) module.exports = EX_II_V_I;
