/* All exercises by lesson id. */
var parts = [require("./basics.js"), require("./chords.js"), require("./scales.js"), require("./improvisation.js"), require("./comping.js"), require("./progressions.js"), require("./reharmonization.js"),
  require("./modern.js"), require("./styles.js")], all = {}, k;
parts.forEach(function (part) { for (k in part) { if (all[k]) throw new Error("two lessons named " + k); all[k] = part[k]; } });
module.exports = all;
