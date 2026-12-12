/* A short way to write a bar of solo: "C4 E4/4 r/2 F#4/4. G3@4 C4/4+C5 x-3-2-4-3-x/4 D4/8t E4/8t F4/8t".
   A note's name may carry a sharp (#), a flat (b), a double sharp (x or ##) or a double flat (bb): Cb4, Dbb4 and Fx4
   are written as named, not as the B, C and G they sound as.
   note[/duration[t]][.][>][@string]: duration 1 2 4 8 16 (default 8, an eighth), t after it for a triplet (three in
   the time of two: 8t is a third of a beat, 4t two thirds), a dot after it for a dotted note, > for an accent,
   @n pins the note to string n (1 = high E). "r" is a rest. "+note[@string]" adds a higher note sounding with it, for
   a double stop or an octave: the first note is the one the fingering follows, the added note goes on a higher string
   near it (or on the string given). A chord shape, six frets low E first joined by "-" with x for a string not played,
   strikes those strings together; it takes a duration, a triplet mark, a dot and an accent like a note. MIT License. */
/* a double sharp may be written x or ## (Fx4, F##4); it is kept as ## */
function dbl(name) { return name.replace(/^([A-Ga-g])x/, "$1##"); }
function seq(text) {
  var OPEN = [40, 45, 50, 55, 59, 64];
  return String(text).trim().split(/\s+/).map(function (tok) {
    var c = /^((?:x|\d{1,2})(?:-(?:x|\d{1,2})){5})(?:\/(\d+)(t)?)?(\.)?(>)?$/.exec(tok);
    if (c) {
      var played = [];
      c[1].split("-").forEach(function (f, s) { if (f !== "x") played.push({ note: OPEN[s] + parseInt(f, 10), str: 6 - s }); });
      if (played.length < 2) throw new Error("a chord shape wants two strings or more: " + tok);
      var ch = { note: played[0].note, str: played[0].str, with: played.slice(1), shape: true };
      ch.dur = c[2] ? parseInt(c[2], 10) : 8;
      if (c[3]) ch.trip = true;
      if (c[4]) ch.dot = true;
      if (c[5]) ch.accent = true;
      return ch;
    }
    var parts = tok.split("+");
    var m = /^([A-Ga-g](?:##|#|x|bb|b)?-?\d|r)(?:\/(\d+)(t)?)?(\.)?(>)?(?:@(\d))?$/.exec(parts[0]);
    if (!m) throw new Error("bad token: " + tok);
    var n = m[1] === "r" ? { rest: true } : { note: dbl(m[1]) };
    n.dur = m[2] ? parseInt(m[2], 10) : 8;
    if (m[3]) n.trip = true;
    if (m[4]) n.dot = true;
    if (m[5]) { if (n.rest) throw new Error("a rest takes no accent: " + tok); n.accent = true; }
    if (m[6]) n.str = parseInt(m[6], 10);
    if (parts.length > 1) {
      if (n.rest) throw new Error("a rest takes no added note: " + tok);
      n.with = parts.slice(1).map(function (p) {
        var x = /^([A-Ga-g](?:##|#|x|bb|b)?-?\d)(?:@(\d))?$/.exec(p);
        if (!x) throw new Error("bad added note: " + tok);
        return x[2] ? { note: dbl(x[1]), str: parseInt(x[2], 10) } : { note: dbl(x[1]) };
      });
    }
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
