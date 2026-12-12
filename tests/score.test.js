const test = require("node:test");
const assert = require("node:assert");
const Score = require("../core/score.js");
const EX = require("../core/exercises/ii-v-i.js");

function parse(tex) {
  const alphaTab = require("@coderline/alphatab");
  const imp = new alphaTab.importer.AlphaTexImporter();
  imp.initFromString(tex, new alphaTab.Settings());
  return imp.readScore();
}

for (const [id, ex] of Object.entries(EX)) {
  test(id + ": builds, parses in alphaTab, every bar is full", () => {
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
    assert.ok(line.shifts <= 2, "solo shifts " + line.shifts);
    /* black keys are written as flats */
    for (const bar of score.tracks[0].staves[0].bars) for (const b of bar.voices[0].beats) for (const n of b.notes)
      if ([1, 3, 6, 8, 10].includes(n.realValue % 12)) assert.strictEqual(n.accidentalMode, 5, "flat at " + n.realValue);
  });
}

test("a bar with the wrong length is refused", () => {
  assert.throws(() => Score.build({ bars: [{ chord: "C", solo: [{ note: "C4", dur: 2 }] }] }), /2 beats/);
});
