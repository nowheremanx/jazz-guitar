/* Exercises for the Styles section: medium swing, bebop, bossa nova, ballads, the jazz waltz, soul jazz and funk,
   gypsy jazz and guitarists' phrasing. Original lines and parts written for this course. CC BY 4.0. */
var seq = require("./seq.js").seq;

/* the bossa nova guitar pattern in one voice: the thumb on 1 and 3 (root, then the fifth below or above), the fingers
   on the bossa clave, 1, 2& and 4 in the first bar and 2 and 3& in the second */
function d(tok, dur) { var p = tok.split("@"); return p[0] + dur + (p[1] ? "@" + p[1] : ""); }   /* "G2@6", "/4" -> "G2/4@6" */
function bossaA(full, fingers, fifth) { return seq(full + "/4. " + fingers + " " + d(fifth, "/4") + " " + fingers + "/4"); }
function bossaB(root, fingers, fifth) { return seq(d(root, "/4") + " " + fingers + "/4 " + fifth + " " + fingers + "/4."); }
/* la pompe: 1 and 3 held a beat, 2 and 4 short and accented */
function pompe(s) { return seq(s + "/4 " + s + "> r " + s + "/4 " + s + "> r"); }
/* jazz waltz comping: 1 and the and of 2, or 2 and the and of 3 */
function waltz1(s) { return seq(s + "/4. " + s + "/4."); }
function waltz2(s) { return seq("r/4 " + s + "/4. " + s); }

module.exports = {
  "medium-swing": {
    "accents": {
      title: "Accents on the and", tempo: 140, comp: "shell", compRhythm: "four", swing: true,
      bars: [
        { chord: "F6",      solo: seq("r C4> D4 F4> A4 G4> F4 D4>") },
        { chord: "D7",      solo: seq("C4 D4> F#4 A4> C5 Bb4> A4 F#4>") },
        { chord: "Gm7",     solo: seq("G4 Bb4> D5 F5> E5 D5> C5 Bb4>") },
        { chord: "C7",      solo: seq("A4 Bb4> A4 G4> E4/4 r C4>") },
        { chord: "F6",      solo: seq("A4/4 r/4 r F4> A4 C5>") },
        { chord: "D7",      solo: seq("Eb5 D5> C5 A4> F#4 A4> C5 Eb5>") },
        { chord: "Gm7 C7",  solo: seq("D5 Bb4> G4 F4> E4 G4> Bb4 Db5>") },
        { chord: "F6",      solo: seq("C5/4 r A4> F4/4 r/4") }
      ]
    },
    "space": {
      title: "Quarter notes and space", tempo: 140, comp: "shell", compRhythm: "charleston", swing: true,
      bars: [
        { chord: "Bb7",     solo: seq("r/4 D4/4 F4 G4> r/4") },
        { chord: "Eb7",     solo: seq("G4/4 F4/4 Db4/4> r/4") },
        { chord: "Bb7",     solo: seq("r/2 r Bb4 Ab4 F4") },
        { chord: "Fm7 Bb7", solo: seq("Ab4/4 G4/4 F4/4 Ab4> r") },
        { chord: "Eb7",     solo: seq("G4/4 r/2 r Db5>") },
        { chord: "Edim7",   solo: seq("Db5/4 Bb4/4 G4/4 E4/4") },
        { chord: "Bb7 G7",  solo: seq("F4/4 D4> r B3/4 F4/4") },
        { chord: "Cm7 F7",  solo: seq("Eb4/4 G4/4 A4/4 C5> r") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a tune that leans on the and", tempo: 132, comp: "shell", compRhythm: "four", swing: true,
      bars: [
        { chord: "F6",     solo: seq("r/4 A4/4 C5 D5/4.>") },
        { chord: "D7",     solo: seq("C5/4 A4/4 F#4/2") },
        { chord: "Gm7",    solo: seq("r/4 Bb4/4 D5 F5/4.>") },
        { chord: "C7",     solo: seq("E5/4 D5/4 Bb4/2") },
        { chord: "F6",     solo: seq("r/4 A4/4 C5 D5/4.>") },
        { chord: "D7",     solo: seq("C5/4 A4/4 F#4/4 A4/4") },
        { chord: "Gm7 C7", solo: seq("Bb4/4 A4 G4> r/4 E4/4") },
        { chord: "F6",     solo: seq("F4/2 r/2") }
      ]
    }
  },
  "bebop-lines": {
    "bebop-scale": {
      title: "The bebop scale", tempo: 140, comp: "shell", swing: true, line: { open: 20 },
      bars: [
        { chord: "Gm7",     solo: seq("G4 A4 Bb4 D5 F5 D5 Bb4 A4") },
        { chord: "C7",      solo: seq("C5 B4 Bb4 A4 G4 F4 E4 G#4") },
        { chord: "Fmaj7",   solo: seq("A4 C5 E5 D5 C5 A4 G4 F4") },
        { chord: "Fmaj7",   solo: seq("E5/4 C5/4 r/2") },
        { chord: "Gm7",     solo: seq("r G4 Bb4 D5 F5 E5 D5 C5") },
        { chord: "C7",      solo: seq("Bb4 A4 G4 F4 E4 D4 C4 B3") },
        { chord: "Fmaj7 D7", solo: seq("C4 E4 F4 A4 C5 A4 F#4 Eb4") },
        { chord: "Gm7 C7",  solo: seq("D4 F4 Bb4 D5 C5 Bb4 G4 E4") }
      ]
    },
    "triplets": {
      title: "Triplets and enclosures", tempo: 130, comp: "shell", swing: true, line: { position: 10 },
      bars: [
        { chord: "Cm7",     solo: seq("C4/8t Eb4/8t G4/8t Bb4 D5 C5 Bb4 G4 Eb4") },
        { chord: "F7",      solo: seq("F4/8t A4/8t C5/8t Eb5 D5 C5 A4 Eb5 C#5") },
        { chord: "Bbmaj7",  solo: seq("D5/4 C5/8t Bb4/8t A4/8t F4 D4 r/4") },
        { chord: "Bbmaj7",  solo: seq("r/2 r/4 F4 D4") },
        { chord: "Cm7",     solo: seq("Eb4 G4 Bb4 D5 C5/8t D5/8t C5/8t Bb4 G4") },
        { chord: "F7",      solo: seq("A4/8t C5/8t Eb5/8t D5 Db5 C5 A4 F4 Eb4") },
        { chord: "Bbmaj7 G7", solo: seq("D4 F4 A4 C5 B4/8t D5/8t F5/8t Eb5/4") },
        { chord: "Cm7 F7",  solo: seq("D5 C5 Bb4 G4 A4/8t C5/8t Eb5/8t r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one passing tone", tempo: 120, comp: "shell", swing: true,
      bars: [
        { chord: "Gm7",   solo: seq("Bb4/4. A4 G4/2") },
        { chord: "C7",    solo: seq("C5 B4 Bb4 A4 G4/2") },
        { chord: "Fmaj7", solo: seq("A4/2. r/4") },
        { chord: "Fmaj7", solo: seq("r/2 r/4 r C5") },
        { chord: "Gm7",   solo: seq("D5/4. C5 Bb4/2") },
        { chord: "C7",    solo: seq("C5 B4 Bb4 A4 G4 F4 E4/4") },
        { chord: "Fmaj7", solo: seq("F4/2 r/4 A4 C5") },
        { chord: "Fmaj7", solo: seq("E5/4 C5/4 A4/2") }
      ]
    }
  },
  "bossa-nova": {
    "thumb-and-fingers": {
      title: "The thumb and the fingers", tempo: 120, comp: "none",
      bars: [
        { chord: "Cmaj7", solo: bossaA("x-3-5-4-5-x", "x-x-5-4-5-x", "G2@6") },
        { chord: "Cmaj7", solo: bossaB("C3@5", "x-x-5-4-5-x", "G2@6") },
        { chord: "Dm7",   solo: bossaA("x-5-7-5-6-x", "x-x-7-5-6-x", "A2@6") },
        { chord: "G7",    solo: bossaB("G2@6", "x-x-3-4-3-x", "D3@5") },
        { chord: "Cmaj7", solo: bossaA("x-3-5-4-5-x", "x-x-5-4-5-x", "G2@6") },
        { chord: "A7",    solo: bossaB("A2@6", "x-x-5-6-5-x", "E3@5") },
        { chord: "Dm7",   solo: bossaA("x-5-7-5-6-x", "x-x-7-5-6-x", "A2@6") },
        { chord: "G7",    solo: bossaB("G2@6", "x-x-3-4-3-x", "D3@5") }
      ]
    },
    "melody": {
      title: "A melody over the bossa rhythm", tempo: 120, comp: "drop2", compRhythm: "bossa",
      bars: [
        { chord: "Dm7",    solo: seq("r/4 A4/4 C5 E5/4.") },
        { chord: "G7",     solo: seq("D5/4. C5 B4/4 r E5") },
        { chord: "Cmaj7",  solo: seq("r/4 D5 E5/4 C5 B4/4") },
        { chord: "Cmaj7",  solo: seq("B4/2 r/4 r A4") },
        { chord: "Dm7",    solo: seq("r/4 F4 A4/4. C5/4") },
        { chord: "G7",     solo: seq("B4/4. A4 G4/4 r E4") },
        { chord: "Em7 A7", solo: seq("r/4 G4 B4 C#5/2") },
        { chord: "Dm7 G7", solo: seq("D5/4 A4/4 B4/4 G4/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a little bossa tune", tempo: 116, comp: "drop2", compRhythm: "bossa",
      bars: [
        { chord: "Cmaj7",  solo: seq("r/4 G4 E5/4. D5/4") },
        { chord: "A7",     solo: seq("C#5/2. r/4") },
        { chord: "Dm7",    solo: seq("r/4 F4 D5/4. C5/4") },
        { chord: "G7",     solo: seq("B4/2. r/4") },
        { chord: "Em7",    solo: seq("r/4 G4 E5/4. D5/4") },
        { chord: "A7",     solo: seq("C#5/4. B4 A4/2") },
        { chord: "Dm7 G7", solo: seq("F4/4. A4 B4/2") },
        { chord: "Cmaj7",  solo: seq("C5/1") }
      ]
    }
  },
  "ballads": {
    "fills": {
      title: "Long notes and a fill", tempo: 66, comp: "drop2",
      bars: [
        { chord: "Fmaj7",       solo: seq("C5/2. A4/4") },
        { chord: "Em7b5 A7",    solo: seq("Bb4/2 A4/4 G4/4") },
        { chord: "Dm7",         solo: seq("F4/2. r/4") },
        { chord: "G7",          solo: seq("D4/2 r/16 F4/16 A4/16 B4/16 D5/16 C5/16 B4/16 G4/16") },
        { chord: "Gm7",         solo: seq("D5/2. C5/4") },
        { chord: "C7",          solo: seq("Bb4/2 A4/16 Bb4/16 A4/16 G4/16 E4/16 G4/16 Bb4/16 Db5/16") },
        { chord: "Fmaj7",       solo: seq("C5/4 A4/2.") },
        { chord: "Gm7 C7",      solo: seq("r/4 Bb4/4 G4/4 E4/4") }
      ]
    },
    "double-time": {
      title: "Double time", tempo: 60, comp: "drop2",
      bars: [
        { chord: "Gm7",   solo: seq("G4/4 D4/16 F4/16 A4/16 Bb4/16 D5/16 C5/16 Bb4/16 A4/16 G4/16 F4/16 E4/16 D4/16") },
        { chord: "C7",    solo: seq("E4/16 G4/16 Bb4/16 Db5/16 C5/16 Bb4/16 A4/16 G4/16 Ab4/16 G4/16 F4/16 E4/16 G4 Bb4") },
        { chord: "Fmaj7", solo: seq("A4/2 r/16 F4/16 A4/16 C5/16 E5 D5") },
        { chord: "Fmaj7", solo: seq("C5/2. r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: long notes and one fill", tempo: 66, comp: "drop2",
      bars: [
        { chord: "Fmaj7",  solo: seq("A4/2. G4/4") },
        { chord: "Dm7",    solo: seq("F4/1") },
        { chord: "Gm7",    solo: seq("Bb4/2. A4/4") },
        { chord: "C7",     solo: seq("G4/2 r/16 E4/16 G4/16 Bb4/16 D5/16 C5/16 Bb4/16 G4/16") },
        { chord: "Am7",    solo: seq("A4/2. C5/4") },
        { chord: "D7",     solo: seq("D5/2. C5/4") },
        { chord: "Gm7 C7", solo: seq("Bb4/2 E4/4 G4/4") },
        { chord: "Fmaj7",  solo: seq("A4/1") }
      ]
    }
  },
  "jazz-waltz": {
    "line-in-three": {
      title: "A line in three", tempo: 150, time: 3, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("D4/4 F4 A4 C5/4") },
        { chord: "Dm7",   solo: seq("E5 D5 C5 A4 F4/4") },
        { chord: "G7",    solo: seq("F4/4 B4 D5 F5/4") },
        { chord: "G7",    solo: seq("E5 D5 B4 G4 Ab4/4") },
        { chord: "Cmaj7", solo: seq("G4/2 E4/4") },
        { chord: "Cmaj7", solo: seq("r/4 G4 B4 D5/4") },
        { chord: "A7",    solo: seq("C#5/4. B4 A4/4") },
        { chord: "A7",    solo: seq("G4 Bb4 A4 G4 E4 C#4") }
      ]
    },
    "waltz-comping": {
      title: "Comping in three", tempo: 150, time: 3, comp: "none", swing: true,
      bars: [
        { chord: "Cmaj7", solo: waltz1("x-3-2-4-x-x") },
        { chord: "Am7",   solo: waltz2("5-x-5-5-x-x") },
        { chord: "Dm7",   solo: waltz1("x-5-3-5-x-x") },
        { chord: "G7",    solo: waltz2("3-x-3-4-x-x") },
        { chord: "Em7",   solo: waltz1("x-7-5-7-x-x") },
        { chord: "A7",    solo: waltz2("5-x-5-6-x-x") },
        { chord: "Dm7",   solo: waltz1("x-5-3-5-x-x") },
        { chord: "G7",    solo: waltz2("3-x-3-4-x-x") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a waltz tune", tempo: 140, time: 3, comp: "drop2", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("A4/2 C5/4") },
        { chord: "G7",    solo: seq("B4/2 G4/4") },
        { chord: "Cmaj7", solo: seq("E5/2.") },
        { chord: "A7",    solo: seq("C#5/2 A4/4") },
        { chord: "Dm7",   solo: seq("D5/2 C5/4") },
        { chord: "G7",    solo: seq("B4/2 F4/4") },
        { chord: "Cmaj7", solo: seq("E4/2 G4/4") },
        { chord: "Cmaj7", solo: seq("C5/2.") }
      ]
    }
  },
  "soul-jazz": {
    "riff": {
      title: "A soul jazz riff", tempo: 110, comp: "shell", swing: true,
      bars: [
        { chord: "F7",     solo: seq("r Ab4 A4/4 C5 D5 C5/4") },
        { chord: "F7",     solo: seq("C5/4+Eb5 C5+Eb5 r A4/4+C5 F4/4") },
        { chord: "Bb7",    solo: seq("r Db4 D4/4 F4 G4 F4/4") },
        { chord: "Bb7",    solo: seq("Ab4/4+D5 Ab4+D5 r F4/2") },
        { chord: "F7",     solo: seq("r Ab4 A4/4 C5 D5 C5/4") },
        { chord: "F7",     solo: seq("C5/4+Eb5 C5+Eb5 r A4/4+C5 r/4") },
        { chord: "C7 Bb7", solo: seq("E4/4 G4 Bb4 D4/4 F4 Ab4") },
        { chord: "F7 C7",  solo: seq("A4/4 F4/4 E4 G4 Bb4/4") }
      ]
    },
    "minor-groove": {
      title: "A minor groove", tempo: 120, comp: "shell", swing: true,
      bars: [
        { chord: "Fm7", solo: seq("F4 Ab4 Bb4 B4 C5/4 Ab4/4") },
        { chord: "Bb7", solo: seq("D5/4 Ab4+D5 r Ab4/4+D5 F4/4") },
        { chord: "Fm7", solo: seq("F4 Ab4 Bb4 B4 C5 Eb5 C5/4") },
        { chord: "Bb7", solo: seq("Bb3/4+Bb4 Ab3/4+Ab4 F3/2+F4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a soul jazz tune", tempo: 108, comp: "shell", swing: true,
      bars: [
        { chord: "F7",  solo: seq("F4/4 Ab4 A4 C5/4 r/4") },
        { chord: "F7",  solo: seq("D5/4 C5/4 A4/2") },
        { chord: "Bb7", solo: seq("r/4 D5 Db5 Bb4/2") },
        { chord: "F7",  solo: seq("A4/4+C5 A4+C5 r F4/2") },
        { chord: "C7",  solo: seq("E4/4 G4 Bb4 C5/2") },
        { chord: "Bb7", solo: seq("D5/4 F4 Ab4 Bb4/2") },
        { chord: "F7",  solo: seq("F4/4 Ab4 A4 C5/4 r/4") },
        { chord: "F7",  solo: seq("Eb4/4+A4 Eb4+A4 r F4/2") }
      ]
    }
  },
  "funk-comping": {
    "sixteenths": {
      title: "Funk comping in sixteenths", tempo: 92, comp: "none",
      bars: [
        { chord: "Am7", solo: seq("x-x-5-5-5-5/8 r/16 x-x-5-5-5-5/16 r/8 x-x-5-5-5-5/16 r/16 r/16 x-x-4-4-4-4/16 x-x-5-5-5-5/8 r/4") },
        { chord: "D9",  solo: seq("x-x-4-5-5-5/16 r/16 x-x-4-5-5-5/16 r/16 r/4 x-x-4-5-5-5/8 r/8 r/16 E#3/16@4+B3@3+D#4@2+G#4@1 x-x-4-5-5-5/16 r/16") },
        { chord: "Am7", solo: seq("x-x-5-5-5-5/8 r/16 x-x-5-5-5-5/16 r/8 x-x-5-5-5-5/16 r/16 r/16 x-x-4-4-4-4/16 x-x-5-5-5-5/8 r/4") },
        { chord: "D9",  solo: seq("x-x-4-5-5-5/16 r/16 x-x-4-5-5-5/16 r/16 r/4 x-x-4-5-5-5/8 r/8 r/16 E#3/16@4+B3@3+D#4@2+G#4@1 x-x-4-5-5-5/16 r/16") }
      ]
    },
    "ninth-and-thirteenth": {
      title: "Ninth and thirteenth on one chord", tempo: 96, comp: "none",
      bars: [
        { chord: "E9", solo: seq("x-x-6-7-7-7/16 r/16 r/16 x-x-6-7-7-7/16 r/16 x-x-6-7-7-7/16 r/8 x-x-6-7-7-9/16 r/16 x-x-6-7-7-9/16 r/16 x-x-6-7-7-7/8 r/8") },
        { chord: "E9", solo: seq("x-x-6-7-7-7/16 r/16 x-x-6-7-7-9/16 r/16 x-x-6-7-7-7/8 r/8 r/16 x-x-6-7-7-9/16 r/16 x-x-6-7-7-9/16 x-x-6-7-7-7/4") },
        { chord: "E9", solo: seq("x-x-6-7-7-7/16 r/16 r/16 x-x-6-7-7-7/16 r/16 x-x-6-7-7-7/16 r/8 x-x-6-7-7-9/16 r/16 x-x-6-7-7-9/16 r/16 x-x-6-7-7-7/8 r/8") },
        { chord: "E9", solo: seq("r/4 r/16 x-x-6-7-7-7/16 r/8 x-x-6-7-7-9/16 r/16 x-x-6-7-7-9/16 r/16 x-x-6-7-7-7/8 r/8") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a hook and two stabs", tempo: 92, comp: "none", line: { position: 4 },
      bars: [
        { chord: "Am7", solo: seq("A3/8 r/16 C4/16 r/16 D4/16 r/8 E4/8 r/16 D4/16 C4/4") },
        { chord: "D9",  solo: seq("x-x-4-5-5-5/16 r/16 x-x-4-5-5-5/16 r/16 r/4 F#4/8 E4/8 D4/4") },
        { chord: "Am7", solo: seq("A3/8 r/16 C4/16 r/16 D4/16 r/8 E4/8 r/16 D4/16 C4/4") },
        { chord: "D9",  solo: seq("x-x-4-5-5-5/16 r/16 x-x-4-5-5-5/16 r/16 r/4 r/8 x-x-4-5-5-5/8 r/4") }
      ]
    }
  },
  "la-pompe": {
    "pompe": {
      title: "La pompe", tempo: 150, comp: "none", swing: true,
      bars: [
        { chord: "Am6", solo: pompe("5-x-4-5-5-x") },
        { chord: "Am6", solo: pompe("5-x-4-5-5-x") },
        { chord: "Dm6", solo: pompe("x-5-3-4-3-x") },
        { chord: "Dm6", solo: pompe("x-5-3-4-3-x") },
        { chord: "Am6", solo: pompe("5-x-4-5-5-x") },
        { chord: "E7",  solo: pompe("x-7-6-7-x-x") },
        { chord: "Am6", solo: pompe("5-x-4-5-5-x") },
        { chord: "E7",  solo: pompe("x-7-6-7-x-x") }
      ]
    },
    "gypsy-line": {
      title: "Arpeggios over la pompe", tempo: 140, comp: "drop2", compRhythm: "pompe", swing: true,
      bars: [
        { chord: "Am6", solo: seq("A3 C4 E4 F#4 A4 C5 E5 C5") },
        { chord: "Am6", solo: seq("A4 F#4 E4 C4 A3/4 r/4") },
        { chord: "Dm6", solo: seq("D4/8t F4/8t A4/8t B4/4 A4 F4 D4/4") },
        { chord: "Dm6", solo: seq("E4 F4 G#4 A4 D5/4 r/4") },
        { chord: "Am6", solo: seq("C5/4. B4 A4 F#4 E4 C4") },
        { chord: "E7",  solo: seq("D5 B4 G#4 F4 D4 B3 G#3 B3") },
        { chord: "Am6", solo: seq("C4 E4 F#4 A4 C5 A4 E4 C4") },
        { chord: "E7",  solo: seq("B3 D4 F4 G#4 E4/4 r/4") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: a minor tune over la pompe", tempo: 132, comp: "drop2", compRhythm: "pompe", swing: true,
      bars: [
        { chord: "Am6", solo: seq("A4/4 C5/4 E5/2") },
        { chord: "Am6", solo: seq("F#5/4. E5 C5/2") },
        { chord: "Dm6", solo: seq("D5/4 F5/4 B4/2") },
        { chord: "Dm6", solo: seq("A4/2. r/4") },
        { chord: "Am6", solo: seq("C5/4. B4 A4/4 E4/4") },
        { chord: "E7",  solo: seq("G#4/4 B4/4 D5/4 F5/4") },
        { chord: "Am6", solo: seq("E5/2. C5/4") },
        { chord: "Am6", solo: seq("A4/2 r/2") }
      ]
    }
  },
  "guitar-phrasing": {
    "riff": {
      title: "One riff through a blues", tempo: 130, comp: "shell", compRhythm: "four", swing: true,
      bars: [
        { chord: "F7",     solo: seq("C5 D5 C5 Ab4 F4/4 r/4") },
        { chord: "Bb7",    solo: seq("C5 D5 C5 Ab4 F4/4 r/4") },
        { chord: "F7",     solo: seq("r/2 A4 C5 A4 F4") },
        { chord: "F7",     solo: seq("Eb4/2 r/2") },
        { chord: "Bb7",    solo: seq("C5 D5 C5 Ab4 F4/4 r/4") },
        { chord: "Bb7",    solo: seq("C5 D5 C5 Ab4 F4 Ab4 F4/4") },
        { chord: "F7",     solo: seq("C5 D5 C5 Ab4 F4/4 r/4") },
        { chord: "D7",     solo: seq("C5 D5 C5 A4 F#4/4 r/4") },
        { chord: "Gm7",    solo: seq("D5 F5 D5 Bb4 G4/4 r/4") },
        { chord: "C7",     solo: seq("Bb4 C5 Bb4 G4 E4/4 r/4") },
        { chord: "F7 D7",  solo: seq("A4/4 F4/4 F#4/4 A4/4") },
        { chord: "Gm7 C7", solo: seq("Bb4/4 G4/4 E4 G4 Bb4 B4") }
      ]
    },
    "notes-octaves-chords": {
      title: "Single notes, octaves, chords", tempo: 120, comp: "shell", swing: true,
      bars: [
        { chord: "Dm7",   solo: seq("r/4 A4 C5/4 A4 r/4") },
        { chord: "G7",    solo: seq("B4/4. G4 r/2") },
        { chord: "Dm7",   solo: seq("r/4 A3@4+A4 C4/4@3+C5 A3@4+A4 r/4") },
        { chord: "G7",    solo: seq("B3/4.@4+B4 G3@4+G4 r/2") },
        { chord: "Dm7",   solo: seq("r/4 x-x-x-5-6-5 x-x-x-7-6-8/4 x-x-x-5-6-5 r/4") },
        { chord: "G7",    solo: seq("x-x-x-7-6-7/4. x-x-9-7-8-x r/2") },
        { chord: "Cmaj7", solo: seq("E4/4 D4 B3 G3/4 E3/4") },
        { chord: "Cmaj7", solo: seq("x-3-5-4-5-x/2 r/2") }
      ]
    },
    "bonus": {
      title: "Bonus phrase: one phrase, three ways", tempo: 112, comp: "shell", swing: true,
      bars: [
        { chord: "Dm7",    solo: seq("C5/4. A4 F4/2") },
        { chord: "G7",     solo: seq("B4/2 r/2") },
        { chord: "Dm7",    solo: seq("C4/4.@3+C5 A3@4+A4 F3/2@4+F4") },
        { chord: "G7",     solo: seq("B3/2@3+B4 r/2") },
        { chord: "Dm7",    solo: seq("x-x-x-7-6-8/4. x-x-x-5-6-5 x-x-7-5-6-x/2") },
        { chord: "G7",     solo: seq("x-x-x-7-6-7/2 r/2") },
        { chord: "Dm7 G7", solo: seq("C5/4. A4 B4/2") },
        { chord: "Cmaj7",  solo: seq("x-3-5-4-5-x/1") }
      ]
    }
  },
  "change-of-clothes": {
    "swing": {
      title: "Change of Clothes: swing", tempo: 132, swing: true, comp: "shell", compRhythm: "four", line: { open: 20 },
      bars: [
        { chord: "Fmaj7", solo: seq("A4/4 C5/4@2 E5/2") },
        { chord: "D7", solo: seq("D5/4. C5 A4/4 F#4/4") },
        { chord: "Gm7", solo: seq("G4/4 Bb4/4 D5/2") },
        { chord: "C7", solo: seq("C5/4.@1 Bb4 G4/4 E4/4") },
        { chord: "Am7", solo: seq("A4/4 C5/4@2 E5/2") },
        { chord: "D7b9", solo: seq("Eb5/4. D5 C5/4 A4/4") },
        { chord: "Gm7 C7", solo: seq("Bb4/4 A4/4 G4/4 E4/4") },
        { chord: "Fmaj7", solo: seq("F4/2. r/4") }
      ]
    },
    "bossa": {
      title: "Change of Clothes: bossa nova", tempo: 120, comp: "drop2", compRhythm: "bossa", line: { open: 20 },
      bars: [
        { chord: "Fmaj7", solo: seq("r/4 A4 C5@2 E5/2") },
        { chord: "D7", solo: seq("r/4 D5 C5 A4/4 F#4/4") },
        { chord: "Gm7", solo: seq("r/4 G4 Bb4 D5/2") },
        { chord: "C7", solo: seq("r/4 C5@1 Bb4 G4/4 E4/4") },
        { chord: "Am7", solo: seq("r/4 A4 C5@2 E5/2") },
        { chord: "D7b9", solo: seq("r/4 Eb5 D5 C5/4 A4/4") },
        { chord: "Gm7 C7", solo: seq("Bb4/4. A4 G4/4. E4") },
        { chord: "Fmaj7", solo: seq("F4/1") }
      ]
    },
    "ballad": {
      title: "Change of Clothes: ballad", tempo: 63, comp: "drop2", line: { open: 20 },
      bars: [
        { chord: "Fmaj7", solo: seq("A4/2 C5/4@2 E5/4") },
        { chord: "D7", solo: seq("D5/2 C5/4 A4/8 F#4/8") },
        { chord: "Gm7", solo: seq("G4/4 Bb4/4 D5/2") },
        { chord: "C7", solo: seq("C5/2@1 r/16 Bb4/16 A4/16 G4/16 E4/4") },
        { chord: "Am7", solo: seq("A4/2 C5/4@2 E5/4") },
        { chord: "D7b9", solo: seq("Eb5/2 D5/4 C5/8 A4/8") },
        { chord: "Gm7 C7", solo: seq("Bb4/4. A4/8 G4/4. E4/8") },
        { chord: "Fmaj7", solo: seq("F4/1") }
      ]
    },
    "funk": {
      title: "Change of Clothes: funk", tempo: 96, comp: "none",
      bars: [
        { chord: "Fmaj7", solo: seq("A3/8 r/16 C4/16 r/16 E4/8. r/16 x-x-3-5-5-5/16 r/16 x-x-3-5-5-5/16 r/8 x-x-3-5-5-5/8") },
        { chord: "D7", solo: seq("D4/16 r/16 C4/16 r/16 A3/8 F#3/8 r/16 x-x-4-5-3-5/16 r/16 x-x-4-5-3-5/16 r/8 x-x-4-5-3-5/8") },
        { chord: "Gm7", solo: seq("G3/8 r/16 Bb3/16 r/16 D4/8. r/16 x-x-3-3-3-3/16 r/16 x-x-3-3-3-3/16 r/8 x-x-3-3-3-3/8") },
        { chord: "C7", solo: seq("C4/16 r/16 Bb3/16 r/16 G3/8 E3/8 r/16 x-x-2-3-1-3/16 r/16 x-x-2-3-1-3/16 r/8 x-x-2-3-1-3/8") },
        { chord: "Am7", solo: seq("A3/8 r/16 C4/16 r/16 E4/8. r/16 x-x-5-5-5-5/16 r/16 x-x-5-5-5-5/16 r/8 x-x-5-5-5-5/8") },
        { chord: "D7b9", solo: seq("Eb4/16 r/16 D4/16 r/16 C4/8 A3/8 r/16 x-x-4-5-4-5/16 r/16 x-x-4-5-4-5/16 r/8 x-x-4-5-4-5/8") },
        { chord: "Gm7 C7", solo: seq("Bb3/8 A3/8 x-x-3-3-3-3/16 r/16 r/8 G3/8 E3/8 x-x-2-3-1-3/16 r/16 r/8") },
        { chord: "Fmaj7", solo: seq("F3/8 r/16 x-x-3-5-5-5/16 r/4 r/2") }
      ]
    }
  }
};
