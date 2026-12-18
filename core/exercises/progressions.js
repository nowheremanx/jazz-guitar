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
    },
    "bonus": {
      title: "Bonus phrase: the ii-V-I tune in minor", tempo: 100, comp: ["drop3", "drop2"],
      bars: [
        { chord: "Dm7b5", solo: seq("F4/4. Ab4 C5/2") },
        { chord: "G7b9",  solo: seq("B4/2 Ab4/4 F4/4") },
        { chord: "Cm6",   solo: seq("Eb4/4. G4 C5/2") },
        { chord: "Cm6",   solo: seq("A4/4 G4/4 Eb4/2") },
        { chord: "Dm7b5", solo: seq("C5/2 Ab4/4 F4/4") },
        { chord: "G7b9",  solo: seq("B4/4. D5 Ab4/4 F4/4") },
        { chord: "Cm6",   solo: seq("Eb4/4 G4/4 A4/4 D5/4") },
        { chord: "Cm6",   solo: seq("C5/1") }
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
    },
    "bonus": {
      title: "Bonus phrase: a turnaround that leans", tempo: 104, comp: ["rootless", "drop2"],
      bars: [
        { chord: "Cmaj7 Am7",  solo: seq("E4/4. G4 A4/2") },
        { chord: "Dm7 G7",     solo: seq("F4/4. A4 B4/2") },
        { chord: "Cmaj7 A7b9", solo: seq("C5/4. B4 Bb4/2") },
        { chord: "Dm7 G7b9",   solo: seq("A4/4. F4 Ab4/2") },
        { chord: "Em7 A7b9",   solo: seq("G4/4. B4 Bb4/2") },
        { chord: "Dm7 G7b9",   solo: seq("A4/4. C5 B4/2") },
        { chord: "Cmaj7 Am7",  solo: seq("C5/4. G4 A4/2") },
        { chord: "Dm7 G7",     solo: seq("F4/4. A4 B4/2") }
      ]
    }
  },

  "backdoor": {
    "front-and-back": {
      title: "The front door and the back door", line: { position: 10 }, tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4 A4 C5 E5 D5/4 C5/4") },
        { chord: "G7",    solo: seq("B4 D5 F5 D5 B4/4 G4/4") },
        { chord: "Cmaj7", solo: seq("C5/4 B4 G4 E4/2") },
        { chord: "Cmaj7", solo: seq("G4/2 r/2") },
        { chord: "Fm7",   solo: seq("Ab4 C5 Eb5 C5 F4/2") },
        { chord: "Bb7",   solo: seq("D4 F4 Ab4 C5 Bb4/4 Ab4/4") },
        { chord: "Cmaj7", solo: seq("G4/4 E4 G4 B4/2") },
        { chord: "Cmaj7", solo: seq("C5/2 r/2") }
      ]
    },
    "turnaround": {
      title: "The backdoor turnaround", line: { position: 10 }, tempo: 110, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7 Am7", solo: seq("G4/4 B4/4 C5/4 G4/4") },
        { chord: "Fm7 Bb7",   solo: seq("Ab4/4 Eb5/4 D5/4 Ab4/4") },
        { chord: "Cmaj7 Am7", solo: seq("G4/4 E5/4 C5/4 G4/4") },
        { chord: "Fm7 Bb7",   solo: seq("Ab4 C5 Eb5 F5 D5 C5 Bb4 Ab4") },
        { chord: "Em7 A7",    solo: seq("G4/4 D5/4 C#5/4 G4/4") },
        { chord: "Dm7 G7",    solo: seq("F4/4 C5/4 B4/4 F4/4") },
        { chord: "Cmaj7 Am7", solo: seq("E5/4 B4/4 C5/4 G4/4") },
        { chord: "Fm7 Bb7",   solo: seq("Ab4 C5 Eb5 F5 D5 C5 Bb4 Ab4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: two doors into C", tempo: 96, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/4. A4 C5/2") },
        { chord: "G7",    solo: seq("B4/4. G4 F4/2") },
        { chord: "Cmaj7", solo: seq("E4/1") },
        { chord: "Cmaj7", solo: seq("r/2 r/4 C5/4") },
        { chord: "Fm7",   solo: seq("Ab4/4. C5 Eb5/2") },
        { chord: "Bb7",   solo: seq("D5/4. Bb4 Ab4/2") },
        { chord: "Cmaj7", solo: seq("G4/1") },
        { chord: "Cmaj7", solo: seq("E4/2 r/2") }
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
    },
    "bonus": {
      title: "Bonus phrase: a blues tune in F", tempo: 112, comp: ["shell", "drop2"], swing: true,
      bars: [
        { chord: "F7",     solo: seq("F4/4. A4 C5/4 A4/4") },
        { chord: "Bb7",    solo: seq("Ab4/2 F4/2") },
        { chord: "F7",     solo: seq("F4/4. A4 C5/4 Eb5/4") },
        { chord: "Cm7 F7", solo: seq("D5/4 Bb4/4 A4/2") },
        { chord: "Bb7",    solo: seq("Ab4/4. F4 D4/2") },
        { chord: "Bdim7",  solo: seq("F4/4. Ab4 B4/2") },
        { chord: "F7",     solo: seq("C5/4. A4 F4/2") },
        { chord: "D7",     solo: seq("F#4/4. A4 C5/2") },
        { chord: "Gm7",    solo: seq("Bb4/2 A4/4 G4/4") },
        { chord: "C7",     solo: seq("Bb4/4. G4 E4/2") },
        { chord: "F7 D7",  solo: seq("F4/4 A4/4 F#4/4 A4/4") },
        { chord: "Gm7 C7", solo: seq("Bb4/4 A4/4 G4/4 E4/4") }
      ]
    }
  },
  "rhythm-changes": {
    "a-section": {
      title: "Rhythm changes: the A section", tempo: 140, comp: ["drop2", "shell"], swing: true, line: { position: 10 },
      bars: [
        { chord: "Bb6 G7",     solo: seq("D5 C5 Bb4 G4 F4 Ab4 B4 D5") },
        { chord: "Cm7 F7",     solo: seq("Eb5 D5 C5 Bb4 A4 C5 Eb5 E5") },
        { chord: "Dm7 G7",     solo: seq("F5 E5 D5 C5 B4 G4 F4 Ab4") },
        { chord: "Cm7 F7",     solo: seq("G4 Bb4 C5 Eb5 D5 C5 A4 F4") },
        { chord: "Fm7 Bb7",    solo: seq("Eb4 F4 Ab4 C5 D5 C5 Bb4 Ab4") },
        { chord: "Eb6 Edim7",  solo: seq("G4 Bb4 C5 Eb5 Db5 Bb4 G4 E4") },
        { chord: "Dm7 G7",     solo: seq("F4 A4 C5 A4 B4 G4 F4 D4") },
        { chord: "Cm7 F7",     solo: seq("Eb4 G4 Bb4 G4 A4 C5 Eb5 C5") }
      ]
    },
    "bridge": {
      title: "Rhythm changes: the bridge", tempo: 140, comp: ["shell", "drop2"], swing: true,
      bars: [
        { chord: "D7", solo: seq("D5/4 C5 A4 F#4/4 A4 C5") },
        { chord: "D7", solo: seq("E5 D5 C5 A4 F#4 A4 C5/4") },
        { chord: "G7", solo: seq("B4/4 A4 F4 D4/4 F4 A4") },
        { chord: "G7", solo: seq("Ab4 G4 F4 D4 B3 D4 F4/4") },
        { chord: "C7", solo: seq("E4/4 G4 Bb4 D5/4 C5 Bb4") },
        { chord: "C7", solo: seq("Db5 C5 Bb4 G4 E4 G4 Bb4/4") },
        { chord: "F7", solo: seq("A4/4 C5 Eb5 G5/4 F5 Eb5") },
        { chord: "F7", solo: seq("Gb5 F5 Eb5 C5 A4 C5 Eb5/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: an A section to sing", tempo: 120, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Bb6 G7",    solo: seq("D5/4. Bb4 B4/2") },
        { chord: "Cm7 F7",    solo: seq("C5/4. Bb4 A4/2") },
        { chord: "Dm7 G7",    solo: seq("D5/4. C5 B4/2") },
        { chord: "Cm7 F7",    solo: seq("Eb5/4. C5 A4/2") },
        { chord: "Fm7 Bb7",   solo: seq("Ab4/4. C5 D5/2") },
        { chord: "Eb6 Edim7", solo: seq("C5/4. Bb4 Db5/2") },
        { chord: "Dm7 G7",    solo: seq("C5/4. A4 B4/2") },
        { chord: "Cm7 F7",    solo: seq("Bb4/4. G4 A4/2") }
      ]
    }
  },

  "minor-blues": {
    "arpeggios": {
      title: "Minor blues in C: arpeggios", tempo: 120, comp: ["shell", "drop2"], swing: true, line: { position: 8 },
      bars: [
        { chord: "Cm7",         solo: seq("C4/4 Eb4/4 G4/4 Bb4/4") },
        { chord: "Cm7",         solo: seq("C5/4 Bb4/4 G4/4 Eb4/4") },
        { chord: "Cm7",         solo: seq("C4/4 Eb4/4 G4/4 Bb4/4") },
        { chord: "Gm7b5 C7b9",  solo: seq("Bb4/4 Db5/4 E5/4 Db5/4") },
        { chord: "Fm7",         solo: seq("C5/4 Ab4/4 F4/4 Eb4/4") },
        { chord: "Fm7",         solo: seq("F4/4 Ab4/4 C5/4 Eb5/4") },
        { chord: "Cm7",         solo: seq("Eb5/4 C5/4 Bb4/4 G4/4") },
        { chord: "Cm7",         solo: seq("G4/4 Bb4/4 C5/4 Eb5/4") },
        { chord: "Ab7",         solo: seq("C5/4 Ab4/4 Gb4/4 Eb4/4") },
        { chord: "G7b9",        solo: seq("D4/4 F4/4 Ab4/4 B4/4") },
        { chord: "Cm7",         solo: seq("C5/4 G4/4 Eb4/4 C4/4") },
        { chord: "Dm7b5 G7b9",  solo: seq("Ab4/4 F4/4 D4/4 B3/4") }
      ]
    },
    "chorus": {
      title: "Minor blues in C: a chorus", tempo: 120, comp: ["shell", "drop2"], swing: true, line: { position: 10 },
      bars: [
        { chord: "Cm7",         solo: seq("G4 Bb4 C5 Eb5 D5/4 C5/4") },
        { chord: "Cm7",         solo: seq("Bb4 G4 F4 F#4 G4/4 r/4") },
        { chord: "Cm7",         solo: seq("r Eb4 F4 F#4 G4 Bb4 C5/4") },
        { chord: "Gm7b5 C7b9",  solo: seq("Bb4 Db5 F5 Db5 E5 Db5 Bb4 G4") },
        { chord: "Fm7",         solo: seq("Ab4 C5 Eb5 F5 Eb5/4 C5/4") },
        { chord: "Fm7",         solo: seq("Ab4 F4 Eb4 C4 D4/4 r/4") },
        { chord: "Cm7",         solo: seq("r Eb4 G4 Bb4 C5 D5 Eb5/4") },
        { chord: "Cm7",         solo: seq("D5 C5 Bb4 G4 F#4 F4 Eb4/4") },
        { chord: "Ab7",         solo: seq("C4 Eb4 Gb4 Bb4 Ab4/4 Gb4/4") },
        { chord: "G7b9",        solo: seq("F4 Ab4 B4 D5 F5 Eb5 D5 B4") },
        { chord: "Cm7",         solo: seq("C5/4 G4 Eb4 C4/2") },
        { chord: "Dm7b5 G7b9",  solo: seq("r F4 Ab4 C5 B4 Ab4 F4 D4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a minor blues tune in C", tempo: 104, comp: ["shell", "drop2"], swing: true,
      bars: [
        { chord: "Cm7",        solo: seq("G4/4. Bb4 C5/2") },
        { chord: "Cm7",        solo: seq("Eb5/4. D5 C5/2") },
        { chord: "Cm7",        solo: seq("G4/4. Bb4 C5/4 Eb5/4") },
        { chord: "Gm7b5 C7b9", solo: seq("Db5/2 Bb4/2") },
        { chord: "Fm7",        solo: seq("Ab4/4. G4 F4/2") },
        { chord: "Fm7",        solo: seq("C5/4. Bb4 Ab4/2") },
        { chord: "Cm7",        solo: seq("G4/4. Bb4 C5/2") },
        { chord: "Cm7",        solo: seq("Eb5/4. D5 C5/2") },
        { chord: "Ab7",        solo: seq("C5/4. Bb4 Gb4/2") },
        { chord: "G7b9",       solo: seq("F4/4. Ab4 B4/2") },
        { chord: "Cm7",        solo: seq("C5/4. Bb4 G4/2") },
        { chord: "Dm7b5 G7b9", solo: seq("Ab4/2 B4/2") }
      ]
    }
  },

  "bebop-blues": {
    "falling-line": {
      title: "Bebop blues in F: the falling line", tempo: 120, comp: ["shell", "drop2"], swing: true,
      bars: [
        { chord: "F7",          solo: seq("Eb5/1") },
        { chord: "Em7b5 A7b9",  solo: seq("D5/2 C#5/2") },
        { chord: "Dm7 G7",      solo: seq("C5/2 B4/2") },
        { chord: "Cm7 F7",      solo: seq("Bb4/2 A4/2") },
        { chord: "Bb7",         solo: seq("Ab4/1") },
        { chord: "Bbm7 Eb7",    solo: seq("Ab4/2 G4/2") },
        { chord: "Am7 D7",      solo: seq("G4/2 F#4/2") },
        { chord: "Abm7 Db7",    solo: seq("Gb4/2 F4/2") },
        { chord: "Gm7",         solo: seq("F4/1") },
        { chord: "C7",          solo: seq("E4/1") },
        { chord: "Am7 D7",      solo: seq("G4/2 C5/2") },
        { chord: "Gm7 C7",      solo: seq("Bb4/2 E5/2") }
      ]
    },
    "chorus": {
      title: "Bebop blues in F: a chorus", tempo: 130, comp: ["shell", "drop2"], swing: true, line: { position: 8 },
      bars: [
        { chord: "F7",          solo: seq("r C5 A4 F4 Eb4 F4 A4 C5") },
        { chord: "Em7b5 A7b9",  solo: seq("D5 Bb4 G4 E4 C#4 E4 G4 Bb4") },
        { chord: "Dm7 G7",      solo: seq("A4 F4 D4 C4 B3 D4 F4 A4") },
        { chord: "Cm7 F7",      solo: seq("Bb4 G4 Eb4 C4 Eb4 F4 A4 C5") },
        { chord: "Bb7",         solo: seq("D5 C5 Bb4 Ab4 F4/4 D4/4") },
        { chord: "Bbm7 Eb7",    solo: seq("Db4 F4 Ab4 C5 Bb4 G4 Eb4 Db4") },
        { chord: "Am7 D7",      solo: seq("C4 E4 G4 B4 C5 A4 F#4 D4") },
        { chord: "Abm7 Db7",    solo: seq("Eb4 Gb4 Ab4 Bb4 Ab4 F4 Db4 Eb4") },
        { chord: "Gm7",         solo: seq("D4 F4 G4 Bb4 D5/4 C5/4") },
        { chord: "C7",          solo: seq("Bb4 A4 G4 E4 C4 E4 G4 Bb4") },
        { chord: "Am7 D7",      solo: seq("A4 G4 E4 C4 D4 F#4 A4 C5") },
        { chord: "Gm7 C7",      solo: seq("Bb4 A4 G4 F4 E4 G4 Bb4 Db5") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: the falling line as a tune", tempo: 108, comp: ["shell", "drop2"], swing: true,
      bars: [
        { chord: "F7",         solo: seq("Eb5/2. C5/4") },
        { chord: "Em7b5 A7b9", solo: seq("D5/4 Bb4/4 C#5/4 Bb4/4") },
        { chord: "Dm7 G7",     solo: seq("C5/4 A4/4 B4/4 G4/4") },
        { chord: "Cm7 F7",     solo: seq("Bb4/4 G4/4 A4/4 C5/4") },
        { chord: "Bb7",        solo: seq("Ab4/2. F4/4") },
        { chord: "Bbm7 Eb7",   solo: seq("Ab4/4 F4/4 G4/4 Eb4/4") },
        { chord: "Am7 D7",     solo: seq("G4/4 E4/4@2 F#4/4 D4/4") },
        { chord: "Abm7 Db7",   solo: seq("Gb4/4 Eb4/4 F4/4 Db4/4") },
        { chord: "Gm7",        solo: seq("F4/2. D4/4") },
        { chord: "C7",         solo: seq("E4/2. G4/4") },
        { chord: "Am7 D7",     solo: seq("G4/4 E4/4 F#4/4 A4/4") },
        { chord: "Gm7 C7",     solo: seq("F4/4 D4/4 E4/4 G4/4") }
      ]
    }
  },

  "coltrane-cycles": {
    "three-keys": {
      title: "Three keys a major third apart", tempo: 100, comp: ["drop2", "shell"], swing: true, line: { open: 20 },
      bars: [
        { chord: "Cmaj7 Eb7",  solo: seq("C4 D4 E4 G4 Bb4 G4 F4 Eb4") },
        { chord: "Abmaj7 B7",  solo: seq("Ab3 Bb3 C4 Eb4 F#4 D#4 C#4 B3") },
        { chord: "Emaj7 G7",   solo: seq("E4 F#4 G#4 B4 D5 B4 A4 G4") },
        { chord: "Cmaj7",      solo: seq("C5/4 B4/4 G4/4 E4/4") }
      ]
    },
    "substitution": {
      title: "A ii-V-I, then the cycle in its place", tempo: 100, comp: ["drop2", "shell"], swing: true, line: { open: 20 },
      bars: [
        { chord: "Dm7",         solo: seq("F4 A4 C5 E5 D5/4 C5/4") },
        { chord: "G7",          solo: seq("B4 G4 F4 D4 B3/4 r/4") },
        { chord: "Cmaj7",       solo: seq("C4 E4 G4 B4 D5/4 B4/4") },
        { chord: "Cmaj7",       solo: seq("C5/2 r/2") },
        { chord: "Dm7 Eb7",     solo: seq("D4 F4 A4 C5 Bb4 G4 F4 Db4") },
        { chord: "Abmaj7 B7",   solo: seq("C4 Eb4 G4 Bb4 B4 A4 F#4 D#4") },
        { chord: "Emaj7 G7",    solo: seq("E4 G#4 B4 D#5 D5 B4 G4 F4") },
        { chord: "Cmaj7",       solo: seq("E4 G4 B4 D5 C5/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one shape in three keys", tempo: 96, comp: ["drop2", "shell"], swing: true, line: { open: 20 },
      bars: [
        { chord: "Cmaj7 Eb7",  solo: seq("E5/4. D5 Db5/2") },
        { chord: "Abmaj7 B7",  solo: seq("C5/4. Bb4 A4/2") },
        { chord: "Emaj7 G7",   solo: seq("G#4/4. F#4 F4/2") },
        { chord: "Cmaj7",      solo: seq("E4/1") },
        { chord: "Cmaj7 Eb7",  solo: seq("C5/4. D5 Eb5/2") },
        { chord: "Abmaj7 B7",  solo: seq("Ab4/4. Bb4 B4/2") },
        { chord: "Emaj7 G7",   solo: seq("E4/4. F#4 G4/2") },
        { chord: "Cmaj7",      solo: seq("C5/1") }
      ]
    }
  },
  "long-way-home": {
    "tune": {
      title: "Long Way Home", tempo: 108, comp: "drop2", swing: true, line: { open: 20 },
      bars: [
        { chord: "Cmaj7",       solo: seq("G4/4 A4/4 B4/2") },
        { chord: "Cmaj7 Am7",   solo: seq("E5/2 C5/2") },
        { chord: "Dm7 G7",      solo: seq("A4/4 C5/4 B4/2") },
        { chord: "Cmaj7",       solo: seq("B4/2. r/4") },
        { chord: "Em7b5 A7b9",  solo: seq("D5/4 Bb4/4 C#5/4 Bb4/4") },
        { chord: "Dm7",         solo: seq("A4/2. r/4") },
        { chord: "Fm7 Bb7",     solo: seq("Ab4/4 C5/4 D5/4 Ab4/4") },
        { chord: "Cmaj7",       solo: seq("G4/2. r/4") },
        { chord: "Cmaj7 Eb7",   solo: seq("B4/4.@2 D5 Db5/2") },
        { chord: "Abmaj7 B7",   solo: seq("G4/4.@3 Bb4 A4/2") },
        { chord: "Emaj7 G7",    solo: seq("D#4/4. F#4 F4/2") },
        { chord: "Cmaj7",       solo: seq("E4/2. r/4") },
        { chord: "Cmaj7 A7b9",  solo: seq("E4/4 G4/4 C#5/4 Bb4/4@2") },
        { chord: "Dm7 G7b9",    solo: seq("A4/4 C5/4 B4/4 Ab4/4") },
        { chord: "Cmaj7",       solo: seq("G4/4 E4/4 A4/4 B4/4") },
        { chord: "Cmaj7",       solo: seq("C5/1") }
      ]
    }
  }
};
