/* The course outline: sections and lessons in order, with English titles. The website builds its navigation,
   section pages and previous/next links from this; a translation adds its own titles next to "en".
   Sections with no lessons are planned and shown greyed out. Text CC BY 4.0. */
var COURSE = [
  {
    slug: "basics",
    en: { title: "Basics", blurb: "Scales, intervals, keys and swing feel, laid out on the fretboard." },
    lessons: [
      { slug: "fretboard", en: { title: "The fretboard and positions", blurb: "Where the notes are, how octaves repeat, and what it means to play in a position." } },
      { slug: "intervals", en: { title: "Intervals on the neck", blurb: "Every interval is a shape under the fingers, with one twist between the G and B strings." } },
      { slug: "major-scale", en: { title: "The major scale in positions", blurb: "Two positions of C major, each played without moving the hand." } },
      { slug: "keys", en: { title: "Keys and the cycle of fifths", blurb: "Why keys gain one sharp or flat at a time, and the cycle that orders jazz harmony." } },
      { slug: "triads", en: { title: "Triads and inversions", blurb: "Three-note chords on three adjacent strings, in every inversion, up the neck." } },
      { slug: "swing", en: { title: "Swing feel", blurb: "Long and short eighths, the beat on two and four, and notes that land off the beat." } },
      { slug: "position-seven", en: { title: "Section tune: Position Seven", blurb: "A sixteen-bar tune that puts the whole section together: a swung melody, triads and octaves." } }
    ],
    capstone: { lesson: "position-seven", id: "tune", en: { title: "Position Seven", blurb: "An original sixteen-bar tune in C: a swung melody in seventh position, four bars of triads on the top strings, and the melody again in octaves." } }
  },
  {
    slug: "chords",
    en: { title: "Jazz Chords", blurb: "Seventh chords and the guitar's own ways of voicing them: shells, drop 2, sixths, extensions and altered dominants." },
    lessons: [
      { slug: "seventh-chords", en: { title: "Seventh chords", blurb: "Four chord qualities, built in thirds, and the seven chords of a major key." } },
      { slug: "shell-voicings", en: { title: "Shell voicings", blurb: "Root, third and seventh: three-note shapes that cover most jazz comping." } },
      { slug: "drop-2", en: { title: "Drop 2 voicings", blurb: "Four-note chords that fit under the fingers, in every inversion." } },
      { slug: "sixth-chords", en: { title: "Sixth chords and m(maj7)", blurb: "C6 and Cm6 as home chords, and the minor major seventh in the line cliché." } },
      { slug: "extensions", en: { title: "Extensions: 9, 11, 13", blurb: "Colour tones above the seventh, and why guitarists leave out the root." } },
      { slug: "altered-dominants", en: { title: "Altered dominants", blurb: "The b9, #9 and #5 on a dominant chord: the shapes, and where each altered note goes." } },
      { slug: "shades-of-seven", en: { title: "Section tune: Shades of Seven", blurb: "A sixteen-bar tune that puts the section together: sixth chords, extensions, flat nines, a line cliché and drop 2." } }
    ],
    capstone: { lesson: "shades-of-seven", id: "tune", en: { title: "Shades of Seven", blurb: "An original sixteen-bar tune in C: a melody that rests on sixths, ninths and thirteenths and resolves its flat nines, a minor line cliché, and an ending in drop 2 chords." } }
  },
  {
    slug: "scales",
    en: { title: "Jazz Scales", blurb: "Chord-scales, melodic minor, bebop, diminished and whole-tone scales." },
    lessons: [
      { slug: "chord-scales", en: { title: "Chord-scales", blurb: "Which scale goes with which chord, and why one note of it wants to stay off the beat." } },
      { slug: "modes", en: { title: "The modes of major", blurb: "Seven scales from one set of notes, and the one note that gives each mode its colour." } },
      { slug: "melodic-minor", en: { title: "Melodic minor and its modes", blurb: "A minor scale with a major top half, and the lydian dominant and altered scales inside it." } },
      { slug: "harmonic-minor", en: { title: "Harmonic minor and phrygian dominant", blurb: "The raised seventh that gives minor keys their dominant, and the scale it makes on V." } },
      { slug: "bebop", en: { title: "Bebop scales", blurb: "One extra chromatic note that keeps the chord tones on the beat." } },
      { slug: "symmetric", en: { title: "Diminished and whole-tone scales", blurb: "Two scales that repeat themselves, for dominant chords with a flat nine or a sharp five." } },
      { slug: "pentatonics", en: { title: "Pentatonics over jazz chords", blurb: "Five-note scales that land on a chord's upper notes, and one that spells the altered tensions." } },
      { slug: "colour-wheel", en: { title: "Section tune: Colour Wheel", blurb: "A sixteen-bar tune that puts the section together: one scale colour in almost every bar, from lydian to the altered pentatonic." } }
    ],
    capstone: { lesson: "colour-wheel", id: "tune", en: { title: "Colour Wheel", blurb: "An original sixteen-bar tune in C: each bar leans on the one note that gives its scale away, the #11 of lydian, the 13 of dorian, a bebop passing note, the augmented second of harmonic minor, and ends on two pentatonics." } }
  },
  {
    slug: "improvisation",
    en: { title: "Improvisation", blurb: "Target notes, enclosures, motifs and phrasing over changes." },
    lessons: [
      { slug: "targets", en: { title: "Target notes and approach notes", blurb: "Pick the note you want on the downbeat, then arrive at it from a step away." } },
      { slug: "enclosures", en: { title: "Enclosures", blurb: "Surround the target from above and below before you land on it." } },
      { slug: "chromatic", en: { title: "Chromatic passing tones", blurb: "Notes from outside the key that keep the chord tones on the beat." } },
      { slug: "superimposition", en: { title: "Arpeggio superimposition", blurb: "Arpeggios built on the third or the fifth that reach the chord's ninth." } },
      { slug: "motifs", en: { title: "Motifs and development", blurb: "A short idea, repeated, moved, extended and shifted, instead of a stream of notes." } },
      { slug: "phrasing", en: { title: "Rhythm and phrasing", blurb: "Anticipations, displacement and rests: where the notes fall matters as much as which notes." } },
      { slug: "triad-pairs", en: { title: "Triad pairs", blurb: "Two triads a step apart, with no notes in common, for an open, modern sound." } },
      { slug: "octaves", en: { title: "Octaves and double stops", blurb: "Melodies in octaves, and lines in thirds and sixths." } },
      { slug: "say-it-again", en: { title: "Section tune: Say It Again", blurb: "A sixteen-bar tune that puts the section together: one motif, developed with targets, enclosures, superimposed arpeggios, anticipations, a triad pair and octaves." } }
    ],
    capstone: { lesson: "say-it-again", id: "tune", en: { title: "Say It Again", blurb: "An original sixteen-bar tune in F, written the way a solo is built: a four-note motif that comes back, lands on target notes, borrows the section's devices one by one, and ends in octaves and sixths." } }
  },
  {
    slug: "comping",
    en: { title: "Voicings and Comping", blurb: "Rhythm guitar, quartal voicings, chord melody and walking bass lines." },
    lessons: [
      { slug: "rhythms", en: { title: "Comping rhythms", blurb: "The Charleston, four to the bar, and chords that arrive early." } },
      { slug: "drop-3", en: { title: "Drop 3 and drop 2 and 4", blurb: "Wider four-note chords with a string skipped, and how they move." } },
      { slug: "quartal", en: { title: "Quartal voicings", blurb: "Chords stacked in fourths: open, modern and easy to move." } },
      { slug: "upper-structures", en: { title: "Triads over a bass", blurb: "Three-note triads on the top strings that sound like richer chords." } },
      { slug: "walking-bass", en: { title: "Walking bass lines", blurb: "A note on every beat: roots, chord tones and approach notes." } },
      { slug: "bass-and-chords", en: { title: "Bass and chords together", blurb: "Play the bass line and the comping at once, as a duo guitarist does." } },
      { slug: "chord-melody", en: { title: "Chord melody basics", blurb: "A melody on top, a chord under its main notes." } },
      { slug: "whole-band", en: { title: "Section tune: The Whole Band", blurb: "A sixteen-bar tune that puts the section together: Charleston comping in drop 3, quartal chords that arrive early, triads with a melody, and a walking bass under shells." } }
    ],
    capstone: { lesson: "whole-band", id: "tune", en: { title: "The Whole Band", blurb: "An original sixteen-bar tune in C that you play as the rhythm section: comping in drop 3 and in fourths with the top notes as a melody, triads that turn into chord melody, and four bars where you walk the bass yourself." } }
  },
  {
    slug: "progressions",
    en: { title: "Chord Progressions", blurb: "The progressions that jazz standards are built from, each with a band to solo over." },
    lessons: [
      { slug: "ii-v-i", en: { title: "The ii-V-I", blurb: "The progression at the heart of jazz, and the guide tones that make it move." } },
      { slug: "minor-ii-v-i", en: { title: "The minor ii-V-i", blurb: "A half-diminished chord, a dominant with a flat nine, and a minor home." } },
      { slug: "turnarounds", en: { title: "Turnarounds", blurb: "Two bars that lead back to the top: I-vi-ii-V and its secondary dominants." } },
      { slug: "backdoor", en: { title: "The backdoor ii-V", blurb: "Fm7 Bb7 to Cmaj7: a ii-V borrowed from the minor key that comes home from the other side." } },
      { slug: "jazz-blues", en: { title: "The jazz blues", blurb: "Twelve bars in F with the changes jazz players add to the blues." } },
      { slug: "rhythm-changes", en: { title: "Rhythm changes", blurb: "A fast I-VI-ii-V in Bb, and a bridge of dominants a fourth apart." } },
      { slug: "minor-blues", en: { title: "The minor blues", blurb: "Twelve bars in C minor, with a flat-six dominant before the turnaround." } },
      { slug: "bebop-blues", en: { title: "The bebop blues", blurb: "The jazz blues with a ii-V in every bar, falling a step at a time." } },
      { slug: "coltrane-cycles", en: { title: "Major-third cycles", blurb: "Three keys a major third apart, and how they stand in for a ii-V-I." } },
      { slug: "long-way-home", en: { title: "Section tune: Long Way Home", blurb: "A sixteen-bar tune that puts the section together: a ii-V-I and a turnaround, a minor ii-V, the backdoor, and a major-third cycle." } }
    ],
    capstone: { lesson: "long-way-home", id: "tune", en: { title: "Long Way Home", blurb: "An original sixteen-bar tune in C that comes home to C four times, by a different road each time: a ii-V-I, the backdoor ii-V, a major-third cycle and a turnaround, with a minor ii-V on the way. The melody follows the guide tones." } }
  },
  {
    slug: "reharmonization", en: { title: "Reharmonization", blurb: "Tritone substitution, passing chords and other ways to recolour a tune." },
    lessons: [
      { slug: "tritone-sub", en: { title: "Tritone substitution", blurb: "Swap a dominant for the one a tritone away, which shares its 3 and b7." } },
      { slug: "related-ii", en: { title: "Adding related ii chords", blurb: "Put the ii in front of any dominant, so each V becomes a ii-V." } },
      { slug: "diminished-passing", en: { title: "Diminished passing chords", blurb: "A diminished seventh between two chords a whole step apart." } },
      { slug: "approach-chords", en: { title: "Chromatic approach chords", blurb: "Reach any chord from the same chord a half step above or below." } },
      { slug: "modal-interchange", en: { title: "Modal interchange", blurb: "Borrow the minor iv and other chords from the parallel minor key." } },
      { slug: "step-by-step", en: { title: "Reharmonizing a melody", blurb: "One short tune, three sets of chords, the melody unchanged." } }
    ],
    capstone: { lesson: "step-by-step", id: "colours", en: { title: "one melody with new chords", blurb: "The eight-bar tune from the last lesson in its third version: a diminished passing chord, a tritone substitute and the minor iv under a melody that does not change." } }
  },
  {
    slug: "modern", en: { title: "Modern Jazz", blurb: "Modal jazz, pedal points and playing outside." },
    lessons: [
      { slug: "dorian-vamp", en: { title: "Modal playing on a dorian vamp", blurb: "One minor chord for many bars, and the dorian mode as the whole palette." } },
      { slug: "pedal-points", en: { title: "Pedal points", blurb: "One bass note held while the chords above it change." } },
      { slug: "sus-chords", en: { title: "Sus chords", blurb: "The 4 in place of the 3: a dominant that resolves later, or never." } },
      { slug: "quartal-lines", en: { title: "Quartal lines", blurb: "Lines built from fourths instead of thirds." } },
      { slug: "outside", en: { title: "Playing outside and coming back", blurb: "Leave the key on purpose, then land on a chord tone." } },
      { slug: "slash-chords", en: { title: "Slash chords and polychords", blurb: "A triad over a bass note, and a triad over a whole chord." } },
      { slug: "fourth-floor", en: { title: "Section tune: Fourth Floor", blurb: "A sixteen-bar modal tune that puts the section together: D dorian over quartal chords, a bar outside, sus chords over a G pedal, and a slash chord that leads home." } }
    ],
    capstone: { lesson: "fourth-floor", id: "tune", en: { title: "Fourth Floor", blurb: "An original sixteen-bar modal tune in D dorian: a melody that climbs in fourths over quartal chords, steps a half step outside and back, waits on a G pedal under sus chords, and slides home from a slash chord." } }
  },
  {
    slug: "styles", en: { title: "Styles", blurb: "Swing, bebop, bossa nova, ballads and funk on the guitar." },
    lessons: [
      { slug: "medium-swing", en: { title: "Medium swing", blurb: "Long-short eighths, accents on the and, and room between phrases." } },
      { slug: "bebop-lines", en: { title: "Bebop lines", blurb: "The bebop scale, chromatic passing notes, triplets and enclosures." } },
      { slug: "bossa-nova", en: { title: "Bossa nova", blurb: "The thumb on the bass, the fingers on the clave, and a melody over it." } },
      { slug: "ballads", en: { title: "Ballads", blurb: "Long notes, short fills and lines in double time at a slow tempo." } },
      { slug: "jazz-waltz", en: { title: "The jazz waltz", blurb: "Lines and comping in 3/4, with the swing kept." } },
      { slug: "soul-jazz", en: { title: "Soul jazz", blurb: "Bluesy riffs with double stops, and a minor groove on the blues scale." } },
      { slug: "funk-comping", en: { title: "Funk comping", blurb: "Chord stabs in straight sixteenths, a slide in, and a top note that moves." } },
      { slug: "la-pompe", en: { title: "Gypsy jazz: la pompe", blurb: "The gypsy-jazz rhythm guitar, and minor sixth arpeggios over it." } },
      { slug: "guitar-phrasing", en: { title: "Phrasing like a guitarist", blurb: "One riff through a blues, and a phrase in single notes, octaves and chords." } },
      { slug: "change-of-clothes", en: { title: "Section tune: Change of Clothes", blurb: "One eight-bar melody in four grooves: medium swing, bossa nova, a ballad with a fill, and funk an octave lower with stabs between the phrases." } }
    ],
    capstone: { lesson: "change-of-clothes", id: "swing", en: { title: "Change of Clothes", blurb: "An original eight-bar tune in F, played four ways: swung with the band in four, as a bossa nova, as a slow ballad with one fill, and as funk with chord stabs. The notes stay the same; the rhythm and the feel change." } }
  }
];
if (typeof module !== "undefined" && module.exports) module.exports = COURSE;
