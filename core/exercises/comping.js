/* Exercises for the Voicings and Comping section. The solo line is the comping part itself: chord shapes written as
   frets (low E first), so the band's own comping guitar rests (comp "none"), and in the walking lessons the bass rests
   too. Original parts written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;

/* shapes used more than once */
var DM7 = "x-5-3-5-x-x", G7 = "3-x-3-4-x-x", CMAJ7 = "x-3-2-4-x-x", A7 = "5-x-5-6-x-x", AM7 = "5-x-5-5-x-x";
function charleston(s) { return seq(s + "/4. " + s + " r/2"); }

module.exports = {
  "rhythms": {
    "charleston": {
      title: "The Charleston", tempo: 120, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: charleston(DM7) },
        { chord: "G7",    solo: charleston(G7) },
        { chord: "Cmaj7", solo: charleston(CMAJ7) },
        { chord: "A7",    solo: charleston(A7) }
      ]
    },
    "four": {
      title: "Four to the bar", tempo: 130, comp: "none", swing: true,
      bars: [
        { chord: "C6",  solo: seq("8-x-7-9-x-x/4 8-x-7-9-x-x/4 8-x-7-9-x-x/4 8-x-7-9-x-x/4") },
        { chord: "A7",  solo: seq([A7, A7, A7, A7].join("/4 ") + "/4") },
        { chord: "Dm7", solo: seq([DM7, DM7, DM7, DM7].join("/4 ") + "/4") },
        { chord: "G7",  solo: seq([G7, G7, G7, G7].join("/4 ") + "/4") }
      ]
    },
    "anticipations": {
      title: "Early chords", tempo: 120, comp: "none", swing: true,
      bars: [
        { chord: "Cmaj7", solo: seq("r/4 " + CMAJ7 + "/4 r/4 r " + AM7) },
        { chord: "Am7",   solo: seq("r/4 " + AM7 + "/4 r/4 r " + DM7) },
        { chord: "Dm7",   solo: seq("r/4 " + DM7 + "/4 r/4 r " + G7) },
        { chord: "G7",    solo: seq("r/4 " + G7 + "/4 r/4 r " + CMAJ7) }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a comping chorus", tempo: 120, comp: "none", swing: true,
      bars: [
        { chord: "Cmaj7", solo: charleston(CMAJ7) },
        { chord: "A7",    solo: charleston(A7) },
        { chord: "Dm7",   solo: seq("r/4 " + DM7 + "/4 r/4 r " + G7) },
        { chord: "G7",    solo: seq("r/4 " + G7 + "/4 r/4 r " + CMAJ7) },
        { chord: "Cmaj7", solo: seq([CMAJ7, CMAJ7, CMAJ7, CMAJ7].join("/4 ") + "/4") },
        { chord: "A7",    solo: seq([A7, A7, A7, A7].join("/4 ") + "/4") },
        { chord: "Dm7",   solo: seq(DM7 + "/4. " + DM7 + " r/4 r " + G7) },
        { chord: "G7",    solo: seq("r/4 " + G7 + "/4 r/4 r " + CMAJ7) }
      ]
    }
  },

  "drop-3": {
    "drop-3": {
      title: "Drop 3 through a ii-V-I", tempo: 110, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: charleston("5-x-3-5-3-x") },
        { chord: "G7",    solo: charleston("3-x-3-4-3-x") },
        { chord: "Cmaj7", solo: charleston("3-x-2-4-1-x") },
        { chord: "Cmaj7", solo: seq("3-x-2-4-1-x/2 r/2") }
      ]
    },
    "drop-2-and-4": {
      title: "Drop 2 and 4 through a ii-V-I", tempo: 110, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: charleston("x-5-7-x-6-8") },
        { chord: "G7",    solo: charleston("x-5-5-x-6-7") },
        { chord: "Cmaj7", solo: charleston("x-3-5-x-5-7") },
        { chord: "Cmaj7", solo: seq("x-3-5-x-5-7/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a melody on the top string", tempo: 100, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("5-x-3-5-3-x/2 8-x-7-7-6-x/2") },
        { chord: "G7",    solo: seq("10-x-9-10-8-x/2 7-x-5-7-6-x/2") },
        { chord: "Cmaj7", solo: seq("7-x-5-5-5-x/1") },
        { chord: "Cmaj7", solo: seq("8-x-9-9-8-x/4. 7-x-5-5-5-x r/2") },
        { chord: "Dm7",   solo: seq("8-x-7-7-6-x/2 10-x-10-10-10-x/2") },
        { chord: "G7",    solo: seq("10-x-9-10-8-x/2 7-x-5-7-6-x/2") },
        { chord: "Cmaj7", solo: seq("7-x-5-5-5-x/2 3-x-2-4-1-x/2") },
        { chord: "Cmaj7", solo: seq("3-x-2-4-1-x/1") }
      ]
    }
  },

  "quartal": {
    "dorian-fourths": {
      title: "Fourths on a dorian vamp", tempo: 120, comp: "none", swing: true,
      bars: [
        { chord: "Dm7", solo: seq("x-5-5-5-x-x/4. x-7-7-7-x-x r/2") },
        { chord: "Dm7", solo: seq("r/4 x-8-9-9-x-x/4 x-7-7-7-x-x/4 r/4") },
        { chord: "Dm7", solo: seq("x-10-10-10-x-x/4. x-8-9-9-x-x r/2") },
        { chord: "Dm7", solo: seq("r/4 x-5-5-5-x-x/4 x-3-3-4-x-x/4 r/4") }
      ]
    },
    "quartal-ii-v-i": {
      title: "Four-note fourths through a ii-V-I", tempo: 110, comp: "none", swing: true,
      bars: [
        { chord: "Dm11", solo: charleston("x-5-5-5-6-x") },
        { chord: "G13",  solo: charleston("x-8-9-9-10-x") },
        { chord: "C6/9", solo: seq("x-7-7-7-8-x/1") },
        { chord: "C6/9", solo: seq("r/2 x-7-7-7-8-x/4 r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a melody in fourths", tempo: 112, comp: "none", swing: true,
      bars: [
        { chord: "Dm7", solo: seq("x-5-5-5-x-x/4. x-7-7-7-x-x r/2") },
        { chord: "Dm7", solo: seq("r/4 x-8-9-9-x-x/4 x-10-10-10-x-x/2") },
        { chord: "Dm7", solo: seq("x-12-12-12-x-x/4. x-10-10-10-x-x r/2") },
        { chord: "Dm7", solo: seq("r/4 x-8-9-9-x-x/4 x-7-7-7-x-x/2") },
        { chord: "Dm7", solo: seq("x-5-5-5-x-x/4. x-7-7-7-x-x r/2") },
        { chord: "Dm7", solo: seq("r/4 x-8-9-9-x-x/4 x-7-7-7-x-x/4 x-5-5-5-x-x/4") },
        { chord: "Dm7", solo: seq("x-3-3-4-x-x/4. x-5-5-5-x-x r/2") },
        { chord: "Dm7", solo: seq("x-7-7-7-x-x/1") }
      ]
    }
  },

  "upper-structures": {
    "triad-on-the-third": {
      title: "The triad on the third", tempo: 120, comp: "none", swing: true,
      bars: [
        { chord: "Cmaj7", solo: seq("r/4 x-x-x-9-8-7/4 r/4 x-x-x-9-8-7/4") },
        { chord: "Am7",   solo: seq("r/4 x-x-x-9-8-8/4 r/4 x-x-x-9-8-8/4") },
        { chord: "Dm7",   solo: seq("r/4 x-x-x-10-10-8/4 r/4 x-x-x-10-10-8/4") },
        { chord: "G7",    solo: seq("r/4 x-x-x-10-12-10/4 r/4 x-x-x-10-12-10/4") }
      ]
    },
    "triad-over-a-tone": {
      title: "A triad over the seventh or third", tempo: 110, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: charleston("x-x-3-5-5-5") },
        { chord: "G7b9",  solo: charleston("x-x-3-4-5-4") },
        { chord: "Cmaj7", solo: charleston("x-x-2-4-3-3") },
        { chord: "A7b9",  solo: charleston("x-x-5-6-7-6") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: triads that sing", tempo: 104, comp: "none", swing: true,
      bars: [
        { chord: "Cmaj7",    solo: seq("x-x-x-12-12-12/4. x-x-x-12-12-10 r/2") },
        { chord: "Am7",      solo: seq("x-x-x-12-13-12/4. x-x-x-9-8-8 r/2") },
        { chord: "Dm7",      solo: seq("x-x-x-10-10-8/4. x-x-x-9-10-8 r/2") },
        { chord: "G7b9",     solo: seq("x-x-x-9-9-7/4. x-x-x-7-6-7 r/2") },
        { chord: "Cmaj7",    solo: seq("x-x-x-9-8-7/1") },
        { chord: "Am7",      solo: seq("x-x-x-9-8-8/4. x-x-x-5-5-3 r/2") },
        { chord: "Dm7 G7b9", solo: seq("x-x-x-5-5-5/2 x-x-x-4-5-4/2") },
        { chord: "Cmaj7",    solo: seq("x-x-x-4-3-3/1") }
      ]
    }
  },

  "walking-bass": {
    "two-five-one": {
      title: "Walking a ii-V-I", tempo: 120, comp: "shell", bass: "none", swing: true, line: { open: 20 },
      bars: [
        { chord: "Dm7",   solo: seq("D3/4 C3/4 A2/4 Ab2/4") },
        { chord: "G7",    solo: seq("G2/4 B2/4 D3/4 Db3/4") },
        { chord: "Cmaj7", solo: seq("C3/4 E3/4 G3/4 G#3/4") },
        { chord: "A7",    solo: seq("A3/4 G3/4 E3/4 Eb3/4") }
      ]
    },
    "blues": {
      title: "Walking the blues in F", tempo: 120, comp: "shell", bass: "none", swing: true, line: { open: 20 },
      bars: [
        { chord: "F7",      solo: seq("F3/4 Eb3/4 C3/4 A2/4") },
        { chord: "Bb7",     solo: seq("Bb2/4 C3/4 D3/4 E3/4") },
        { chord: "F7",      solo: seq("F3/4 E3/4 Eb3/4 D3/4") },
        { chord: "Cm7 F7",  solo: seq("C3/4 G2/4 F2/4 A2/4") },
        { chord: "Bb7",     solo: seq("Bb2/4 D3/4 F3/4 A3/4") },
        { chord: "Bb7",     solo: seq("Bb3/4 Ab3/4 G3/4 Gb3/4") },
        { chord: "F7",      solo: seq("F3/4 C3/4 A2/4 C#3/4") },
        { chord: "D7",      solo: seq("D3/4 F#3/4 A3/4 Ab3/4") },
        { chord: "Gm7",     solo: seq("G3/4 F3/4 D3/4 Db3/4") },
        { chord: "C7",      solo: seq("C3/4 E3/4 G3/4 Gb3/4") },
        { chord: "F7 D7",   solo: seq("F3/4 A3/4 D3/4 F#3/4") },
        { chord: "Gm7 C7",  solo: seq("G3/4 D3/4 C3/4 E3/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a walking line to sing", tempo: 112, comp: "shell", bass: "none", swing: true, line: { open: 20 },
      bars: [
        { chord: "Fmaj7",  solo: seq("F2/4 A2/4 C3/4 C#3/4") },
        { chord: "D7",     solo: seq("D3/4 C3/4 A2/4 Ab2/4") },
        { chord: "Gm7",    solo: seq("G2/4 A2/4 Bb2/4 B2/4") },
        { chord: "C7",     solo: seq("C3/4 Bb2/4 G2/4 G#2/4") },
        { chord: "Am7",    solo: seq("A2/4 C3/4 E3/4 Eb3/4") },
        { chord: "D7",     solo: seq("D3/4 F#3/4 A3/4 Ab3/4") },
        { chord: "Gm7 C7", solo: seq("G3/4 F3/4 C3/4 E3/4") },
        { chord: "Fmaj7",  solo: seq("F3/2 r/2") }
      ]
    }
  },

  "bass-and-chords": {
    "bass-then-chord": {
      title: "Bass on 1 and 3, chord on 2 and 4", tempo: 110, comp: "none", bass: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("D3/4@5 x-x-3-5-x-x/4 A2/4@6 x-x-3-5-x-x/4") },
        { chord: "G7",    solo: seq("G2/4@6 x-x-3-4-x-x/4 D3/4@5 x-x-3-4-x-x/4") },
        { chord: "Cmaj7", solo: seq("C3/4@5 x-x-2-4-x-x/4 G2/4@6 x-x-2-4-x-x/4") },
        { chord: "A7",    solo: seq("A2/4@6 x-x-5-6-x-x/4 E3/4@5 x-x-5-6-x-x/4") }
      ]
    },
    "walk-with-shells": {
      title: "A walking line with the chord on beat 1", tempo: 110, comp: "none", bass: "none", swing: true,
      bars: [
        { chord: "Fmaj7", solo: seq("1-x-2-2-x-x/4 G2/4 A2/4 C#3/4") },
        { chord: "D7",    solo: seq("x-5-4-5-x-x/4 C3/4 A2/4 Ab2/4") },
        { chord: "Gm7",   solo: seq("3-x-3-3-x-x/4 A2/4@5 Bb2/4@5 B2/4@5") },
        { chord: "C7",    solo: seq("x-3-2-3-x-x/4 G2/4 Bb2/4 G#2/4") },
        { chord: "Am7",   solo: seq("5-x-5-5-x-x/4 B2/4@6 C3/4@6 C#3/4@6") },
        { chord: "D7",    solo: seq("x-5-4-5-x-x/4 C3/4@5 B2/4@5 A2/4@6") },
        { chord: "Gm7",   solo: seq("3-x-3-3-x-x/4 Bb2/4 D3/4 Db3/4") },
        { chord: "C7",    solo: seq("x-3-2-3-x-x/4 Bb2/4 A2/4 G2/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: two players on one guitar", tempo: 104, comp: "none", bass: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("D3/4@5 x-x-3-5-x-x/4 A2/4@6 x-x-x-5-6-x/4") },
        { chord: "G7",    solo: seq("G2/4@6 x-x-3-4-x-x/4 D3/4@5 x-x-x-4-6-x/4") },
        { chord: "Cmaj7", solo: seq("C3/4@5 x-x-2-4-x-x/4 G2/4@6 x-x-x-4-5-x/4") },
        { chord: "A7",    solo: seq("A2/4@6 x-x-5-6-x-x/4 E3/4@5 x-x-x-6-8-x/4") },
        { chord: "Dm7",   solo: seq("D3/4@5 x-x-3-5-x-x/4 C3/4@5 x-x-x-5-6-x/4") },
        { chord: "G7",    solo: seq("B2/4@5 x-x-3-4-x-x/4 G2/4@6 x-x-x-4-6-x/4") },
        { chord: "Cmaj7", solo: seq("C3/4@5 x-x-2-4-x-x/4 G2/4@6 x-x-x-4-5-x/4") },
        { chord: "Cmaj7", solo: seq("C3/4@5 x-x-2-4-x-x/2 r/4") }
      ]
    }
  },

  "chord-melody": {
    "chord-on-one": {
      title: "A chord under the first note", tempo: 100, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("x-x-7-7-6-8/2 A4/4 F4/4") },
        { chord: "G7",    solo: seq("x-x-5-7-6-7/2 G4/4 F4/4") },
        { chord: "Cmaj7", solo: seq("x-3-5-4-5-x/2 G4/4 B4/4") },
        { chord: "A7b9",  solo: seq("x-x-7-9-8-9/2 Bb4/4 G4/4") }
      ]
    },
    "melody-in-f": {
      title: "An eight-bar melody in F", tempo: 100, comp: "none", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("x-x-5-7-6-6/2 C5 Bb4 A4 G4") },
        { chord: "C7",    solo: seq("x-x-5-5-5-6/2 A4/4 G4/4") },
        { chord: "Fmaj7", solo: seq("x-x-3-5-5-5/2 G4/4 Bb4/4") },
        { chord: "D7",    solo: seq("x-x-7-7-7-8/2 A4/4 F#4/4") },
        { chord: "Gm7",   solo: seq("x-8-8-7-8-x/2 A4/4 Bb4/4") },
        { chord: "C7",    solo: seq("x-x-5-5-5-6/2 A4/4 G4/4") },
        { chord: "Fmaj7", solo: seq("x-x-3-5-5-5/2 G4/4 E4/4") },
        { chord: "Fmaj7", solo: seq("x-7-7-5-6-x/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a little tune in C", tempo: 92, comp: "none", swing: true,
      bars: [
        { chord: "Cmaj7",  solo: seq("x-x-2-4-1-3/2 A4/4 B4/4") },
        { chord: "Am7",    solo: seq("x-x-7-9-8-8/2 B4/4 A4/4") },
        { chord: "Dm7",    solo: seq("x-x-3-5-3-5/2 G4/4 F4/4") },
        { chord: "G7",     solo: seq("x-x-3-4-3-3/2 F4/4 A4/4") },
        { chord: "Em7",    solo: seq("x-x-2-4-3-3/2 A4/4 B4/4") },
        { chord: "A7",     solo: seq("x-x-7-9-8-9/2 B4/4 A4/4") },
        { chord: "Dm7 G7", solo: seq("x-x-7-7-6-8/2 x-x-5-7-6-7/2") },
        { chord: "Cmaj7",  solo: seq("x-x-9-9-8-8/1") }
      ]
    }
  },
  "whole-band": {
    "tune": {
      title: "The Whole Band", tempo: 108, comp: "none", swing: true,
      bars: [
        { chord: "Dm7",    solo: seq("8-x-7-7-6-x/4. 10-x-10-10-10-x r/2") },
        { chord: "G7",     solo: seq("10-x-9-10-8-x/4. 7-x-5-7-6-x r/2") },
        { chord: "Cmaj7",  solo: seq("7-x-5-5-5-x/4. 8-x-9-9-8-x r/2") },
        { chord: "A7",     solo: seq("5-x-5-6-5-x/4. 5-x-5-6-5-x r/4 r x-5-5-5-6-x") },
        { chord: "Dm11",   solo: seq("r/4 x-5-5-5-6-x/4 r/4 r x-8-9-9-10-x") },
        { chord: "G13",    solo: seq("r/4 x-8-9-9-10-x/4 r/4 r x-7-7-7-8-x") },
        { chord: "C6/9",   solo: seq("r/4 x-7-7-7-8-x/4 r/2") },
        { chord: "C6/9",   solo: seq("r/2 x-7-7-7-8-x/4 r/4") },
        { chord: "Cmaj7",  solo: seq("x-x-x-9-8-7/2 C5/4 D5/4") },
        { chord: "Am7",    solo: seq("x-x-x-9-8-8/2 B4/4 A4/4") },
        { chord: "Dm7",    solo: seq("x-x-x-10-10-8/2 D5/4 C5/4") },
        { chord: "G7b9",   solo: seq("x-x-x-7-9-7/2 Ab4/4 G4/4") },
        { chord: "Cmaj7",  bass: "none", solo: seq("x-3-2-4-x-x/4 E3/4@4 D3/4@5 Db3/4@5") },
        { chord: "Dm7 G7", bass: "none", solo: seq("x-5-3-5-x-x/4 A2/4@6 3-x-3-4-x-x/4 B2/4@5") },
        { chord: "Cmaj7",  bass: "none", solo: seq("x-3-2-4-x-x/4 D3/4@5 E3/4@4 B2/4@5") },
        { chord: "Cmaj7",  bass: "none", solo: seq("x-3-2-4-5-x/1") }
      ]
    }
  }
};
