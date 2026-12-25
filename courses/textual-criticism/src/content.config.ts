// Witness schema: one common core + one kind-specific block (ADR 0002).
// Unverified claims live in `unverified`, never in the core fields (ADR 0004).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { courseCollections } from '@cohorts/platform/content';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** Every field that states a fact names its sources by id (see `sources`). */
const sourced = { src: z.array(z.string()).min(1) };

const BOOKS = [
  'Mt', 'Mk', 'Lk', 'Jn', 'Ac', 'Jas', '1Pe', '2Pe', '1Jn', '2Jn', '3Jn', 'Jd',
  'Ro', '1Cor', '2Cor', 'Ga', 'Eph', 'Php', 'Col', '1Th', '2Th', 'He', '1Tm', '2Tm', 'Tt', 'Phm', 'Re',
] as const;

const greekMs = z.object({
  ga: z.string(), // INTF form: P66, 01, 1739, L2211
  ntvmr_doc_id: z.number().int(),
  category: z.enum(['papyrus', 'majuscule', 'minuscule', 'lectionary']),
  material: z.object({ value: z.enum(['papyrus', 'parchment', 'paper']), ...sourced }).optional(),
  format: z.object({ value: z.enum(['codex', 'roll', 'single leaf']), ...sourced }).optional(),
  leaves: z.object({ value: z.string(), ...sourced }).optional(),
  /** INTF content letters: e a p c r (see glossary). */
  content_letters: z.object({ value: z.string(), ...sourced }).optional(),
  contents: z.array(z.object({
    book: z.enum(BOOKS),
    status: z.enum(['complete', 'partial', 'fragment', 'absent']),
    note: z.string().optional(),
  })),
  contents_src: z.array(z.string()).min(1),
  aland_category: z.object({ value: z.enum(['I', 'II', 'III', 'IV', 'V']), ...sourced }).optional(),
  correctors: z.array(z.object({ siglum: z.string(), note: z.string(), ...sourced })).default([]),
  holdings: z.array(z.object({
    institution: z.string(), place: z.string(),
    shelfmark: z.string().optional(), // leave out until a permitted source gives it (ADR 0004)
    note: z.string().optional(), ...sourced,
  })).min(1),
  cntr: z.object({ w: z.string(), v: z.string() }).optional(), // greekcntr.org deep-link params
});

/** Parts of the New Testament it is cited for, as UBS content letters (e a c p r). */
const parts = z.object({ value: z.string().regex(/^e?a?c?p?r?$/).min(1), ...sourced });

const group = z.object({
  members_note: z.string(),
  parts: parts.optional(),
  ...sourced,
});

/** Ancient versions (ADR 0002 kind block): what was translated from what, and how the apparatus names the forms. */
const version = z.object({
  language: z.object({ value: z.string(), ...sourced }),
  /** What it was translated from, where the sources say. */
  made_from: z.object({ value: z.string(), ...sourced }).optional(),
  parts,
  /** The forms an apparatus prints. Every `form` is also a lookup alias (ADR 0003). */
  cited_as: z.array(z.object({ form: z.string(), note: z.string(), ...sourced })).min(1),
  /** What this version cannot show about the Greek. */
  limits: z.object({ value: z.string(), ...sourced }).optional(),
});

/** Church fathers (ADR 0002 kind block): who they were, and how the apparatus names them. */
const father = z.object({
  /** Where he lived and worked, e.g. "Lyons (Gaul)". */
  place: z.object({ value: z.string(), ...sourced }).optional(),
  /** The language he wrote in; `note` for works that survive only in translation. */
  language: z.object({ value: z.enum(['Greek', 'Latin', 'Syriac', 'Coptic', 'Armenian', 'Syriac or Greek']), note: z.string().optional(), ...sourced }),
  /** Works that matter for the New Testament text. */
  works: z.array(z.object({ title: z.string(), note: z.string().optional(), ...sourced })).default([]),
  /** How an edition's apparatus cites him. Every `form` is also a lookup alias (ADR 0003). */
  cited_as: z.array(z.object({
    form: z.string(), edition: z.enum(['UBS5', 'NA28', 'NA27']), note: z.string().optional(), ...sourced,
  })).min(1),
});

const witnesses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/witnesses' }),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    kind: z.enum(['greek_ms', 'group', 'version', 'father', 'ot_ms']),
    siglum: z.string(),                 // as printed in UBS5, Unicode superscripts allowed
    siglum_lang: z.string().optional(), // e.g. 'he' for א
    /** Where this siglum means this witness, when the same letter means another one elsewhere (D = 05 in Gospels/Acts, 06 in Paul). */
    siglum_scope: z.string().optional(),
    names: z.array(z.string()).min(1),
    aliases: z.array(z.string()).default([]),
    lead: z.string(),                   // one-sentence answer to "what is this?"
    date: z.object({
      label: z.string(), from: z.number().int(), to: z.number().int(), basis: z.string(), ...sourced,
    }).optional(),
    text_character: z.object({ label: z.string(), contested_note: z.string(), ...sourced }).optional(),
    key_units: z.array(z.object({ ref: z.string(), note: z.string(), ...sourced })).default([]),
    links: z.array(z.object({
      label: z.string(), url: z.string().url(), kind: z.enum(['images', 'record', 'transcription', 'reading']),
      licence: z.string(), // licence of what is behind the link, or 'unconfirmed'
    })).default([]),
    /** checked=false: cited from memory, not yet checked against the source itself (ADR 0004). */
    sources: z.array(z.object({ id: z.string(), cite: z.string(), url: z.string().url().optional(), checked: z.boolean() })).min(1),
    /** false: the narrative body is shown in a separate "not yet checked" box. */
    narrative_checked: z.boolean().default(false),
    unverified: z.array(z.object({ claim: z.string(), from: z.string() })).default([]),
    ubs5_list_checked: z.boolean(),
    /** One page photo (ADR 0005): a self-hosted copy of one image, or, where withheld, a link to it. */
    page_image: z.object({
      file: z.string().optional(),            // under public/, e.g. img/ms/m10066-001v.webp
      width: z.number().int().optional(),
      height: z.number().int().optional(),
      label: z.string(),                      // what the page shows, e.g. "John 1:14–21"
      source_url: z.string().url(),           // the original image or viewer
      source_name: z.string().default('CNTR (greekcntr.org)'), // where the copy came from
      credit: z.string().optional(),          // library, edition or licence mark to name under the photo
      withheld: z.string().optional(),        // why no copy is shown (shows a link instead)
      /** Set when the photo carries its own licence (e.g. printed on the image); otherwise CNTR's US public-domain note applies. */
      licence: z.object({ holder: z.string().optional(), name: z.string(), url: z.string().url() }).optional(),
    }).optional(),
    last_checked: isoDate,
    greek_ms: greekMs.optional(),
    group: group.optional(),
    version: version.optional(),
    father: father.optional(),
  }).superRefine((w, ctx) => {
    const kindBlock: Record<string, unknown> = { greek_ms: w.greek_ms, group: w.group, version: w.version, father: w.father };
    if (w.kind in kindBlock && !kindBlock[w.kind]) {
      ctx.addIssue({ code: 'custom', message: `kind "${w.kind}" needs a "${w.kind}" block` });
    }
    // Every src id must exist in sources.
    const ids = new Set(w.sources.map((s) => s.id));
    const walk = (v: unknown, path: string) => {
      if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
      else if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
          if ((k === 'src' || k === 'contents_src') && Array.isArray(x)) {
            for (const s of x) if (!ids.has(s)) ctx.addIssue({ code: 'custom', message: `${path}.${k}: unknown source "${s}"` });
          } else walk(x, `${path}.${k}`);
        }
      }
    };
    walk(w, w.id);
  }),
});

// Key figures in the history of the printed Greek New Testament (content as data, ADR 0002).
// Each fact names its sources by id; anything unsourced goes in `unverified` (ADR 0004).
// Describe what each person made and said, attributed to them; no verdicts on their beliefs or conclusions.
const PERIODS = ['first-printed', 'collecting', 'break', 'debate', 'modern'] as const;
const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),   // stable: also the anchor on background/people/
    name: z.string(),
    dates: z.object({ label: z.string(), ...sourced }),   // e.g. "1466?–1536"
    period: z.enum(PERIODS),
    order: z.number().int(),                // order within the period
    role: z.string(),                       // one line: who they were, for this subject
    made: z.array(z.object({
      title: z.string(),                    // edition, method or book
      year: z.string().optional(),
      note: z.string(),
      ...sourced,
    })).min(1),
    /** Where a translator meets this person's work today. */
    today: z.object({ text: z.string(), src: z.array(z.string()).default([]) }),
    /** Stated positions, always attributed ("Burgon argued …"), never the site's own voice. */
    positions: z.array(z.object({ text: z.string(), ...sourced })).default([]),
    /** Related site pages, as paths without base (e.g. "w/bezae/", "glossary/#tr"). */
    links: z.array(z.object({ label: z.string(), path: z.string() })).default([]),
    sources: z.array(z.object({ id: z.string(), cite: z.string(), url: z.string().url().optional(), checked: z.boolean() })).min(1),
    unverified: z.array(z.object({ claim: z.string(), from: z.string() })).default([]),
    last_checked: isoDate,
  }).superRefine((p, ctx) => {
    const ids = new Set(p.sources.map((s) => s.id));
    const check = (src: string[], where: string) => {
      for (const s of src) if (!ids.has(s)) ctx.addIssue({ code: 'custom', message: `${p.id} ${where}: unknown source "${s}"` });
    };
    check(p.dates.src, 'dates');
    p.made.forEach((m, i) => check(m.src, `made[${i}]`));
    check(p.today.src, 'today');
    p.positions.forEach((x, i) => check(x.src, `positions[${i}]`));
  }),
});

// Platform collections (micro modules, glossary, …) plus this course's witness profiles and key figures.
export const collections = { ...courseCollections(), witnesses, people };
export { BOOKS, PERIODS };
