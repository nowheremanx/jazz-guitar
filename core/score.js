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

  /* One comping voicing per chord: Viterbi over the voicings, no open strings, cost = position moved. fam is a family
     name or a list of them in order of preference; a chord with no voicing in the first family takes the next one
     (a half-diminished chord has no shell, so it falls back to drop 2). */
  var FALLBACK = ["shell", "drop2", "drop3", "rootless"];
  function comp(chords, fam, C, fixed) {
    var prefs = (Array.isArray(fam) ? fam : [fam || "shell"]).concat(FALLBACK);
    var lists = chords.map(function (name, idx) {
      if (fixed && fixed[idx]) return [{ frets: fixed[idx], pos: C.position(fixed[idx]), fam: "fixed" }];
      var c = C.parse(name);
      if (!c) throw new Error("not a chord: " + name);
      var usable = C.jazzVoicings(c).filter(function (v) { return v.frets.every(function (f) { return f !== 0; }); });
      for (var p = 0; p < prefs.length; p++) {
        var some = usable.filter(function (v) { return v.fam === prefs[p]; });
        if (some.length) return some;
      }
      throw new Error("no jazz voicing for " + name);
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

  /* "x 3 x 4 5 x" or "x3x45x" (low E first) -> [-1, 3, -1, 4, 5, -1] */
  function frets(text) {
    if (Array.isArray(text)) return text;
    var parts = /\s/.test(text.trim()) ? text.trim().split(/\s+/) : text.trim().split("");
    if (parts.length !== 6) throw new Error("six strings expected: " + text);
    return parts.map(function (p) { return p === "x" || p === "X" ? -1 : parseInt(p, 10); });
  }

  /* A note added above a line note (a double stop or an octave): on the string given, or on the nearest higher string
     where it lies within the hand, frets n.f - 2 .. n.f + 3 and never open. Returns {midi, s, f, string}. */
  function added(n, w, L, i) {
    var m = L.midi(w.note), s, f;
    if (m <= n.midi) throw new Error("note " + (i + 1) + ": an added note must be above " + n.note);
    if (w.str) {
      s = 6 - w.str; f = m - L.OPEN[s];
      if (s <= n.s || f < 0 || f > 15) throw new Error("note " + (i + 1) + ": " + w.note + " is not on string " + w.str + " above the line");
    } else {
      for (s = n.s + 1; s < 6; s++) { f = m - L.OPEN[s]; if (f >= 1 && f >= n.f - 2 && f <= n.f + 3) break; }
      if (s > 5) throw new Error("note " + (i + 1) + ": no string near fret " + n.f + " for " + w.note);
    }
    return { note: w.note, midi: m, s: s, f: f, string: 6 - s };
  }
  function accOf(a) {
    if ([1, 3, 6, 8, 10].indexOf(a.midi % 12) < 0) return "";
    return String(a.note).indexOf("#") > 0 ? "{acc #}" : "{acc b}";
  }

  /* the bass's second note: the chord's own fifth (a b5 on a half-diminished or diminished chord) */
  function fifth(C, name) {
    var iv = C.qual(C.parse(name).q).iv;
    return iv.indexOf(7) >= 0 ? 7 : iv.indexOf(6) >= 0 ? 6 : iv.indexOf(8) >= 0 ? 8 : 7;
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

  /* The comping guitar's rhythm in one bar: "two" (the default) strikes each chord on beats 1 and 3; "four" strikes
     it on every beat, the rhythm guitarist's four to the bar. A two-chord bar splits the strokes between its chords. */
  var STROKES = { two: 2, four: 4 };   /* strokes per bar */
  function compBar(cs, rhythm) {
    var n = STROKES[rhythm || "two"], out = [];
    if (!n) throw new Error("unknown comp rhythm " + rhythm);
    for (var k = 0; k < n; k++) out.push(cs[Math.floor(k * cs.length / n)] + "." + n);
    return out.join(" ");
  }

  /* ex: {title, tempo, comp: family or [families], compRhythm?: "two" | "four", swing?: true, line?: solver options,
          bars: [{chord, solo: [{note, dur, dot?}, ...], swing?: true | false}]}
     swing plays the eighths long-short (alphaTab's triplet feel); a bar's own swing overrides the exercise's.
     A bar's chord is one name, or two separated by a space for two beats each ("Em7 A7"). Every bar must hold
     exactly four beats of solo, and a two-chord bar must have a note or rest starting on beat 3.
     Returns {tex, line, voicings}. */
  function build(ex, L, C) {
    var lib = libs(L, C), notes = [], slots = [];
    ex.bars.forEach(function (bar, b) {
      var names = String(bar.chord).trim().split(/\s+/);
      if (names.length > 2) throw new Error("bar " + (b + 1) + ": at most two chords");
      var total = 0, labelled = 1;
      bar.solo.forEach(function (n, i) {
        var copy = {}, key;
        for (key in n) copy[key] = n[key];
        copy.bar = i === 0 && b > 0;
        if (i === 0) copy.chord = names[0];
        if (names.length === 2 && Math.abs(total - 2) < 1e-9) { copy.chord = names[1]; labelled = 2; }
        total += beats(n);
        notes.push(copy);
      });
      if (Math.abs(total - 4) > 1e-9) throw new Error("bar " + (b + 1) + " has " + total + " beats, not 4");
      if (labelled !== names.length) throw new Error("bar " + (b + 1) + ": nothing starts on beat 3 for " + names[1]);
      slots.push(names);
    });
    var flat = [], fixed = [];
    slots.forEach(function (names, b) {
      var v = ex.bars[b].voicing;
      var given = v == null ? [] : Array.isArray(v) ? v : [v];
      names.forEach(function (n, j) { flat.push(n); fixed.push(given[j] ? frets(given[j]) : null); });
    });
    /* a note may name its string (str: 1 = high E ... 6 = low E); it becomes a pin for the solver */
    var lineOpts = {}, key2;
    if (ex.line) for (key2 in ex.line) lineOpts[key2] = ex.line[key2];
    notes.forEach(function (n, i) {
      if (n.rest || !n.str) return;
      var s = 6 - n.str, m = lib.Line.midi(n.note);
      lineOpts.pins = lineOpts.pins || {};
      lineOpts.pins[i] = { string: s, fret: m - lib.Line.OPEN[s] };
    });
    /* a note with added notes may only sit on a string that leaves room for them above it */
    notes.forEach(function (n, i) {
      if (n.rest || n.str || !n.with) return;
      var m = lib.Line.midi(n.note), ok = [];
      for (var s = 0; s < 6; s++) {
        var f = m - lib.Line.OPEN[s];
        if (f < 1 || f > 15) continue;
        try { n.with.forEach(function (w) { added({ note: n.note, midi: m, s: s, f: f }, w, lib.Line, i); }); ok.push(s); } catch (e) { }
      }
      if (!ok.length) throw new Error("note " + (i + 1) + ": no place for " + n.note + " with its added notes");
      lineOpts.pins = lineOpts.pins || {};
      lineOpts.pins[i] = { strings: ok };
    });
    var line = lib.Line.solve(notes, lineOpts);
    line.notes.forEach(function (n, i) { if (n.with) n.added = n.with.map(function (w) { return added(n, w, lib.Line, i); }); });
    var voicings = comp(flat, ex.comp || "shell", lib.Chords, fixed);

    var head = [];
    if (ex.title) head.push("\\title \"" + String(ex.title).replace(/"/g, "'") + "\"");
    head.push("\\tempo " + (ex.tempo || 120));

    /* swing is a property of the bar for every track (alphaTab's master bar): written once, where it changes */
    var feel = ex.bars.map(function (bar) { return (bar.swing != null ? bar.swing : ex.swing) ? "triplet-8th" : "none"; });
    function feelTex(b) { return (b === 0 ? feel[0] !== "none" : feel[b] !== feel[b - 1]) ? "\\tf " + feel[b] + " " : ""; }

    var solo = [], beatsOut = [], barNo = 0;
    line.notes.forEach(function (n, i) {
      if (n.bar) { solo.push(beatsOut.join(" ")); beatsOut = []; barNo++; }
      var fx = [];
      if (n.dot) fx.push("d");
      if (n.chord) fx.push("ch \"" + n.chord + "\"");
      /* a black key is spelled as written in the exercise (F#4, Bb3); a bare number defaults to a flat */
      var acc = "";
      if (!n.rest && [1, 3, 6, 8, 10].indexOf(n.midi % 12) >= 0)
        acc = typeof n.note === "string" && n.note.indexOf("#") > 0 ? "{acc #}" : "{acc b}";
      var cell = n.rest ? "r" : n.f + "." + n.string + acc;
      if (n.added) cell = "(" + [cell].concat(n.added.map(function (a) { return a.f + "." + a.string + accOf(a); })).join(" ") + ")";
      var b = cell + "." + (n.dur || 8) + (fx.length ? " {" + fx.join(" ") + "}" : "");
      beatsOut.push((beatsOut.length ? "" : feelTex(barNo)) + b);
    });
    solo.push(beatsOut.join(" "));

    var compBars = [], bassBars = [], at = 0;
    slots.forEach(function (names) {
      var cs = names.map(function (n) { return chordTex(voicings[at++].frets); });
      var roots = names.map(function (n) { return lib.Chords.parse(n).root; });
      compBars.push(compBar(cs, ex.compRhythm));
      if (names.length === 1) {
        bassBars.push(bassNote(roots[0]) + ".2 " + bassNote((roots[0] + fifth(lib.Chords, names[0])) % 12) + ".2");
      } else {
        bassBars.push(bassNote(roots[0]) + ".2 " + bassNote(roots[1]) + ".2");
      }
    });

    var tex = head.join("\n") + "\n.\n" +
      "\\track \"Solo\" { instrument electricguitarjazz }\n\\staff {score tabs}\n" + solo.join(" |\n") + " |\n" +
      "\\track \"Comping\" { instrument electricguitarjazz }\n\\staff {tabs}\n" + compBars.join(" |\n") + " |\n" +
      "\\track \"Bass\" { instrument acousticbass }\n\\tuning (G2 D2 A1 E1)\n\\staff {score}\n" + bassBars.join(" |\n") + " |\n";
    return { tex: tex, line: line, voicings: voicings };
  }

  return { build: build, comp: comp, frets: frets };
})();

if (typeof module !== "undefined" && module.exports) module.exports = Score;
