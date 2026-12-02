// The course map: the four modules in order. Shown on the front page.
// `href` is a course path where a ready module starts. Module ids are stable once published.
import type { MapUnit } from '@cohorts/platform/components/CourseMap.astro';

export const COURSE_MAP: MapUnit[] = [
  { level: 'Module 1', title: 'Spot the mismatch', topics: 'What a key term is, four ways a key term goes wrong, words with no meaning, why mismatches are hard to see, and practice in your own language.', href: 'learn/spot-the-mismatch/' },
  { level: 'Module 2', title: 'See the other world', topics: 'How Bible words in Indian languages arrive already filled with meaning from other faiths and cultures.' },
  { level: 'Module 3', title: 'Picture the text', topics: 'Using "wilderness" to compare what the Bible describes with what our words make hearers picture.' },
  { level: 'Module 4', title: 'Test and record', topics: 'Checking key terms with hearers, then recording each decision and the reason for it.' },
];
