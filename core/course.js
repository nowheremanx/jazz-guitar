/* The course outline: sections and lessons in order, with English titles. The website builds its navigation,
   section pages and previous/next links from this; a translation adds its own titles next to "en".
   Sections with no lessons are planned and shown greyed out. Text CC BY 4.0. */
var COURSE = [
  { slug: "basics", en: { title: "Basics", blurb: "Scales, intervals, keys and swing feel, laid out on the fretboard." }, lessons: [] },
  {
    slug: "chords",
    en: { title: "Jazz Chords", blurb: "Seventh chords and the guitar's own ways of voicing them: shells, drop 2 and extensions." },
    lessons: [
      { slug: "seventh-chords", en: { title: "Seventh chords", blurb: "Four chord qualities, built in thirds, and the seven chords of a major key." } },
      { slug: "shell-voicings", en: { title: "Shell voicings", blurb: "Root, third and seventh: three-note shapes that cover most jazz comping." } },
      { slug: "drop-2", en: { title: "Drop 2 voicings", blurb: "Four-note chords that fit under the fingers, in every inversion." } },
      { slug: "extensions", en: { title: "Extensions: 9, 11, 13", blurb: "Colour tones above the seventh, and why guitarists leave out the root." } }
    ]
  },
  { slug: "scales", en: { title: "Jazz Scales", blurb: "Chord-scales, melodic minor, bebop, diminished and whole-tone scales." }, lessons: [] },
  { slug: "improvisation", en: { title: "Improvisation", blurb: "Target notes, enclosures, motifs and phrasing over changes." }, lessons: [] },
  { slug: "comping", en: { title: "Voicings and Comping", blurb: "Rhythm guitar, quartal voicings, chord melody and walking bass lines." }, lessons: [] },
  {
    slug: "progressions",
    en: { title: "Chord Progressions", blurb: "The progressions that jazz standards are built from, each with a band to solo over." },
    lessons: [
      { slug: "ii-v-i", en: { title: "The ii-V-I", blurb: "The progression at the heart of jazz, and the guide tones that make it move." } },
      { slug: "minor-ii-v-i", en: { title: "The minor ii-V-i", blurb: "A half-diminished chord, a dominant with a flat nine, and a minor home." } },
      { slug: "turnarounds", en: { title: "Turnarounds", blurb: "Two bars that lead back to the top: I-vi-ii-V and its secondary dominants." } },
      { slug: "jazz-blues", en: { title: "The jazz blues", blurb: "Twelve bars in F with the changes jazz players add to the blues." } }
    ]
  },
  { slug: "reharmonization", en: { title: "Reharmonization", blurb: "Tritone substitution, passing chords and other ways to recolour a tune." }, lessons: [] },
  { slug: "modern", en: { title: "Modern Jazz", blurb: "Modal jazz, pedal points and playing outside." }, lessons: [] },
  { slug: "styles", en: { title: "Styles", blurb: "Swing, bebop, bossa nova, ballads and funk on the guitar." }, lessons: [] }
];
if (typeof module !== "undefined" && module.exports) module.exports = COURSE;
