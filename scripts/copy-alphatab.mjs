// Copies alphaTab's browser build, its music font and SoundFont into public/alphatab so the site serves them itself.
import { cpSync, mkdirSync } from "node:fs";
const from = "node_modules/@coderline/alphatab/dist/";
const to = "public/alphatab/";
mkdirSync(to + "font", { recursive: true });
mkdirSync(to + "soundfont", { recursive: true });
cpSync(from + "alphaTab.min.js", to + "alphaTab.min.js");
cpSync(from + "font", to + "font", { recursive: true });
cpSync(from + "soundfont/sonivox.sf2", to + "soundfont/sonivox.sf2");
cpSync(from + "soundfont/LICENSE", to + "soundfont/LICENSE");
console.log("alphaTab assets copied");
