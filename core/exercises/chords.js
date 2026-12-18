/* Exercises for the Chords section. Original lines written for this course. CC BY 4.0. */
var S = require("./seq.js"), seq = S.seq, arp = S.arp;

module.exports = {
  "seventh-chords": {
    "diatonic-arpeggios": {
      title: "The seven chords of C major", tempo: 100, comp: "drop2",
      bars: [
        { chord: "Cmaj7 Dm7",  solo: seq("C4 E4 G4 B4 C5 A4 F4 D4") },
        { chord: "Em7 Fmaj7",  solo: seq("E4 G4 B4 D5 E5 C5 A4 F4") },
        { chord: "G7 Am7",     solo: seq("G4 B4 D5 F5 G5 E5 C5 A4") },
        { chord: "Bm7b5 Cmaj7", solo: seq("B3 D4 F4 A4 G4 E4 C4/4") }
      ]
    },
    "four-qualities": {
      title: "Four qualities on one root", tempo: 90, comp: "drop2",
      bars: [
        { chord: "Cmaj7", solo: seq("C4 E4 G4 B4 C5 B4 G4 E4") },
        { chord: "C7",    solo: seq("C4 E4 G4 Bb4 C5 Bb4 G4 E4") },
        { chord: "Cm7",   solo: seq("C4 Eb4 G4 Bb4 C5 Bb4 G4 Eb4") },
        { chord: "Cm7b5", solo: seq("C4 Eb4 Gb4 Bb4 C5/4 r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: land on the seventh", tempo: 92, comp: "drop2",
      bars: [
        { chord: "Cmaj7", solo: seq("G4/4 C5/4 B4/2") },
        { chord: "Fmaj7", solo: seq("A4/4 C5/4 E5/2") },
        { chord: "Em7",   solo: seq("B4/4 G4/4 D5/2") },
        { chord: "Am7",   solo: seq("C5/4 A4/4 G4/2") },
        { chord: "Dm7",   solo: seq("F4/4 A4/4 C5/2") },
        { chord: "G7",    solo: seq("B4/4 D5/4 F5/2") },
        { chord: "Cmaj7", solo: seq("E5/4 C5/4 B4/2") },
        { chord: "Cmaj7", solo: seq("C5/1") }
      ]
    }
  },

  "shell-voicings": {
    "guide-tone-lines": {
      title: "Two guide-tone lines", tempo: 110, comp: ["shell", "drop3"],
      bars: [
        { chord: "Am7",    solo: seq("G4/2 C5/2") },
        { chord: "D7",     solo: seq("F#4/2 C5/2") },
        { chord: "Gmaj7",  solo: seq("F#4/2 B4/2") },
        { chord: "Cmaj7",  solo: seq("E4/2 B4/2") },
        { chord: "F#m7b5", solo: seq("E4/2 A4/2") },
        { chord: "B7",     solo: seq("D#4/2 A4/2") },
        { chord: "Em7",    solo: seq("D4/2 G4/2") },
        { chord: "Em7",    solo: seq("E4/2 G4/2") }
      ]
    },
    "shell-line": {
      title: "A line that lands on the shells", tempo: 120, comp: ["shell", "drop3"],
      bars: [
        { chord: "Am7",    solo: seq("E4 G4 A4 C5 B4 A4 G4 E4") },
        { chord: "D7",     solo: seq("F#4 A4 C5 D5 C5 A4 F#4 D4") },
        { chord: "Gmaj7",  solo: seq("F#4 G4 B4 D5 F#5/4 D5 B4") },
        { chord: "Cmaj7",  solo: seq("B4 G4 E4 C4 E4/4 G4 F#4") },
        { chord: "F#m7b5", solo: seq("E4 F#4 A4 C5 E5/4 C5 A4") },
        { chord: "B7",     solo: seq("A4 F#4 D#4 B3 C4/4 D#4 F#4") },
        { chord: "Em7",    solo: seq("G4/4 E4 F#4 G4 B4 D5/4") },
        { chord: "Em7",    solo: seq("B4/4 G4 E4 r/2") }
      ]
    },
    "every-third-and-seventh": {
      title: "Every 3, then every b7, of G7", tempo: 72, comp: "shell",
      bars: [
        { chord: "G7", solo: seq("B2/2@5 B3/2@3") },
        { chord: "G7", solo: seq("B4/2@1 B3/2@3") },
        { chord: "G7", solo: seq("F2/2@6 F3/2@4") },
        { chord: "G7", solo: seq("F4/2@2 F3/2@4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a tune made of shells", tempo: 100, comp: ["shell", "drop3"],
      bars: [
        { chord: "Am7",   solo: seq("A4/4 C5/4 G4/2") },
        { chord: "D7",    solo: seq("D5/4 C5/4 F#4/2") },
        { chord: "Gmaj7", solo: seq("B4/4. G4 F#4/2") },
        { chord: "Em7",   solo: seq("E4/4 G4/4 D5/2") },
        { chord: "Am7",   solo: seq("C5/2 G4/2") },
        { chord: "D7",    solo: seq("F#4/2 C5/2") },
        { chord: "Gmaj7", solo: seq("B4/2 F#4/2") },
        { chord: "Em7",   solo: seq("G4/1") }
      ]
    }
  },

  "drop-2": {
    "inversions": {
      title: "Cmaj7 in four inversions", tempo: 80, comp: "drop2",
      bars: [
        { chord: "Cmaj7", voicing: "x x 2 4 1 3",    solo: arp("x x 2 4 1 3") },
        { chord: "Cmaj7", voicing: "x x 5 5 5 7",    solo: arp("x x 5 5 5 7") },
        { chord: "Cmaj7", voicing: "x x 9 9 8 8",    solo: arp("x x 9 9 8 8") },
        { chord: "Cmaj7", voicing: "x x 10 12 12 12", solo: arp("x x 10 12 12 12") }
      ]
    },
    "middle-strings": {
      title: "ii-V-I on the middle strings", tempo: 90, comp: "drop2",
      bars: [
        { chord: "Dm7",   voicing: "x 5 7 5 6 x", solo: arp("x 5 7 5 6 x") },
        { chord: "G7",    voicing: "x 5 5 4 6 x", solo: arp("x 5 5 4 6 x") },
        { chord: "Cmaj7", voicing: "x 3 5 4 5 x", solo: arp("x 3 5 4 5 x") },
        { chord: "Cmaj7", voicing: "x 3 5 4 5 x", solo: seq("C3@5 G3@4 B3@3 E4@2 B3/2@3") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a melody on top of drop 2", tempo: 76, comp: "none",
      bars: [
        { chord: "Dm7",   solo: seq("x-x-10-10-10-10/4. E5@1 x-x-12-14-13-13/2") },
        { chord: "G7",    solo: seq("x-x-12-12-12-13/4. E5@1 x-x-9-10-8-10/2") },
        { chord: "Cmaj7", solo: seq("x-x-9-9-8-8/4. D5@1 x-x-10-12-12-12/2") },
        { chord: "Cmaj7", solo: seq("x-x-10-12-12-12/4. D5@1 x-x-9-9-8-8/2") }
      ]
    }
  },

  "sixth-chords": {
    "sixth-as-home": {
      title: "The sixth chord as home", tempo: 110, comp: "drop2", swing: true, line: { position: 10 },
      bars: [
        { chord: "Dm7", solo: seq("A4 C5 E5 D5 C5/4 A4/4") },
        { chord: "G7",  solo: seq("B4 D5 F5 E5 D5/4 B4/4") },
        { chord: "C6",  solo: seq("E5/4 C5 A4 G4/4 A4/4") },
        { chord: "C6",  solo: seq("G4 A4 C5/4 A4/2") }
      ]
    },
    "line-cliche": {
      title: "The minor line cliche", tempo: 100, comp: "drop2", swing: true, line: { position: 10 },
      bars: [
        { chord: "Cm",       voicing: "8 x 10 8 8 x", solo: seq("C5/2 G4/4 Eb4/4") },
        { chord: "Cm(maj7)", voicing: "8 x 9 8 8 x",  solo: seq("B4/2 G4/4 Eb4/4") },
        { chord: "Cm7",      voicing: "8 x 8 8 8 x",  solo: seq("Bb4/2 G4/4 Eb4/4") },
        { chord: "Cm6",      voicing: "8 x 7 8 8 x",  solo: seq("A4/2 G4/4 Eb4/4") },
        { chord: "Dm7b5",    solo: seq("Ab4 F4 D4 F4 Ab4/4 C5/4") },
        { chord: "G7b9",     voicing: "x x 9 10 9 10", solo: seq("B4 D5 F5 D5 Ab4/4 G4/4") },
        { chord: "Cm6",      solo: seq("C5/4 A4/4 G4/4 Eb4/4") },
        { chord: "Cm6",      solo: seq("C5/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: the sixth as home, major and minor", tempo: 96, comp: "drop2", swing: true,
      bars: [
        { chord: "C6",       solo: seq("E5/4 D5 C5 A4/2") },
        { chord: "C6",       solo: seq("G4/4 A4/4 C5/4 E5/4") },
        { chord: "Dm7 G7",   solo: seq("F5/4 E5 D5 B4/4 G4/4") },
        { chord: "C6",       solo: seq("A4/1") },
        { chord: "Cm",       voicing: "8 x 10 8 8 x", solo: seq("G4/4 C5/4 Eb5/2") },
        { chord: "Cm(maj7)", voicing: "8 x 9 8 8 x",  solo: seq("D5/4 C5/4 B4/2") },
        { chord: "Cm7",      voicing: "8 x 8 8 8 x",  solo: seq("C5/4 Eb5/4 Bb4/2") },
        { chord: "Cm6",      voicing: "8 x 7 8 8 x",  solo: seq("A4/1") }
      ]
    }
  },

  "extensions": {
    "ninths-and-thirteenths": {
      title: "Ninths and thirteenths", tempo: 110, comp: ["rootless", "drop2"],
      bars: [
        { chord: "Dm9",   solo: seq("F4 A4 C5 E5/4 D5 C5 A4") },
        { chord: "G13",   solo: seq("F4 A4 B4 E5/4 D5 B4 G4") },
        { chord: "Cmaj9", solo: seq("D5/4 B4 G4 E4 D4 E4/4") },
        { chord: "Cmaj9", solo: seq("B4/2 r/4 E4 F4") }
      ]
    },
    "flat-nine": {
      title: "The flat nine on dominant chords", tempo: 120, comp: ["rootless", "drop2"],
      bars: [
        { chord: "Dm9",   solo: seq("D4 F4 A4 C5 E5 C5 A4 F4") },
        { chord: "G7b9",  solo: seq("B3 D4 F4 Ab4 G4/4 F4 D4") },
        { chord: "Cmaj9", solo: seq("E4 G4 B4 D5 C5/4 B4 G4") },
        { chord: "A7b9",  solo: seq("A4/4 G4 Bb4 G4 E4 C#4/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: resting on the extensions", tempo: 92, comp: ["rootless", "drop2"],
      bars: [
        { chord: "Dm9",   solo: seq("A4/4 C5/4 E5/2") },
        { chord: "G13",   solo: seq("D5/4 F5/4 E5/2") },
        { chord: "Cmaj9", solo: seq("E5/4 D5/2.") },
        { chord: "A7b9",  solo: seq("C#5/4 E5/4 Bb4/2") },
        { chord: "Dm9",   solo: seq("A4/4 F4/4 E4/2") },
        { chord: "G13",   solo: seq("B4/4 D5/4 E5/2") },
        { chord: "Cmaj9", solo: seq("B4/4 D5/2.") },
        { chord: "Cmaj9", solo: seq("r/2 E4/4 G4/4") }
      ]
    }
  },

  "altered-dominants": {
    "resolutions": {
      title: "Three alterations, three resolutions", tempo: 100, comp: "drop2", swing: true, line: { position: 10, open: 20 },
      bars: [
        { chord: "Gm7 C7b9", voicing: ["3 x 3 3 3 x", "x 3 2 3 2 x"], solo: seq("Bb4/4 D5/4 C5/4 Db5/4") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("C5/2 A4/2") },
        { chord: "Gm7 C7#9", voicing: ["3 x 3 3 3 x", "x 3 2 3 4 x"], solo: seq("F4/4 Bb4/4 E5/4 Eb5/4") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("E5/2 C5/2") },
        { chord: "Gm7 C7#5", voicing: ["3 x 3 3 3 x", "x 3 x 3 5 4"], solo: seq("D5/4 Bb4/4 Bb4/4 G#4/4") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("A4/2 F4/2") },
        { chord: "Gm7 C7b9", voicing: ["3 x 3 3 3 x", "x 3 2 3 2 x"], solo: seq("G4/4 Bb4/4 Bb4/4 Db5/4") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("C5/2 r/2") }
      ]
    },
    "turnaround": {
      title: "An altered turnaround", tempo: 120, comp: "drop2", swing: true, line: { position: 10, open: 20 },
      bars: [
        { chord: "F7 D7b9",  voicing: ["1 x 1 2 1 x", "x 5 4 5 4 x"], solo: seq("A4 C5 Eb5 C5 Eb5 C5 A4 F#4") },
        { chord: "Gm7 C7#9", voicing: ["3 x 3 3 3 x", "x 3 2 3 4 x"], solo: seq("G4 Bb4 D5 F5 Eb5 E5 Bb4 G4") },
        { chord: "F7 D7b9",  voicing: ["1 x 1 2 1 x", "x 5 4 5 4 x"], solo: seq("A4/4 F4/4 F#4 A4 C5 Eb5") },
        { chord: "Gm7 C7#5", voicing: ["3 x 3 3 3 x", "x 3 x 3 5 4"], solo: seq("D5 Bb4 G4 Bb4 Bb4 C5 Bb4 G#4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: altered notes that resolve", tempo: 96, comp: "drop2", swing: true, line: { position: 10, open: 20 },
      bars: [
        { chord: "Gm7 C7b9", voicing: ["3 x 3 3 3 x", "x 3 2 3 2 x"], solo: seq("D5/4 Bb4/4 Db5/2") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("C5/4 A4/4 F4/2") },
        { chord: "Gm7 C7#9", voicing: ["3 x 3 3 3 x", "x 3 2 3 4 x"], solo: seq("F5/4 D5/4 Eb5/2") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("D5/4 C5/4 A4/2") },
        { chord: "Gm7 C7#5", voicing: ["3 x 3 3 3 x", "x 3 x 3 5 4"], solo: seq("Bb4/4 D5/4 G#4/2") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("A4/2 C5/2") },
        { chord: "Gm7 C7b9", voicing: ["3 x 3 3 3 x", "x 3 2 3 2 x"], solo: seq("G4/4 Bb4/4 Db5/2") },
        { chord: "Fmaj7",    voicing: "1 x 2 2 1 x",           solo: seq("C5/1") }
      ]
    }
  },

  "shades-of-seven": {
    "tune": {
      title: "Shades of Seven", tempo: 96, comp: "drop2", swing: true, line: { open: 20 },
      bars: [
        { chord: "C6",       solo: seq("E5/4. D5 C5/4 A4/4") },
        { chord: "A7b9",     solo: seq("E5/4 G4/4 Bb4/2") },
        { chord: "Dm9",      solo: seq("A4/4 C5/4 E5/2") },
        { chord: "G13",      solo: seq("F5/4 E5/2.") },
        { chord: "C6",       solo: seq("E5/4. D5 C5/4 A4/4") },
        { chord: "A7b9",     solo: seq("C#5/4 Bb4/4 G4/4 E4/4") },
        { chord: "Dm7 G7b9", solo: seq("F4/4 A4/4 B4/4 Ab4/4") },
        { chord: "C6",       solo: seq("G4/2 A4/2") },
        { chord: "Am",       voicing: "5 x 7 5 5 x", solo: seq("E5/4 C5/4 A4/2") },
        { chord: "Am(maj7)", voicing: "5 x 6 5 5 x", solo: seq("G#4/2. B4/4") },
        { chord: "Am7",      voicing: "5 x 5 5 5 x", solo: seq("C5/4 E5/4 G4/2") },
        { chord: "Am6",      voicing: "5 x 4 5 5 x", solo: seq("F#4/2. A4/4") },
        { chord: "Dm7",      voicing: "x x 10 10 10 10", solo: seq("x-x-10-10-10-10/2 x-x-12-14-13-13/2") },
        { chord: "G7",       voicing: "x x 12 12 12 13", solo: seq("x-x-12-12-12-13/2 x-x-9-10-8-10/2") },
        { chord: "Cmaj7",    voicing: "x x 10 12 12 12", solo: seq("x-x-10-12-12-12/1") },
        { chord: "Cmaj7",    voicing: "x x 9 9 8 8",   solo: seq("x-x-9-9-8-8/2 r/2") }
      ]
    }
  }
};
