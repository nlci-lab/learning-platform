// The course map: the four modules in order. Shown on the front page and on the Course page.
// `href` is a course path where a ready module starts. Module ids are stable once published.
import type { MapUnit } from '@cohorts/platform/components/CourseMap.astro';

export const COURSE_MAP: MapUnit[] = [
  { level: 'Module 1', title: 'Spot the mismatch', topics: 'What a key term is, four ways a key term goes wrong, words with no meaning, why mismatches are hard to see, and practice in your own language.', href: 'learn/spot-the-mismatch/' },
  { level: 'Module 2', title: 'See the other world', topics: "Words already filled with other faiths' meanings, key terms to test, baptism and holy, places of worship, and four ways to render a key term.", href: 'learn/see-the-other-world/' },
  { level: 'Module 3', title: 'Picture the text', topics: 'Using "wilderness" to compare what the Bible describes with what our words make hearers picture.', href: 'learn/picture-the-text/' },
  { level: 'Module 4', title: 'Test and record', topics: 'Checking key terms with hearers, then recording each decision and the reason for it.' },
  { level: 'Resource', title: 'Key Terms of the Old Testament (KTOT)', topics: 'A dictionary of Hebrew key terms for translators: what an entry contains, and how to use it in Paratext and Logos.', href: 'guides/ktot/' },
];
