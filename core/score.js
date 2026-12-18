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
    if (n.trip) b = b * 2 / 3;                       /* three in the time of two */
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
  /* A note's accidental. A note written as a name keeps its own, double sharps and flats included (F#4, Bb3, Cb4,
     Dbb4, F##4); a note given as a number (a chord shape, arp()) is spelled from the chord it sounds over: its degree
     picks the letter, so F# in D7, Bb in C7, E# in C#7 and Dbb (the bb7) in Ebdim7 come out right. A degree the chord
     does not hold is read as the usual tension (b9, #9 over a major third, #11 beside a perfect fifth, b13). */
  var LETTERS = "CDEFGAB", NATURAL = [0, 2, 4, 5, 7, 9, 11];
  var ACC = { "#": "{acc #}", "##": "{acc x}", "b": "{acc b}", "bb": "{acc bb}" };
  var BY_DIFF = { 1: "{acc #}", 2: "{acc x}", 11: "{acc b}", 10: "{acc bb}" };
  function spell(note, midi, chord, C) {
    var pc = midi % 12, black = [1, 3, 6, 8, 10].indexOf(pc) >= 0;
    if (typeof note === "string") return ACC[/^[A-Ga-g](##|#|bb|b)?/.exec(note)[1] || ""] || "";
    var c = chord && C.parse(chord), m = chord && /^([A-G])/.exec(chord);
    if (!c || !m) return black ? "{acc b}" : "";
    var Q = C.qual(c.q), i = (pc - c.root + 12) % 12, k = Q.iv.indexOf(i), deg;
    /* a #9 is written as the minor third (Eb on C7), as jazz charts do; a raised ninth only when it is a passing note on a major-type chord */
    var dom = Q.iv.indexOf(4) >= 0 && Q.iv.indexOf(10) >= 0;
    if (k >= 0) deg = Q.lab[k] === "R" ? 1 : Q.lab[k] === "#9" ? 3 : parseInt(Q.lab[k].replace(/[#b]/g, ""), 10);
    else deg = { 0: 1, 1: 9, 2: 9, 3: Q.iv.indexOf(4) >= 0 && !dom ? 9 : 3, 4: 3, 5: 11, 6: Q.iv.indexOf(7) >= 0 ? 11 : 5,
                 7: 5, 8: Q.iv.indexOf(7) >= 0 ? 13 : 5, 9: 13, 10: 7, 11: 7 }[i];
    var letter = (LETTERS.indexOf(m[1]) + (deg - 1)) % 7, diff = (pc - NATURAL[letter] + 12) % 12;
    if (BY_DIFF[diff]) return BY_DIFF[diff];
    return diff === 0 ? "" : black ? "{acc b}" : "";
  }

  /* the bass's second note: the chord's own fifth (a b5 on a half-diminished or diminished chord) */
  function fifth(C, name) {
    var iv = C.qual(C.parse(name).q).iv;
    return iv.indexOf(7) >= 0 ? 7 : iv.indexOf(6) >= 0 ? 6 : iv.indexOf(8) >= 0 ? 8 : 7;
  }

  function chordTex(frets, accent) {
    var parts = [];
    for (var s = 0; s < 6; s++) if (frets[s] >= 0) parts.push(frets[s] + "." + (6 - s) + (accent ? " {ac}" : ""));
    return "(" + parts.join(" ") + ")";
  }

  /* a note's own effects in alphaTex: its accidental ("{acc #}") and an accent */
  function noteFx(acc, accent) {
    if (!accent) return acc;
    return acc ? acc.replace("}", " ac}") : " {ac}";
  }

  /* Bass: root on beat 1, fifth on beat 3 (a slash chord: its bass on both), as low as fits a four-string bass (E1 = 28).
     In 3/4 the root takes beats 1 and 2 and the fifth beat 3. */
  var BASS_OPEN = [28, 33, 38, 43];
  function bassNote(pc) {
    var m = 28 + ((pc - 4 + 12) % 12);           /* the lowest pitch class at or above E1 */
    for (var s = 3; s >= 0; s--) { var f = m - BASS_OPEN[s]; if (f >= 0 && f <= 4) return f + "." + (4 - s); }
    return (m - 28) + ".4";
  }

  /* The comping guitar's rhythm in one bar, as strokes [beat it starts on (0 = beat 1), length in beats, accent?]
     and rests [beat, length, "r"]. In a two-chord bar a stroke before beat 3 plays the first chord, the rest the second.
     "two" (the default in 4/4): beats 1 and 3.
     "four": every beat, the rhythm guitarist's four to the bar.
     "charleston": beat 1 and the and of 2, then quiet; a two-chord bar plays it twice, on 1, 2&, 3 and 4&.
     "bossa": a two-bar pattern, 1, 2& and 4 in the first bar and 2 and 3& in the second (the bossa nova clave).
     "pompe": la pompe of gypsy jazz, a stroke on every beat, 2 and 4 short and accented.
     "waltz" (the default in 3/4): beat 1 and the and of 2. */
  var RHYTHMS = {
    two: { time: 4, one: [[0, 2], [2, 2]] },
    four: { time: 4, one: [[0, 1], [1, 1], [2, 1], [3, 1]] },
    charleston: { time: 4, one: [[0, 1.5], [1.5, 0.5], [2, 2, "r"]], two: [[0, 1.5], [1.5, 0.5], [2, 1.5], [3.5, 0.5]] },
    bossa: { time: 4, bars: [[[0, 1.5], [1.5, 1.5], [3, 1]], [[0, 1, "r"], [1, 1.5], [2.5, 1.5]]] },
    pompe: { time: 4, one: [[0, 1], [1, 0.5, true], [1.5, 0.5, "r"], [2, 1], [3, 0.5, true], [3.5, 0.5, "r"]] },
    waltz: { time: 3, one: [[0, 1.5], [1.5, 1.5]] }
  };
  var LEN = { 4: "1", 3: "2.d", 2: "2", 1.5: "4.d", 1: "4", 0.5: "8" };   /* beats -> alphaTex duration (and dot) */
  function compBar(frs, rhythm, b) {
    var R = RHYTHMS[rhythm];
    var pat = R.bars ? R.bars[b % R.bars.length] : frs.length === 2 && R.two ? R.two : R.one;
    return pat.map(function (p) {
      var d = LEN[p[1]].split(".");
      var head = p[2] === "r" ? "r" : chordTex(frs[p[0] < 2 || frs.length === 1 ? 0 : 1], p[2] === true);
      return head + "." + d[0] + (d[1] ? " {d}" : "");
    }).join(" ");
  }

  /* ex: {title, tempo, time?: 4 | 3, comp: family or [families] or "none", compRhythm?: a name in RHYTHMS,
          bass?: "none" | "pedal", swing?: true,
          line?: solver options,
          bars: [{chord, solo: [{note, dur, dot?}, ...], swing?: true | false, bass?: "none"}]}
     swing plays the eighths long-short (alphaTab's triplet feel); a bar's own swing overrides the exercise's.
     comp "none" leaves the comping guitar silent (the solo is the comping), bass "none" the bass (the solo walks),
     bass "pedal" has it repeat each bar's bass note on beat 3 instead of moving to the fifth.
     A bar's own bass "none" rests the bass for that bar alone, for a bar where the solo plays its own bass line.
     time is the beats in a bar, 4 (the default) or 3 for 3/4. A bar's chord is one name, or in 4/4 two separated by a
     space for two beats each ("Em7 A7"). Every bar must hold exactly that many beats of solo, and a two-chord bar must
     have a note or rest starting on beat 3.
     Returns {tex, line, voicings}. */
  function build(ex, L, C) {
    var lib = libs(L, C), notes = [], slots = [], time = ex.time || 4;
    if (time !== 4 && time !== 3) throw new Error("time is 4 or 3, not " + time);
    var rhythm = ex.compRhythm || (time === 3 ? "waltz" : "two");
    if (!RHYTHMS[rhythm]) throw new Error("unknown comp rhythm " + rhythm);
    if (RHYTHMS[rhythm].time !== time) throw new Error("comp rhythm " + rhythm + " is for " + RHYTHMS[rhythm].time + " beats in a bar");
    ex.bars.forEach(function (bar, b) {
      var names = String(bar.chord).trim().split(/\s+/);
      if (names.length > 2) throw new Error("bar " + (b + 1) + ": at most two chords");
      if (names.length > 1 && time === 3) throw new Error("bar " + (b + 1) + ": one chord a bar in 3/4");
      var total = 0, labelled = 1;
      bar.solo.forEach(function (n, i) {
        var copy = {}, key;
        for (key in n) copy[key] = n[key];
        copy.bar = i === 0 && b > 0;
        if (i === 0) copy.chord = names[0];
        if (names.length === 2 && Math.abs(total - 2) < 1e-9) { copy.chord = names[1]; labelled = 2; }
        copy.over = names[total < 2 - 1e-9 ? 0 : names.length - 1];
        total += beats(n);
        notes.push(copy);
      });
      if (Math.abs(total - time) > 1e-9) throw new Error("bar " + (b + 1) + " has " + +total.toFixed(3) + " beats, not " + time);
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
    var voicings = ex.comp === "none" ? [] : comp(flat, ex.comp || "shell", lib.Chords, fixed);

    var head = [];
    if (ex.title) head.push("\\title \"" + String(ex.title).replace(/"/g, "'") + "\"");
    head.push("\\tempo " + (ex.tempo || 120));

    /* swing is a property of the bar for every track (alphaTab's master bar): written once, where it changes */
    var feel = ex.bars.map(function (bar) { return (bar.swing != null ? bar.swing : ex.swing) ? "triplet-8th" : "none"; });
    function feelTex(b) {
      return (b === 0 && time !== 4 ? "\\ts (" + time + " 4) " : "") +
        ((b === 0 ? feel[0] !== "none" : feel[b] !== feel[b - 1]) ? "\\tf " + feel[b] + " " : "");
    }

    var solo = [], beatsOut = [], barNo = 0;
    line.notes.forEach(function (n, i) {
      if (n.bar) { solo.push(beatsOut.join(" ")); beatsOut = []; barNo++; }
      var fx = [];
      if (n.dot) fx.push("d");
      if (n.trip) fx.push("tu 3");
      if (n.chord) fx.push("ch \"" + n.chord + "\"");
      var acc = n.rest ? "" : spell(n.note, n.midi, n.over, lib.Chords);
      var cell = n.rest ? "r" : n.f + "." + n.string + noteFx(acc, n.accent);
      if (n.added) cell = "(" + [cell].concat(n.added.map(function (a) { return a.f + "." + a.string + noteFx(spell(a.note, a.midi, n.over, lib.Chords), n.accent); })).join(" ") + ")";
      var b = cell + "." + (n.dur || 8) + (fx.length ? " {" + fx.join(" ") + "}" : "");
      beatsOut.push((beatsOut.length ? "" : feelTex(barNo)) + b);
    });
    solo.push(beatsOut.join(" "));

    var compBars = [], bassBars = [], at = 0;
    slots.forEach(function (names, b) {
      var frs = ex.comp === "none" ? [] : names.map(function () { return voicings[at++].frets; });
      /* a slash chord's bass is its written bass note, and it stays there for the bar: a pedal (D/C plays C, C) */
      var parsed = names.map(function (n) { return lib.Chords.parse(n); });
      var roots = parsed.map(function (c) { return c.bass != null ? c.bass : c.root; });
      var whole = time === 3 ? "r.2 {d}" : "r.1";
      compBars.push(ex.comp === "none" ? whole : compBar(frs, rhythm, b));
      if (ex.bass === "none" || ex.bars[b].bass === "none") {
        bassBars.push(whole);
      } else if (names.length === 1) {
        var second = parsed[0].bass != null || ex.bass === "pedal" ? roots[0] : (roots[0] + fifth(lib.Chords, names[0])) % 12;
        bassBars.push(bassNote(roots[0]) + ".2 " + bassNote(second) + (time === 3 ? ".4" : ".2"));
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
