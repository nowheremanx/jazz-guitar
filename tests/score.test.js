const test = require("node:test");
const assert = require("node:assert");
const Score = require("../core/score.js");
const ALL = require("../core/exercises/index.js");

function parse(tex) {
  const alphaTab = require("@coderline/alphatab");
  const imp = new alphaTab.importer.AlphaTexImporter();
  imp.initFromString(tex, new alphaTab.Settings());
  return imp.readScore();
}

for (const [lesson, set] of Object.entries(ALL)) for (const [id, ex] of Object.entries(set)) {
  test(lesson + "/" + id + ": builds, parses in alphaTab, every bar is full", () => {
    const { tex, line, voicings } = Score.build(ex);
    const score = parse(tex);
    assert.deepStrictEqual(score.tracks.map(t => t.name), ["Solo", "Comping", "Bass"]);
    for (const t of score.tracks) assert.strictEqual(t.staves[0].bars.length, ex.bars.length, t.name + " bar count");
    /* solo pitches survive the round trip */
    const got = [];
    for (const bar of score.tracks[0].staves[0].bars) for (const b of bar.voices[0].beats) for (const n of b.notes) got.push(n.realValue);
    const sounding = line.notes.filter(n => !n.rest).flatMap(n => [n].concat(n.added || []));
    assert.deepStrictEqual(got, sounding.map(n => n.midi));
    /* comping: no open strings, at most 4 fingers, fretted span <= 4 frets */
    for (const v of voicings) {
      const fr = v.frets.filter(f => f > 0);
      assert.ok(v.frets.every(f => f !== 0));
      assert.ok(Math.max(...fr) - Math.min(...fr) <= 4);
    }
    assert.ok(line.shifts <= 4, "solo shifts " + line.shifts);
    /* black keys written as names are spelled as the exercise writes them: 5 = flat, 3 = sharp (a number is spelled
       from its chord, tested below) */
    const written = sounding;
    let i = 0;
    for (const bar of score.tracks[0].staves[0].bars) for (const b of bar.voices[0].beats) for (const n of b.notes) {
      const w = written[i++];
      if (typeof w.note === "string" && [1, 3, 6, 8, 10].includes(n.realValue % 12))
        assert.strictEqual(n.accidentalMode, String(w.note).includes("#") ? 3 : 5, "spelling at " + w.note);
    }
    /* every chord of the progression is named over the solo */
    const named = [];
    for (const bar of score.tracks[0].staves[0].bars) for (const b of bar.voices[0].beats) if (b.chordId) named.push(bar.staff.getChord(b.chordId).name);
    assert.deepStrictEqual(named, ex.bars.flatMap(b => b.chord.trim().split(/\s+/)));
  });
}

test("a bar with the wrong length is refused", () => {
  assert.throws(() => Score.build({ bars: [{ chord: "C", solo: [{ note: "C4", dur: 2 }] }] }), /2 beats/);
});

test("a two-chord bar needs something on beat 3", () => {
  assert.throws(() => Score.build({ bars: [{ chord: "Dm7 G7", solo: [{ note: "C4", dur: 2, dot: true }, { note: "D4", dur: 4 }] }] }), /beat 3/);
});

test("a note's string pin is kept", () => {
  const { line } = Score.build({ comp: "drop2", bars: [{ chord: "Cmaj7", solo: [{ note: "E4", dur: 1, str: 2 }] }] });
  assert.strictEqual(line.notes[0].string, 2);
  assert.strictEqual(line.notes[0].f, 5);
});

const BAR = (chord, extra) => Object.assign({ chord, solo: [{ note: "C4", dur: 2 }, { note: "E4", dur: 2 }] }, extra || {});

test("swing: every bar plays with a triplet feel", () => {
  const score = parse(Score.build({ comp: "drop2", swing: true, bars: [BAR("Cmaj7"), BAR("Dm7 G7")] }).tex);
  assert.deepStrictEqual(score.masterBars.map(m => m.tripletFeel), [2, 2]);
});

test("swing: a bar's own setting overrides the exercise's", () => {
  const ex = { comp: "drop2", bars: [BAR("Cmaj7"), BAR("Cmaj7", { swing: true }), BAR("Cmaj7", { swing: true }), BAR("Cmaj7", { swing: false })] };
  assert.deepStrictEqual(parse(Score.build(ex).tex).masterBars.map(m => m.tripletFeel), [0, 2, 2, 0]);
  const straight = parse(Score.build({ comp: "drop2", bars: [BAR("Cmaj7")] }).tex);
  assert.deepStrictEqual(straight.masterBars.map(m => m.tripletFeel), [0]);
});

test("compRhythm four: the comping strikes every beat, split between two chords", () => {
  const score = parse(Score.build({ comp: "drop2", compRhythm: "four", bars: [BAR("Cmaj7"), BAR("Dm7 G7")] }).tex);
  const bars = score.tracks[1].staves[0].bars;
  for (const bar of bars) {
    const beats = bar.voices[0].beats;
    assert.strictEqual(beats.length, 4);
    assert.ok(beats.every(b => b.duration === 4 && b.notes.length >= 3));
  }
  const pitches = b => b.notes.map(n => n.realValue).sort().join(",");
  const two = bars[1].voices[0].beats;
  assert.strictEqual(pitches(two[0]), pitches(two[1]));
  assert.strictEqual(pitches(two[2]), pitches(two[3]));
  assert.notStrictEqual(pitches(two[1]), pitches(two[2]));
});

test("an unknown comp rhythm is refused", () => {
  assert.throws(() => Score.build({ comp: "drop2", compRhythm: "polka", bars: [BAR("Cmaj7")] }), /comp rhythm/);
});

const { seq } = require("../core/exercises/seq.js");

test("seq: +note adds a higher note, and a rest takes none", () => {
  assert.deepStrictEqual(seq("C3/4+C4 E4+G4@2"), [
    { note: "C3", dur: 4, with: [{ note: "C4" }] },
    { note: "E4", dur: 8, with: [{ note: "G4", str: 2 }] }]);
  assert.throws(() => seq("r/4+C4"), /rest/);
});

test("double stops: the added note sits on a higher string near the line note and sounds as one beat", () => {
  const ex = { comp: "drop2", bars: [{ chord: "Cmaj7", solo: seq("C3/4+C4 D3/4+D4 E3/4+E4 G3/4+G4") }] };
  const { line, tex } = Score.build(ex);
  for (const n of line.notes) {
    assert.strictEqual(n.added.length, 1);
    const a = n.added[0];
    assert.strictEqual(a.midi - n.midi, 12);
    assert.ok(a.s > n.s, "added note on a higher string");
    assert.ok(a.f >= n.f - 2 && a.f <= n.f + 3, "added note within the hand");
  }
  const beats = parse(tex).tracks[0].staves[0].bars[0].voices[0].beats;
  assert.deepStrictEqual(beats.map(b => b.notes.length), [2, 2, 2, 2]);
});

test("double stops: a pinned added string is used, and a wrong one is refused", () => {
  const { line } = Score.build({ comp: "drop2", bars: [{ chord: "G7", solo: seq("B3/2+F4@2 F4/2+B4") }] });
  assert.strictEqual(line.notes[0].added[0].string, 2);
  assert.throws(() => Score.build({ comp: "drop2", bars: [{ chord: "G7", solo: seq("F4/1@2+B4@3") }] }), /not on string 3/);
  assert.throws(() => Score.build({ comp: "drop2", bars: [{ chord: "G7", solo: seq("B4/1+F4") }] }), /no place/);
});

test("seq: a chord shape strikes its strings together, low string first", () => {
  assert.deepStrictEqual(seq("x-3-2-4-3-x/4. 8-x-9-9-10-x"), [
    { note: 48, str: 5, with: [{ note: 52, str: 4 }, { note: 59, str: 3 }, { note: 62, str: 2 }], shape: true, dur: 4, dot: true },
    { note: 48, str: 6, with: [{ note: 59, str: 4 }, { note: 64, str: 3 }, { note: 69, str: 2 }], shape: true, dur: 8 }]);
  assert.throws(() => seq("x-x-x-5-x-x"), /two strings/);
  assert.throws(() => seq("x-3-2-4-3"), /bad token/);
});

test("chord shapes: every string sounds where it is written, as one beat", () => {
  const ex = { comp: "none", bars: [{ chord: "Dm7 G7", solo: seq("x-5-3-5-x-x/4 x-5-3-5-x-x/4 3-x-3-4-x-x/2") }] };
  const { line, tex } = Score.build(ex);
  assert.deepStrictEqual([line.notes[0].string, line.notes[0].f], [5, 5]);
  assert.deepStrictEqual(line.notes[0].added.map(a => [a.string, a.f]), [[4, 3], [3, 5]]);
  assert.deepStrictEqual(line.notes[2].added.map(a => [a.string, a.f]), [[4, 3], [3, 4]]);
  const beats = parse(tex).tracks[0].staves[0].bars[0].voices[0].beats;
  assert.deepStrictEqual(beats.map(b => b.notes.length), [3, 3, 3]);
});

test("a black key given as a number is spelled from its chord", () => {
  const modes = shape => {
    const out = [];
    for (const b of parse(Score.build(shape).tex).tracks[0].staves[0].bars[0].voices[0].beats)
      for (const n of b.notes) if ([1, 3, 6, 8, 10].includes(n.realValue % 12)) out.push(n.accidentalMode);
    return out;
  };
  /* F# in D7, Bb in C7, A# as the #9 of G7#9, Bb and Db (the b9) in C7b9: 3 = sharp, 5 = flat */
  assert.deepStrictEqual(modes({ comp: "none", bars: [{ chord: "D7", solo: seq("x-5-4-5-x-x/1") }] }), [3]);
  assert.deepStrictEqual(modes({ comp: "none", bars: [{ chord: "C7", solo: seq("x-3-2-3-x-x/1") }] }), [5]);
  assert.deepStrictEqual(modes({ comp: "none", bars: [{ chord: "G7#9", solo: seq("x-10-9-10-11-x/1") }] }), [3]);
  assert.deepStrictEqual(modes({ comp: "none", bars: [{ chord: "C7b9", solo: seq("x-3-2-3-2-x/1") }] }), [5, 5]);
});

test("comp none and bass none leave those tracks resting", () => {
  const ex = { comp: "none", bass: "none", bars: [{ chord: "C7", solo: seq("C3/1") }, { chord: "F7", solo: seq("F3/1") }] };
  const score = parse(Score.build(ex).tex);
  for (const t of score.tracks.slice(1)) {
    assert.strictEqual(t.staves[0].bars.length, 2);
    for (const bar of t.staves[0].bars) for (const b of bar.voices[0].beats) assert.ok(b.isRest, t.name + " rests");
  }
  assert.deepStrictEqual(Score.build(ex).voicings, []);
});

test("a slash chord's bass plays its written bass note on beats 1 and 3", () => {
  const ex = { bars: [{ chord: "D/C", voicing: "x 3 x 2 3 2", solo: seq("D4/1") }, { chord: "G7", solo: seq("B3/1") }] };
  const score = parse(Score.build(ex).tex);
  const bass = score.tracks[2].staves[0].bars.map(bar => bar.voices[0].beats.map(b => b.notes[0].realValue % 12));
  assert.deepStrictEqual(bass, [[0, 0], [7, 2]]);
});

test("bass pedal repeats each bar's bass note instead of moving to the fifth", () => {
  const ex = { bass: "pedal", bars: [{ chord: "Cmaj7", solo: seq("E4/1") }, { chord: "Dm7/C", solo: seq("F4/1") }] };
  const score = parse(Score.build(ex).tex);
  const bass = score.tracks[2].staves[0].bars.map(bar => bar.voices[0].beats.map(b => b.notes[0].realValue % 12));
  assert.deepStrictEqual(bass, [[0, 0], [0, 0]]);
});
