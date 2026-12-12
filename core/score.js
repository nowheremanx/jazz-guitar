/* Score: turns an exercise (a chord progression with a solo line over it) into alphaTex for alphaTab: the solo on
   standard notation and tab, a comping guitar and a bass under it. The solo is fingered by Line, the comping
   voicings come from Chords (Lo-PDA's chord book) and are picked so the hand moves as little as possible.
   Needs Line and Chords: passed in, or required in Node. MIT License. */
var Score = (function () {
  "use strict";

  var DUR = { 1: 4, 2: 2, 4: 1, 8: 0.5, 16: 0.25 };   /* note value -> beats */

  function libs(L, C) {
    if (L && C) return { Line: L, Chords: C };
    /* eslint-disable-next-line no-undef */
    return { Line: L || (typeof Line !== "undefined" ? Line : require("./line.js")),
             Chords: C || (typeof Chords !== "undefined" ? Chords : require("./chords.js")) };
  }

  function beats(n) {
    var b = DUR[n.dur || 8];
    if (b == null) throw new Error("unknown duration " + n.dur);
    return n.dot ? b * 1.5 : b;
  }

  /* One comping voicing per bar: Viterbi over the family's voicings, no open strings, cost = position moved. */
  function comp(chords, fam, C) {
    var lists = chords.map(function (name) {
      var all = C.jazzVoicings(C.parse(name)).filter(function (v) {
        return (!fam || v.fam === fam) && v.frets.every(function (f) { return f !== 0; });
      });
      if (!all.length) throw new Error("no " + (fam || "jazz") + " voicing for " + name);
      return all;
    });
    var best = lists[0].map(function (v) { return v.pos * 0.05; }), back = [null], k, i, j;
    for (k = 1; k < lists.length; k++) {
      var nb = [], bk = [];
      for (j = 0; j < lists[k].length; j++) {
        var lo = Infinity, arg = 0;
        for (i = 0; i < lists[k - 1].length; i++) {
          var v = best[i] + Math.abs(lists[k - 1][i].pos - lists[k][j].pos);
          if (v < lo) { lo = v; arg = i; }
        }
        nb.push(lo + lists[k][j].pos * 0.05); bk.push(arg);
      }
      best = nb; back.push(bk);
    }
    var end = 0, out = [];
    for (j = 1; j < best.length; j++) if (best[j] < best[end]) end = j;
    for (k = lists.length - 1; k >= 0; k--) { out[k] = lists[k][end]; if (k) end = back[k][end]; }
    return out;
  }

  function chordTex(frets) {
    var parts = [];
    for (var s = 0; s < 6; s++) if (frets[s] >= 0) parts.push(frets[s] + "." + (6 - s));
    return "(" + parts.join(" ") + ")";
  }

  /* Bass: root on beat 1, fifth on beat 3, as low as fits a four-string bass (E1 = 28). */
  var BASS_OPEN = [28, 33, 38, 43];
  function bassNote(pc) {
    var m = 28 + ((pc - 4 + 12) % 12);           /* the lowest pitch class at or above E1 */
    for (var s = 3; s >= 0; s--) { var f = m - BASS_OPEN[s]; if (f >= 0 && f <= 4) return f + "." + (4 - s); }
    return (m - 28) + ".4";
  }

  /* ex: {title, tempo, comp: "shell" | "drop2" | "drop3", bars: [{chord, solo: [{note, dur, dot?}, ...]}]}
     Every bar must hold exactly four beats of solo. Returns {tex, line, voicings}. */
  function build(ex, L, C) {
    var lib = libs(L, C), notes = [], chords = [];
    ex.bars.forEach(function (bar, b) {
      var total = 0;
      bar.solo.forEach(function (n, i) {
        total += beats(n);
        var copy = {}, key;
        for (key in n) copy[key] = n[key];
        if (n.rest) copy.rest = true;
        copy.bar = i === 0 && b > 0;
        if (i === 0) copy.chord = bar.chord;
        notes.push(n.rest ? { rest: true, dur: n.dur, dot: n.dot, bar: copy.bar, chord: copy.chord } : copy);
      });
      if (Math.abs(total - 4) > 1e-9) throw new Error("bar " + (b + 1) + " has " + total + " beats, not 4");
      chords.push(bar.chord);
    });
    var line = lib.Line.solve(notes, ex.line);
    var voicings = comp(chords, ex.comp || "shell", lib.Chords);

    var head = [];
    if (ex.title) head.push("\\title \"" + String(ex.title).replace(/"/g, "'") + "\"");
    head.push("\\tempo " + (ex.tempo || 120));

    var solo = [], beatsOut = [];
    line.notes.forEach(function (n, i) {
      if (n.bar) { solo.push(beatsOut.join(" ")); beatsOut = []; }
      var fx = [];
      if (n.dot) fx.push("d");
      if (n.chord) fx.push("ch \"" + n.chord + "\"");
      /* black keys are spelled as flats (the lessons are in C and flat keys); alphaTab would otherwise pick sharps */
      var acc = !n.rest && [1, 3, 6, 8, 10].indexOf(n.midi % 12) >= 0 ? "{acc b}" : "";
      var b = (n.rest ? "r" : n.f + "." + n.string + acc) + "." + (n.dur || 8) + (fx.length ? " {" + fx.join(" ") + "}" : "");
      beatsOut.push(b);
    });
    solo.push(beatsOut.join(" "));

    var compBars = voicings.map(function (v) { var c = chordTex(v.frets); return c + ".2 " + c + ".2"; });
    var bassBars = chords.map(function (name) {
      var c = lib.Chords.parse(name);
      return bassNote(c.root) + ".2 " + bassNote((c.root + 7) % 12) + ".2";
    });

    var tex = head.join("\n") + "\n.\n" +
      "\\track \"Solo\" { instrument electricguitarjazz }\n\\staff {score tabs}\n" + solo.join(" |\n") + " |\n" +
      "\\track \"Comping\" { instrument electricguitarjazz }\n\\staff {tabs}\n" + compBars.join(" |\n") + " |\n" +
      "\\track \"Bass\" { instrument acousticbass }\n\\tuning (G2 D2 A1 E1)\n\\staff {score}\n" + bassBars.join(" |\n") + " |\n";
    return { tex: tex, line: line, voicings: voicings };
  }

  return { build: build, comp: comp };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Score;
