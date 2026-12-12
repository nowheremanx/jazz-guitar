/* All exercises by lesson id. */
var chords = require("./chords.js"), progressions = require("./progressions.js"), all = {}, k;
for (k in chords) all[k] = chords[k];
for (k in progressions) all[k] = progressions[k];
module.exports = all;
