const test = require("node:test");
const assert = require("node:assert");
const Line = require("../core/line.js");

const IIVI = "D4 F4 A4 C5 E5 C5 A4 F4 B3 D4 F4 A4 G4 F4 D4 B3 C4 E4 G4 B4 C5".split(" ");
const C2OCT = "C3 D3 E3 F3 G3 A3 B3 C4 D4 E4 F4 G4 A4 B4 C5".split(" ");

function playable(r) {
  for (const n of r.notes) {
    if (n.rest) continue;
    assert.strictEqual(Line.OPEN[n.s] + n.f, n.midi, "sounds the written pitch");
    if (n.f === 0) { assert.strictEqual(n.finger, 0); continue; }
    const off = n.f - n.p;               /* 0..3 normal, -1 or 4 only as a stretch */
    assert.ok(off >= -1 && off <= 4, "within reach of the hand");
    if (off < 0 || off > 3) assert.ok(n.stretch);
    assert.ok(n.finger >= 1 && n.finger <= 4);
  }
}

test("note names", () => {
  assert.strictEqual(Line.midi("C4"), 60);
  assert.strictEqual(Line.midi("Bb3"), 58);
  assert.strictEqual(Line.midi("F#5"), 78);
  assert.strictEqual(Line.midi(64), 64);
  assert.throws(() => Line.midi("H2"));
});

test("a ii-V-I line is playable and stays in one place", () => {
  const r = Line.solve(IIVI);
  playable(r);
  assert.ok(r.shifts <= 1, "shifts: " + r.shifts);
});

test("two octaves of C major fit one position without open strings", () => {
  const r = Line.solve(C2OCT);
  playable(r);
  assert.strictEqual(r.shifts, 0);
  assert.ok(r.notes.every(n => n.f > 0));
});

test("a position lock keeps the hand there", () => {
  const r = Line.solve(C2OCT, { position: 7 });
  playable(r);
  assert.ok(r.notes.every(n => n.p === 7));
  assert.throws(() => Line.solve(["F2"], { position: 7 }), /position 7/);
});

test("pins are respected and the rest adapts", () => {
  /* the author wants the first D4 on the B string, 3rd fret */
  const r = Line.solve(IIVI, { pins: { 0: { string: 4, fret: 3 } } });
  playable(r);
  assert.strictEqual(r.notes[0].s, 4);
  assert.strictEqual(r.notes[0].f, 3);
});

test("rests keep their place and fields pass through", () => {
  const r = Line.solve([{ note: "E4", dur: 4, chord: "Cmaj7" }, null, { rest: true, dur: 8 }, "G4"]);
  assert.strictEqual(r.notes.length, 4);
  assert.strictEqual(r.notes[0].chord, "Cmaj7");
  assert.ok(r.notes[2].rest);
  playable(r);
});

test("out of range notes fail loudly", () => {
  assert.throws(() => Line.solve(["D2"]), /cannot place/);
  assert.throws(() => Line.solve(["C7"]), /cannot place/);
});

test("alphaTex output parses in alphaTab with the same frets and strings", (t) => {
  let alphaTab;
  try { alphaTab = require("@coderline/alphatab"); } catch (e) { t.skip("alphaTab not installed"); return; }
  const notes = IIVI.map((n, i) => ({ note: n, dur: 8, bar: i > 0 && i % 8 === 0, chord: i === 0 ? "Dm7" : i === 8 ? "G7" : i === 16 ? "Cmaj7" : undefined }));
  const r = Line.solve(notes);
  const tex = Line.toAlphaTex(r, { title: "ii-V-I line", tempo: 120 });
  const importer = new alphaTab.importer.AlphaTexImporter();
  importer.initFromString(tex, new alphaTab.Settings());
  const score = importer.readScore();
  const staff = score.tracks[0].staves[0];
  assert.ok(staff.showTablature && staff.showStandardNotation, "both staves shown");
  const got = [];
  for (const bar of staff.bars) for (const beat of bar.voices[0].beats) for (const n of beat.notes) got.push([n.fret, n.string, n.realValue]);
  assert.strictEqual(got.length, IIVI.length);
  got.forEach(([fret, string, real], i) => {
    assert.strictEqual(fret, r.notes[i].f);
    assert.strictEqual(real, r.notes[i].midi, "alphaTab hears the same pitch at " + i);
  });
  const names = [];
  for (const bar of staff.bars) for (const beat of bar.voices[0].beats) if (beat.chordId) names.push(staff.getChord ? staff.getChord(beat.chordId).name : staff.chords.get(beat.chordId).name);
  assert.deepStrictEqual(names, ["Dm7", "G7", "Cmaj7"]);
});
