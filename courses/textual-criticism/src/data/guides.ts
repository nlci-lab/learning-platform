// Book-page metadata for guides, worked examples and background pages (design direction 6).
// Page bodies stay in src/pages/**.astro; Context.astro looks the page up here by its path.
// Reading time is counted from the page text at build time, not stored.
import { parseRef, overlaps } from '../lib/refs';

export type Section = 'guide' | 'example' | 'background';
export interface GuideMeta {
  path: string;            // site path without base, with trailing slash
  cover: string;           // short title for the cover
  section: Section;
  level: 'Start here' | 'Going further';
  summary: string;         // one or two sentences for the shelf and the book page
  learn: string[];         // "What you will learn"
  before?: string;         // path of a page to read first
  related: string[];       // paths
  verses?: string[];       // passages the page works through (indexed for search)
  question?: string;       // worked examples: the question the example answers
  skill?: string;          // worked examples: what it teaches, in a few words
  practice?: string[];     // guides: worked examples that put this guide into practice
  sections?: { id: string; title: string }[];   // section headings built from data, for the search index
}

import { SECTIONS as DOUBTFUL_SECTIONS } from './doubtful-sections';

export const PIGMENT: Record<Section, 'lapis' | 'verdigris' | 'ochre'> = { guide: 'lapis', example: 'verdigris', background: 'ochre' };
export const KICKER: Record<Section, string> = { guide: 'Guide', example: 'Worked example', background: 'Background' };

/** 'Start here' pages first; the order within each level stays as listed. */
export const byLevel = (a: GuideMeta, b: GuideMeta) => Number(a.level !== 'Start here') - Number(b.level !== 'Start here');

export const GUIDES: GuideMeta[] = [
  {
    path: 'guide/what-is-textual-criticism/', cover: 'What is textual criticism?', section: 'guide', level: 'Start here',
    summary: 'Why copies of the Bible differ, what textual criticism does with them, and why a translator needs it.',
    learn: ['Why no two manuscripts agree', 'What textual criticism compares, and what it asks', 'External and internal evidence in brief', 'Why your draft may differ from the Bible your readers know', 'What textual criticism does not decide'],
    related: ['guide/which-variants-matter/', 'guide/apparatus/', 'background/nt-text/', 'guide/base-texts/'],
  },
  {
    path: 'guide/apparatus/', cover: 'Reading the apparatus', section: 'guide', level: 'Start here',
    summary: 'John 1:18 taken apart piece by piece: the rating, the readings, the witnesses and their marks.',
    learn: ['What each part of a UBS entry means', 'How to read sigla, correctors and fathers', 'What a translator does with an entry', 'What the {A}–{D} ratings do and do not tell you'],
    related: ['guide/weighing-evidence/', 'guide/which-variants-matter/', 'guide/paratext/'], verses: ['John 1:18'],
    practice: ['guide/examples/john-1-18/'],
  },
  {
    path: 'guide/which-variants-matter/', cover: 'Which variants matter', section: 'guide', level: 'Start here',
    summary: 'Not all variants weigh the same. Sorting them by meaning and by rating, and when to add a footnote.',
    learn: ['The kinds of variants', 'How to sort a variant quickly', 'What a rating does not tell you', 'When to add a footnote'],
    before: 'guide/apparatus/', related: ['guide/weighing-evidence/', 'guide/text-policy/', 'guide/examples/'],
    practice: ['guide/examples/romans-16-7/', 'guide/examples/john-7-53/'],
  },
  {
    path: 'guide/six-steps/', cover: 'The six steps', section: 'guide', level: 'Start here',
    summary: 'The six steps for working through a textual problem: what to ask at each one, where to look, and where this site explains it.',
    learn: ['The six steps, in order', 'Where to look for the readings, from easiest to deepest', 'The six questions about the witnesses', 'The rules of thumb for internal evidence', 'How to end with a recommendation'],
    before: 'guide/what-is-textual-criticism/', related: ['guide/weighing-evidence/', 'guide/decision-tree/', 'guide/which-variants-matter/'],
    practice: ['guide/examples/john-1-18/'],
  },
  {
    path: 'guide/decision-tree/', cover: 'Decision tree', section: 'guide', level: 'Start here',
    summary: 'A few short questions that tell you whether a variant needs a decision, and what to do next.',
    learn: ['When you can simply follow the UBS text', 'When a variant needs study', 'Where to study it', 'How the decision is made with your Review Committee'],
    before: 'guide/what-is-textual-criticism/', related: ['guide/which-variants-matter/', 'guide/text-policy/', 'guide/apparatus/'],
  },
  {
    path: 'guide/doubtful-passages/', cover: 'Doubtful passages', section: 'guide', level: 'Going further',
    summary: 'The New Testament passages most often questioned, grouped by type, with where to read more.',
    learn: ['The eight kinds of doubtful passage', 'How Bibles mark long passages and whole verses', 'Where Metzger and Ehrman discuss each one', 'Which ones this site works through'],
    before: 'guide/which-variants-matter/', related: ['guide/examples/john-7-53/', 'guide/base-texts/', 'guide/text-policy/'],
    verses: ['Mark 16:9–20', 'John 7:53–8:11', '1 John 5:7–8', 'Luke 22:43–44', 'Luke 23:34', 'Matthew 6:13', 'Acts 8:37'],
    sections: DOUBTFUL_SECTIONS,
  },
  {
    path: 'guide/weighing-evidence/', cover: 'Weighing the evidence', section: 'guide', level: 'Going further',
    summary: 'From reading an entry to judging between readings: external and internal evidence.',
    learn: ['The questions editors ask about witnesses', 'Why counting manuscripts misleads', 'Scribal habits and the author’s style', 'Rules of thumb, and their limits', 'How the CBGM changes the picture'],
    before: 'guide/apparatus/', related: ['guide/examples/james-2-20/', 'background/materials/', 'guide/which-variants-matter/'], verses: ['James 2:20'],
    practice: ['guide/examples/james-2-20/', 'guide/examples/john-7-53/'],
  },
  {
    path: 'guide/examples/', cover: 'Worked examples', section: 'example', level: 'Going further',
    summary: 'Real places where Greek and Hebrew manuscripts differ, worked through step by step.',
    learn: ['How to apply the guides to a real verse', 'What UBS5 prints and why', 'What to tell your readers'],
    related: ['guide/examples/john-7-53/', 'guide/examples/john-1-18/', 'guide/examples/james-2-20/', 'guide/examples/romans-16-7/'],
  },
  {
    path: 'guide/examples/james-2-20/', cover: 'James 2:20', section: 'example', level: 'Going further',
    summary: 'Useless or dead? Good early manuscripts disagree, and the context decides.',
    learn: ['Weighing two fourth-century codices', 'Spotting harmonization', 'Handling a familiar reading in your translation'],
    before: 'guide/weighing-evidence/', related: ['guide/examples/romans-16-7/', 'guide/weighing-evidence/'], verses: ['James 2:20'],
    question: 'Is faith without works “useless” or “dead”?', skill: 'Strong witnesses on both sides; harmonization decides',
  },
  {
    path: 'guide/examples/john-7-53/', cover: 'John 7:53–8:11', section: 'example', level: 'Going further',
    summary: 'The woman caught in adultery: a whole story some manuscripts have and others do not.',
    learn: ['Working through a variant step by step', 'Why “earliest” is not always “original”', 'Testing claims about an author’s style', 'Wording a fair footnote'],
    before: 'guide/weighing-evidence/', related: ['guide/examples/james-2-20/', 'guide/which-variants-matter/', 'guide/weighing-evidence/'], verses: ['John 7:53–8:11'],
    question: 'Was the story of the woman caught in adultery part of John?', skill: 'A whole passage; testing claims about style',
  },
  {
    path: 'guide/examples/john-1-18/', cover: 'John 1:18', section: 'example', level: 'Going further',
    summary: 'Only God or only Son? The oldest papyri and the majority of manuscripts disagree on how Jesus is named.',
    learn: ['Weighing early papyri against wide spread', 'When internal evidence cuts both ways', 'What a {B} rating can hide', 'Footnoting a well-known verse'],
    before: 'guide/apparatus/', related: ['guide/apparatus/', 'guide/examples/james-2-20/', 'guide/weighing-evidence/'], verses: ['John 1:18'],
    question: '“Only God” or “only Son”?', skill: 'Early papyri against wide spread; internal evidence cuts both ways',
  },
  {
    path: 'guide/examples/romans-16-7/', cover: 'Romans 16:7', section: 'example', level: 'Going further',
    summary: 'Junia or Junias? The letters are certain but the accent, and so the person’s gender, is debated.',
    learn: ['When the variant is an accent, not a word', 'How printed editions and translations differ', 'What to tell your readers'],
    before: 'guide/which-variants-matter/', related: ['guide/examples/james-2-20/', 'guide/base-texts/'], verses: ['Romans 16:7'],
    question: 'Junia or Junias: a woman or a man?', skill: 'When the variant is an accent, not a word',
  },
  {
    path: 'guide/examples/1-samuel-17-4/', cover: '1 Samuel 17:4', section: 'example', level: 'Going further',
    summary: 'How tall was Goliath? The Masoretic Text says six cubits; the oldest Hebrew scroll and the Greek say four.',
    learn: ['Working an Old Testament variant in six steps', 'Weighing a Dead Sea Scroll against the Masoretic Text', 'Explaining a copying slip in Hebrew', 'Following the MT with a fair footnote'],
    before: 'guide/ot-decisions/', related: ['guide/ot-decisions/', 'background/ot-text/', 'guide/text-policy/'], verses: ['1 Samuel 17:4'],
    question: 'How tall was Goliath: six cubits or four?', skill: 'An Old Testament case: the MT against the oldest Hebrew scroll',
  },
  {
    path: 'guide/base-texts/', cover: 'Two Greek texts', section: 'guide', level: 'Going further',
    summary: 'Why the Bible your church reads may differ from the UBS text, and which text Indian-language Bibles follow.',
    learn: ['The UBS text and the Textus Receptus', 'Where they differ', 'Which text each Indian-language Bible follows', 'The case for the TR and the Byzantine text'],
    related: ['guide/text-policy/', 'background/nt-text/', 'guide/which-variants-matter/'],
  },
  {
    path: 'guide/text-policy/', cover: 'Which text to follow', section: 'guide', level: 'Going further',
    summary: 'Guidance on base texts: the critical text, the regional-language Bible, and the Review Committee.',
    learn: ['What translation teams are asked to do', 'The reasoning behind it', 'What it means for your team'],
    before: 'guide/base-texts/', related: ['guide/base-texts/', 'guide/which-variants-matter/'],
  },
  {
    path: 'guide/footnotes/', cover: 'Writing footnotes', section: 'guide', level: 'Going further',
    summary: 'When a textual footnote is needed, how to word one in a few plain words, and how to enter it in Paratext.',
    learn: ['When a variant needs a footnote', 'Common formulas, and why they are not a count', 'Footnote, brackets or heading', 'Model footnotes from the worked examples', 'Entering a footnote in Paratext'],
    before: 'guide/which-variants-matter/', related: ['guide/which-variants-matter/', 'guide/text-policy/', 'guide/examples/john-7-53/', 'guide/explaining-variants/'],
    verses: ['John 1:18', 'John 7:53–8:11', 'James 2:20', 'Romans 16:7', 'Mark 1:2'],
    practice: ['guide/examples/john-1-18/', 'guide/examples/john-7-53/'],
  },
  {
    path: 'guide/explaining-variants/', cover: 'Explaining differences', section: 'guide', level: 'Going further',
    summary: 'What to say when church members or reviewers ask why a verse is missing or a word has changed.',
    learn: ['How to start from the Bible people know', 'Explaining the policy, not your opinion', 'Footnotes as the bridge', 'Short sample answers for common questions', 'Words to choose with care'],
    before: 'guide/base-texts/', related: ['guide/base-texts/', 'guide/text-policy/', 'guide/footnotes/', 'background/nt-text/'],
    verses: ['Acts 8:37', '1 John 5:7–8', 'John 7:53–8:11'],
  },
  {
    path: 'guide/ot-decisions/', cover: 'Old Testament decisions', section: 'guide', level: 'Going further',
    summary: 'Meeting textual problems in the Hebrew Bible: the BHS apparatus, the help available, and when the Masoretic Text should stand.',
    learn: ['How Old Testament problems differ from New Testament ones', 'Reading a BHS apparatus note', 'Using the UBS Hebrew Old Testament Text Project and its A–D ratings', 'The six steps for the Old Testament', 'When to keep the Masoretic Text'],
    before: 'background/ot-text/', related: ['background/ot-text/', 'guide/text-policy/', 'guide/weighing-evidence/'],
    practice: ['guide/examples/1-samuel-17-4/'],
  },
  {
    path: 'glossary/', cover: 'Glossary', section: 'guide', level: 'Start here',
    summary: 'The signs and short words of the UBS apparatus, and the terms used on this site, in plain English.',
    learn: ['What the {A}–{D} ratings and // mean', 'Marks after a siglum: *, ¹ ², vid, supp', 'Byz, Lect and the content codes', 'Key terms: variant, external and internal evidence, TR, CBGM'],
    related: ['guide/apparatus/', 'guide/paratext/', 'witnesses/'],
  },
  {
    path: 'guide/paratext/', cover: 'The apparatus in Paratext', section: 'guide', level: 'Start here',
    summary: 'Setting up the Source Language Text window beside your translation and decoding the sigla.',
    learn: ['Opening and installing the texts', 'Arranging the windows', 'Reading the apparatus marks', 'Decoding the sigla'],
    related: ['guide/apparatus/', 'witnesses/'],
  },
  {
    path: 'background/nt-text/', cover: 'The New Testament text', section: 'background', level: 'Start here',
    summary: 'From lost originals to the UBS and ECM editions, and why the old “text-types” are debated.',
    learn: ['How the text was written and copied', 'How many manuscripts there are', 'Text-types and why they are debated', 'Printed editions, the ECM and the CBGM'],
    related: ['background/materials/', 'background/ot-text/', 'guide/base-texts/'],
  },
  {
    path: 'background/printed-text/', cover: 'From Erasmus to UBS5', section: 'background', level: 'Going further',
    summary: 'How the first published Greek New Testament of 1516 became two traditions, the Textus Receptus and the critical text, told without taking sides.',
    learn: ['How the Textus Receptus was made and named', 'Who collected the variants, and how', 'Why 19th-century editors broke with the TR', 'How Nestle–Aland and UBS5 came about', 'Where the TR and the Byzantine text are used today'],
    before: 'background/nt-text/', related: ['background/people/', 'guide/base-texts/', 'guide/text-policy/'],
  },
  {
    path: 'background/people/', cover: 'Key figures', section: 'background', level: 'Going further',
    summary: 'Erasmus, Stephanus, Westcott and Hort, Burgon, the Alands, Metzger, Ehrman, Robinson and others: what each made, and where you meet their work today.',
    learn: ['Who made the printed Greek texts you use', 'What each person made: editions, methods, books', 'Their stated positions, in their own name', 'Where their work appears in your tools today'],
    before: 'background/printed-text/', related: ['background/printed-text/', 'background/nt-text/', 'guide/base-texts/'],
  },
  {
    path: 'background/ot-text/', cover: 'The Old Testament text', section: 'background', level: 'Start here',
    summary: 'The Masoretic Text, the Dead Sea Scrolls, the Septuagint, and how BHS and BHQ cite them.',
    learn: ['What the Masoretic Text is', 'What the Dead Sea Scrolls add', 'Other witnesses', 'How BHS and BHQ cite them'],
    related: ['background/nt-text/', 'background/materials/'],
  },
  {
    path: 'background/materials/', cover: 'Materials and making', section: 'background', level: 'Start here',
    summary: 'Papyrus and parchment, scrolls and books, scripts, nomina sacra, and the mistakes copyists made.',
    learn: ['Writing surfaces and book forms', 'Scripts and nomina sacra', 'How copyists changed the text', 'What correctors did'],
    related: ['background/nt-text/', 'witnesses/', 'guide/weighing-evidence/'],
  },
  {
    path: 'background/church-fathers/', cover: 'Church fathers as witnesses', section: 'background', level: 'Going further',
    summary: 'Why quotations by early Christian writers help date and place a reading, what limits them, and how the apparatus cites them.',
    learn: ['Why a father’s date and place matter', 'Quotation, allusion and later copyists', 'Why the form of a father’s work matters', 'How UBS5 and NA28 cite fathers'],
    before: 'guide/apparatus/', related: ['guide/examples/john-1-18/', 'background/nt-text/', 'witnesses/'], verses: ['John 1:18'],
  },
];

export const byPath = (p: string) => GUIDES.find((g) => g.path === p);

/** The worked examples themselves, in list order (not the examples index page). */
export const EXAMPLES = GUIDES.filter((g) => g.section === 'example' && g.path !== 'guide/examples/');

/** Worked examples that discuss a passage overlapping this reference. */
export function examplesFor(ref: string): GuideMeta[] {
  const r = parseRef(ref);
  if (!r) return [];
  return EXAMPLES.filter((e) => (e.verses ?? []).some((v) => { const x = parseRef(v); return !!x && overlaps(r, x); }));
}
