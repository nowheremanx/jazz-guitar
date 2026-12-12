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
    assert.deepStrictEqual(got, line.notes.filter(n => !n.rest).map(n => n.midi));
    /* comping: no open strings, at most 4 fingers, fretted span <= 4 frets */
    for (const v of voicings) {
      const fr = v.frets.filter(f => f > 0);
      assert.ok(v.frets.every(f => f !== 0));
      assert.ok(Math.max(...fr) - Math.min(...fr) <= 4);
    }
    assert.ok(line.shifts <= 4, "solo shifts " + line.shifts);
    /* black keys are spelled as the exercise writes them: 5 = flat, 3 = sharp */
    const written = line.notes.filter(n => !n.rest);
    let i = 0;
    for (const bar of score.tracks[0].staves[0].bars) for (const b of bar.voices[0].beats) for (const n of b.notes) {
      const w = written[i++];
      if ([1, 3, 6, 8, 10].includes(n.realValue % 12))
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
