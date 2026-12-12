/* Helpers over core/course.js for the pages. */
import { createRequire } from "node:module";
const require = createRequire(process.cwd() + "/");
export const COURSE = require("./core/course.js");
export const EXERCISES = require("./core/exercises/index.js");

export function lessonUrl(base, lang, section, lesson) { return `${base}${lang}/${section}/${lesson}/`; }
export function sectionUrl(base, lang, section) { return `${base}${lang}/${section}/`; }

/* the lesson, its section, its number in the section and its neighbours across the whole course */
export function locate(sectionSlug, lessonSlug) {
  const flat = [];
  COURSE.forEach(s => s.lessons.forEach((l, i) => flat.push({ section: s, lesson: l, n: i + 1 })));
  const at = flat.findIndex(x => x.section.slug === sectionSlug && x.lesson.slug === lessonSlug);
  if (at < 0) throw new Error(`no lesson ${sectionSlug}/${lessonSlug}`);
  return { ...flat[at], prev: flat[at - 1] || null, next: flat[at + 1] || null };
}

/* one stamp per build, put on the stylesheet's address so browsers fetch the new one after a deploy */
export const BUILD = Date.now().toString(36);
