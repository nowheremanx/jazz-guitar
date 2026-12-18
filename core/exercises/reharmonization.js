/* Exercises for the Reharmonization section. Original lines and an original melody written for this course.
   CC BY 4.0. */
var seq = require("./seq.js").seq;

/* the melody of the last lesson, the same in all three exercises */
var TUNE = ["E5/2 D5/4 C5/4", "E5/2 G4/2", "F4/4 A4/4 D5/4 C5/4", "B4/2 F4/2",
            "E4/4 G4/4 C5/4 E5/4", "D5/2 A4/2", "C5/4 D5/4 F5/2", "E5/1"];
/* respell: bars (0-based) whose melody is written another way over the new chord, the same pitches with new names */
function tune(chords, extra, respell) {
  var ex = { tempo: 90, comp: ["drop2", "shell"], swing: true, line: { position: 10, open: 20 }, bars: [] };
  for (var k in extra) ex[k] = extra[k];
  for (var i = 0; i < 8; i++) ex.bars.push({ chord: chords[i], solo: seq(respell && respell[i] || TUNE[i]) });
  return ex;
}

module.exports = {
  "tritone-sub": {
    "shared-tritone": {
      title: "The same two notes over G7 and Db7", tempo: 100, comp: "shell", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("F4/2 C5/2") },
        { chord: "G7",    solo: seq("B4/2 F4/2") },
        { chord: "Cmaj7", solo: seq("E4/1") },
        { chord: "Cmaj7", solo: seq("B4/2 G4/2") },
        { chord: "Dm7",   solo: seq("F4/2 C5/2") },
        { chord: "Db7",   solo: seq("Cb5/2 F4/2") },
        { chord: "Cmaj7", solo: seq("E4/1") },
        { chord: "Cmaj7", solo: seq("B4/2 G4/2") }
      ]
    },
    "turnaround": {
      title: "Tritone substitutes in a turnaround", line: { position: 9 }, tempo: 110, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7 A7",  solo: seq("C5 B4 G4 E4 C#4 E4 G4 Bb4") },
        { chord: "Dm7 G7",    solo: seq("A4 F4 D4 C4 B3 D4 F4 Ab4") },
        { chord: "Cmaj7 Eb7", solo: seq("G4 B4 C5 E5 Db5 Bb4 G4 Eb4") },
        { chord: "Dm7 Db7",   solo: seq("D4 F4 A4 C5 F4 Ab4 Cb5 Db5") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one tune, two dominants", tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("D5/4. C5 A4/2") },
        { chord: "G7",    solo: seq("B4/4. Ab4 F4/2") },
        { chord: "Cmaj7", solo: seq("E4/1") },
        { chord: "Cmaj7", solo: seq("r/4 G4/4 B4/4 C5/4") },
        { chord: "Dm7",   solo: seq("D5/4. C5 A4/2") },
        { chord: "Db7",   solo: seq("Cb5/4. Ab4 F4/2") },
        { chord: "Cmaj7", solo: seq("E4/1") },
        { chord: "Cmaj7", solo: seq("r/4 G4/4 C5/2") }
      ]
    }
  },

  "related-ii": {
    "dominants": {
      title: "A chain of dominants", line: { position: 9 }, tempo: 110, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7", solo: seq("E4 G4 B4 D5 C5/4 B4/4") },
        { chord: "A7",    solo: seq("Bb4 A4 G4 E4 C#4/4 E4/4") },
        { chord: "D7",    solo: seq("F#4 A4 C5 E5 D5/4 C5/4") },
        { chord: "G7",    solo: seq("B4 A4 G4 F4 D4/4 F4/4") }
      ]
    },
    "with-ii": {
      title: "The same chain with a ii before each V", line: { position: 7 }, tempo: 110, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7",  solo: seq("E4 G4 B4 D5 C5/4 B4/4") },
        { chord: "Em7 A7", solo: seq("D5 B4 G4 E4 C#4 E4 G4 Bb4") },
        { chord: "Am7 D7", solo: seq("A4 E4 G4 C5 A4 F#4 D4 C4") },
        { chord: "Dm7 G7", solo: seq("D4 F4 A4 C5 B4 G4 F4 D4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: the chain, then its ii-Vs", tempo: 104, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7",  solo: seq("E4/4. G4 B4/2") },
        { chord: "A7",     solo: seq("G4/4. B4 C#5/2") },
        { chord: "D7",     solo: seq("C5/4. A4 F#4/2") },
        { chord: "G7",     solo: seq("F4/4. A4 B4/2") },
        { chord: "Cmaj7",  solo: seq("E4/4. G4 B4/2") },
        { chord: "Em7 A7", solo: seq("G4/4. B4 C#5/2") },
        { chord: "Am7 D7", solo: seq("C5/4. A4 F#4/2") },
        { chord: "Dm7 G7", solo: seq("F4/4. A4 B4/2") }
      ]
    }
  },

  "diminished-passing": {
    "rising": {
      title: "Diminished chords on the way up", line: { position: 7 }, tempo: 110, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7 C#dim7", solo: seq("C4 E4 G4 B4 Bb4 G4 E4 C#4") },
        { chord: "Dm7 D#dim7",   solo: seq("D4 F4 A4 D5 C5 A4 F#4 D#4") },
        { chord: "Em7 A7",       solo: seq("E4 G4 B4 D5 C#5 A4 G4 E4") },
        { chord: "Dm7 G7",       solo: seq("D4 F4 A4 C5 B4 G4 F4 D4") }
      ]
    },
    "up-and-down": {
      title: "Up from the IV, down from the iii", line: { position: 10, open: 20 }, tempo: 110, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Fmaj7 F#dim7", solo: seq("F4 A4 C5 E5 Eb5 C5 A4 F#4") },
        { chord: "Cmaj7 A7",     solo: seq("G4 B4 D5 C5 C#5 A4 G4 E4") },
        { chord: "Dm7 G7",       solo: seq("F4 A4 C5 E5 D5 B4 G4 F4") },
        { chord: "Cmaj7",        solo: seq("E4/2 r/2") },
        { chord: "Em7 Ebdim7",   solo: seq("E4 G4 B4 D5 Dbb5 Bbb4 Gb4 Eb4") },
        { chord: "Dm7 G7",       solo: seq("D4 F4 A4 C5 B4 G4 F4 D4") },
        { chord: "Cmaj7",        solo: seq("C4 E4 G4 B4 D5/4 B4/4") },
        { chord: "Cmaj7",        solo: seq("C5/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a climb, then a climb with passing chords", tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7",        solo: seq("E4/4. F4 G4/2") },
        { chord: "Dm7",          solo: seq("F4/4. G4 A4/2") },
        { chord: "Em7 A7",       solo: seq("G4/4. A4 B4/2") },
        { chord: "Dm7 G7",       solo: seq("A4/4. G4 F4/2") },
        { chord: "Cmaj7 C#dim7", solo: seq("E4/4. F4 G4/2") },
        { chord: "Dm7 D#dim7",   solo: seq("F4/4. G4 A4/2") },
        { chord: "Em7 A7",       solo: seq("G4/4. A4 B4/2") },
        { chord: "Dm7 G7",       solo: seq("A4/4. G4 F4/2") }
      ]
    }
  },

  "approach-chords": {
    "from-above": {
      title: "Each chord from a half step above", line: { position: 10 }, tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Ebm7 Dm7",      solo: seq("Gb4 Bb4 Db5 Bb4 F4 A4 C5 A4") },
        { chord: "Ab7 G7",        solo: seq("C5 Eb5 Gb5 Eb5 B4 D5 F5 D5") },
        { chord: "Dbmaj7 Cmaj7",  solo: seq("F4 Ab4 C5 Ab4 E4 G4 B4 G4") },
        { chord: "Cmaj7",         solo: seq("C5/2 r/2") }
      ]
    },
    "from-below": {
      title: "Each chord from a half step below", line: { position: 9 }, tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "C#m7 Dm7",      solo: seq("E4 G#4 B4 G#4 F4 A4 C5 A4") },
        { chord: "F#7 G7",        solo: seq("A#4 C#5 E5 C#5 B4 D5 F5 D5") },
        { chord: "Bmaj7 Cmaj7",   solo: seq("D#4 F#4 A#4 F#4 E4 G4 B4 G4") },
        { chord: "Cmaj7",         solo: seq("C5/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: two chords from above", tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Dm7",         solo: seq("D5/4. A4 C5/2") },
        { chord: "G7",          solo: seq("B4/4. G4 F4/2") },
        { chord: "Cmaj7",       solo: seq("E4/1") },
        { chord: "Cmaj7",       solo: seq("r/2 G4/4 C5/4") },
        { chord: "Dm7 Ab7",     solo: seq("D5/4. A4 C5/2") },
        { chord: "G7 Dbmaj7",   solo: seq("B4/4. G4 F4/2") },
        { chord: "Cmaj7",       solo: seq("E4/1") },
        { chord: "Cmaj7",       solo: seq("r/4 G4/4 C5/2") }
      ]
    }
  },

  "modal-interchange": {
    "minor-iv": {
      title: "The minor iv", line: { position: 10, open: 20 }, tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7", solo: seq("E4 G4 B4 D5 C5/2") },
        { chord: "Cmaj7", solo: seq("B4/2 G4/2") },
        { chord: "Fmaj7", solo: seq("C5/4 E5/4 A4/2") },
        { chord: "Fm6",   solo: seq("C5/4 D5/4 Ab4/2") },
        { chord: "Cmaj7", solo: seq("G4/2 E4/2") },
        { chord: "Am7",   solo: seq("C5/4 A4/4 E4/4 G4/4") },
        { chord: "Dm7",   solo: seq("F4 A4 C5 E5 D5/4 C5/4") },
        { chord: "G7",    solo: seq("B4/2 F4/2") }
      ]
    },
    "borrowed": {
      title: "Borrowed chords in a phrase", line: { position: 10 }, tempo: 100, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7",  solo: seq("G4 B4 D5 E5 D5/4 B4/4") },
        { chord: "Cmaj7",  solo: seq("C5/2 r/2") },
        { chord: "Abmaj7", solo: seq("Ab4@3 C5 Eb5 C5 G4/2") },
        { chord: "Abmaj7", solo: seq("C5/4 Bb4/4 Ab4/2") },
        { chord: "Dm7b5",  solo: seq("D4 F4 Ab4 C5 Ab4/4 F4/4") },
        { chord: "G7",     solo: seq("G4 B4 D5 F5 Eb5/4 D5/4") },
        { chord: "Cmaj7",  solo: seq("E5/4 D5 C5 B4/2") },
        { chord: "Cmaj7",  solo: seq("C5/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: the same tune with borrowed chords", tempo: 96, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7",     solo: seq("C5/4. D5 E5/2") },
        { chord: "Fmaj7",     solo: seq("D5/4. C5 A4/2") },
        { chord: "Cmaj7",     solo: seq("G4/1") },
        { chord: "G7",        solo: seq("F4/4. G4 B4/2") },
        { chord: "Cmaj7",     solo: seq("C5/4. D5 E5/2") },
        { chord: "Fm6",       solo: seq("D5/4. C5 Ab4/2") },
        { chord: "Abmaj7",    solo: seq("G4/1") },
        { chord: "G7",        solo: seq("F4/4. G4 B4/2") }
      ]
    }
  },

  "step-by-step": {
    "plain": tune(["Cmaj7", "Am7", "Dm7", "G7", "Cmaj7", "Fmaj7", "Dm7 G7", "Cmaj7"], { title: "A melody with plain chords" }),
    "two-fives": tune(["Cmaj7", "Em7 A7", "Dm7", "G7", "Gm7 C7", "Fmaj7", "Dm7 G7", "Cmaj7"], { title: "The melody with ii-Vs" }),
    "colours": tune(["Cmaj7", "C#dim7", "Dm7", "Db7", "Cmaj7", "Fmaj7", "Fm6 Bb7", "Cmaj7"], { title: "The melody with new colours" }, { 3: "Cb5/2 F4/2" }),
    "bonus": {
      title: "Bonus phrase: a second tune, reharmonised", tempo: 92, comp: ["drop2", "shell"], swing: true,
      bars: [
        { chord: "Cmaj7",        solo: seq("C5/4. B4 G4/2") },
        { chord: "Am7",          solo: seq("E4/4. G4 A4/2") },
        { chord: "Dm7 G7",       solo: seq("C5/4. A4 F4/2") },
        { chord: "Cmaj7",        solo: seq("E4/1") },
        { chord: "Cmaj7 C#dim7", solo: seq("C5/4. B4 G4/2") },
        { chord: "Em7 A7",       solo: seq("E4/4. G4 A4/2") },
        { chord: "Dm7 Db7",      solo: seq("C5/4. A4 F4/2") },
        { chord: "Cmaj7",        solo: seq("E4/1") }
      ]
    }
  }
};
