/* A short way to write a bar of solo: "C4 E4/4 r/2 F#4/4. G3@4".
   note[/duration][.][@string]: duration 1 2 4 8 16 (default 8, an eighth), a dot after it for a dotted note,
   @n pins the note to string n (1 = high E). "r" is a rest. MIT License. */
function seq(text) {
  return String(text).trim().split(/\s+/).map(function (tok) {
    var m = /^([A-Ga-g](?:#|b)?-?\d|r)(?:\/(\d+))?(\.)?(?:@(\d))?$/.exec(tok);
    if (!m) throw new Error("bad token: " + tok);
    var n = m[1] === "r" ? { rest: true } : { note: m[1] };
    n.dur = m[2] ? parseInt(m[2], 10) : 8;
    if (m[3]) n.dot = true;
    if (m[4]) n.str = parseInt(m[4], 10);
    return n;
  });
}
/* A voicing (low E first, x = not played) arpeggiated up and back on its own strings: a b c d c b a/4. */
function arp(frets, names) {
  var OPEN = [40, 45, 50, 55, 59, 64], f = frets.trim().split(/\s+/), notes = [];
  for (var s = 0; s < 6; s++) if (f[s] !== "x") notes.push({ note: OPEN[s] + parseInt(f[s], 10), str: 6 - s });
  if (notes.length !== 4) throw new Error("arp wants four notes: " + frets);
  var a = notes[0], b = notes[1], c = notes[2], d = notes[3];
  return [a, b, c, d, c, b].map(function (n) { return { note: n.note, str: n.str, dur: 8 }; })
    .concat([{ note: a.note, str: a.str, dur: 4 }]);
}
module.exports = { seq: seq, arp: arp };
