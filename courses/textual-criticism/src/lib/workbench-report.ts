// Workbench report: turns one tc-workbench/1 file into a finished, self-contained
// HTML document to keep, send or print to PDF. Runs in the browser (workbench page)
// and has no imports, so the page stays usable offline.
// Labels follow the workbench page; change them together.
// The NLCI training repo has the same layout as a script (tools/workbench-report.py) that turns a folder of files into PDFs.

type Flags = Record<string, boolean>;
type Ev = { favours?: string; note?: string };
type Reading = { label?: string; text?: string; gloss?: string; support?: string; inUbsText?: boolean };
export type WorkbenchDoc = { schema?: string; saved?: string; about?: Record<string, string>; issue?: any };

const KINDS: Record<string, string> = {
  spelling: 'Spelling', 'small-words': 'Small words', meaning: 'Change of meaning',
  'long-passage': 'Long passage', 'missing-verse': 'Missing verses', other: 'Other',
};
const MEANING: Record<string, string> = { yes: 'Yes', no: 'No', unsure: 'Not sure' };
const RATING: Record<string, string> = {
  A: '{A} certain', B: '{B} almost certain', C: '{C} difficulty deciding', D: '{D} great difficulty',
  diamond: '♦ no decision possible', none: 'Not in the UBS apparatus',
};
const CONFIDENCE: Record<string, string> = { sure: 'Sure', 'fairly-sure': 'Fairly sure', unsure: 'Unsure' };
const EXTERNAL: [string, string][] = [
  ['age', 'How old?'], ['place', 'From where?'], ['care', 'How careful?'],
  ['spread', 'How widespread?'], ['independent', 'Independent?'], ['number', 'How many?'],
];
const INTERNAL: [string, string][] = [
  ['scribe', 'What was a scribe likely to do?'], ['author', 'What was the author likely to write?'],
];
const RULES: [string, string][] = [
  ['explains', 'Best explains the others'], ['harder', 'The harder reading'], ['shorter', 'The shorter reading'],
  ['harmonization', 'Harmonization'], ['style', "The author's style"],
];
const SOURCES: [string, string][] = [
  ['translations', 'Other translations'], ['commentaries', 'Commentaries'], ['net', 'NET Bible notes'],
  ['apparatus', 'UBS apparatus'], ['cntr', 'CNTR collation'],
];
const ACTIONS: [string, string][] = [
  ['footnote', 'Footnote'], ['brackets', 'Brackets'], ['wording', 'Wording'], ['committee', 'Review Committee'],
  ['consult', 'Consult'], ['record', 'Record it'], ['none', 'Not needed'],
];

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const str = (s: unknown) => (typeof s === 'string' ? s.trim() : '');

// Light markup people type: $…$, \aleph, X^*, X^c, X^{abc}. Blank lines make paragraphs.
function inline(text: string): string {
  let t = esc(text.replace(/\$([^$]*)\$/g, '$1').replace(/\\aleph/g, 'א'));
  t = t.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/\^([^\s,;.)]+)/g, '<sup>$1</sup>');
  return t.replace(/\(_<sup>([^<]*)<\/sup>\)/g, '(<sup>$1</sup>)');
}
function rich(text: unknown): string {
  const t = str(text);
  if (!t) return '';
  return t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    .map((p) => `<p dir="auto">${inline(p).replace(/\n/g, '<br>')}</p>`).join('');
}
const none = '<p class="muted">Not filled in.</p>';

function chip(v: unknown): string {
  const s = str(v);
  if (!s) return '<span class="chip blank">—</span>';
  if (s.length <= 2) return `<span class="chip rd">${esc(s)}</span>`;
  return `<span class="chip soft">${esc(s === 'even' ? 'Even' : s === 'unclear' ? 'Unclear' : s)}</span>`;
}
const ticks = (flags: Flags = {}, names: [string, string][]) =>
  `<ul class="ticks">${names.map(([k, l]) => `<li class="${flags[k] ? 'on' : 'off'}">${esc(l)}</li>`).join('')}</ul>`;

function evTable(block: Record<string, Ev> = {}, rows: [string, string][]): string {
  const trs = rows.map(([k, q]) => {
    const e = block[k] ?? {};
    return `<tr><th>${esc(q)}</th><td class="fav">${chip(e.favours)}</td><td>${rich(e.note) || '<span class="muted">No note</span>'}</td></tr>`;
  }).join('');
  return `<table class="ev"><thead><tr><th>Question</th><th>Favours</th><th>Notes</th></tr></thead><tbody>${trs}</tbody></table>`;
}
const step = (n: number, title: string, body: string) =>
  `<section><h2><span class="num">${n}</span>${esc(title)}</h2>${body}</section>`;

function savedDate(iso: unknown): string {
  const d = new Date(String(iso ?? ''));
  return isNaN(+d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function reportFileName(d: WorkbenchDoc): string {
  const ref = String(d.issue?.reference || 'issue').normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase();
  return `${ref || 'issue'}_${String(d.saved ?? '').slice(0, 10) || 'undated'}.html`;
}

export function renderReport(d: WorkbenchDoc): string {
  const about = d.about ?? {};
  const iss = d.issue ?? {};
  const ref = str(iss.reference) || 'Untitled issue';
  let kind = KINDS[iss.kind] ?? str(iss.kind);
  // The page keeps hidden "Other" text after the kind changes; show it only for "Other".
  if (iss.kind === 'other' && str(iss.kindOther)) kind += ` — ${str(iss.kindOther)}`;
  const weigh = iss.weigh ?? {};
  const dec = iss.decide ?? {};
  const chosen = str(weigh.original);
  const saved = savedDate(d.saved);

  const cards = ((iss.readings ?? []) as Reading[]).map((r, i) => {
    const lab = str(r.label) || 'ABCDEFGHIJ'[i];
    const tags = [r.inUbsText ? '<span class="tag">UBS text</span>' : '', lab === chosen ? '<span class="tag gold">Came first</span>' : ''].join('');
    return `<div class="reading${lab === chosen ? ' chosen' : ''}"><div class="lab">${esc(lab)}</div><div>`
      + (tags ? `<div class="tags">${tags}</div>` : '')
      + `<p class="greek" lang="grc" dir="auto">${esc(r.text) || '<span class="muted">No text</span>'}</p>`
      + (str(r.gloss) ? `<p class="gloss" dir="auto">“${esc(r.gloss)}”</p>` : '')
      + (str(r.support) ? `<p class="support"><b>Support</b> ${inline(str(r.support))}</p>` : '')
      + '</div></div>';
  }).join('');

  const meta: [string, string][] = [
    ['Name', about.name], ['Bible', about.bible], ['Language', about.language], ['Base text', about.baseText],
    ['Kind of variant', kind], ['Changes the meaning?', MEANING[iss.changesMeaning] ?? str(iss.changesMeaning)],
    ['UBS rating', RATING[iss.ubsRating] ?? str(iss.ubsRating)], ['Saved', saved],
  ].map(([k, v]) => [k, str(v)] as [string, string]);
  const metaHtml = meta.map(([k, v]) => `<div><dt>${k}</dt><dd dir="auto">${esc(v || '—')}</dd></div>`).join('');

  const s: string[] = [];
  s.push(step(1, 'Find the problem', rich(iss.problem) || none));
  s.push(step(2, 'List the readings', cards
    + '<h3>Where I looked</h3>' + ticks(iss.sources, SOURCES) + rich(iss.sourceNotes)));
  s.push(step(3, 'External evidence', evTable(iss.external, EXTERNAL)));
  s.push(step(4, 'Internal evidence', evTable(iss.internal, INTERNAL)
    + '<h3>Rules of thumb used</h3>' + ticks(iss.internal?.rules, RULES)));
  const first = chosen === 'unclear' ? 'Cannot decide' : chosen ? `Reading ${chosen}` : '—';
  s.push(step(5, 'Weigh it up',
    `<div class="boxes"><div><small>The reading that came first</small><strong>${esc(first)}</strong></div>`
    + `<div><small>How sure</small><strong>${esc(CONFIDENCE[weigh.confidence] ?? (str(weigh.confidence) || '—'))}</strong></div></div>`
    + rich(weigh.reasons)));
  let decide = '';
  for (const [k, l] of [['ubs', 'What the UBS text prints'], ['yourBible', 'How this Bible handles it'], ['options', 'Translation options']]) {
    if (str(dec[k])) decide += `<h3>${l}</h3>${rich(dec[k])}`;
  }
  decide += '<h3>Suggested actions</h3>' + ticks(dec.actions, ACTIONS);
  if (str(dec.verdict)) decide += `<h3>Verdict</h3><blockquote>${rich(dec.verdict)}</blockquote>`;
  if (str(dec.footnote)) decide += `<h3>Draft footnote</h3><div class="footnote">${rich(dec.footnote)}</div>`;
  s.push(step(6, 'Decide for your translation', decide));

  const sub = [kind, iss.ubsRating && RATING[iss.ubsRating] ? `UBS ${RATING[iss.ubsRating]}` : ''].filter(Boolean).join(' · ');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(ref)} — textual note</title><style>${CSS}</style></head><body><main>
<p class="hint">To make a PDF, print this page and choose “Save as PDF”.</p>
<header><p class="eyebrow">Textual criticism workbench · report</p><h1 dir="auto">${esc(ref)}</h1>
${sub ? `<p class="sub">${esc(sub)}</p>` : ''}<dl class="meta">${metaHtml}</dl></header>
${s.join('\n')}
<footer>Made with the Textual Criticism Workbench${saved ? ` · ${esc(saved)}` : ''}</footer>
</main></body></html>`;
}

// System fonts only: the file must look right offline and cost no data.
const CSS = `
:root{--ink:#1d2330;--muted:#575e6b;--rule:#e4e0d6;--paper:#fbfaf6;--accent:#8a3b12;--gold:#b7861d;--soft:#f3efe4}
*{box-sizing:border-box}
body{margin:0;background:#ece8de;color:var(--ink);font:16px/1.6 "Gentium Book Plus","Gentium Plus",Charis SIL,Cambria,Georgia,"Nirmala UI","Noto Serif Devanagari",serif}
main{max-width:820px;margin:32px auto;background:var(--paper);padding:48px 60px;box-shadow:0 2px 24px rgba(0,0,0,.08)}
.hint{margin:0 0 24px;padding:8px 12px;background:#fff8e6;border:1px solid #f0dca8;border-radius:6px;font-size:14px}
header{border-bottom:3px double var(--rule);padding-bottom:22px}
.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:11px;color:var(--accent);margin:0}
h1{font-size:38px;line-height:1.1;margin:6px 0 4px}
.sub{color:var(--muted);font-style:italic;margin:0 0 18px}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 20px;margin:0}
.meta dt{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted)}
.meta dd{margin:0;font-weight:600;font-size:14px}
section{padding:22px 0 6px;border-bottom:1px solid var(--rule)}
section:last-of-type{border:0}
h2{font-size:21px;margin:0 0 12px;display:flex;align-items:center;gap:12px;break-after:avoid}
.num{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--accent);color:#fff;font-size:13px;flex:none}
h3{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:var(--accent);margin:20px 0 6px;break-after:avoid}
p{margin:0 0 10px}
.reading{display:grid;grid-template-columns:40px 1fr;gap:14px;border:1px solid var(--rule);border-radius:8px;padding:14px 16px;margin-bottom:12px;background:#fff;break-inside:avoid}
.reading.chosen{border-color:var(--gold);box-shadow:inset 4px 0 0 var(--gold)}
.lab{font-size:28px;font-weight:600;color:var(--accent);line-height:1}
.greek{font-size:19px;margin:2px 0 4px}
.gloss{font-style:italic;color:#374151}
.support{font-size:14px;color:#374151;margin:0}
.support b,.tag{font-size:10px;text-transform:uppercase;letter-spacing:.1em}
.support b{color:var(--muted);margin-right:6px}
.tags{display:flex;gap:6px}
.tag{background:var(--soft);padding:2px 8px;border-radius:10px;color:var(--muted)}
.tag.gold{background:#f6ead0;color:#7a5a10}
.ticks{list-style:none;padding:0;margin:4px 0 14px;display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px}
.ticks li::before{display:inline-block;width:18px;font-weight:700}
.ticks li.on::before{content:"✓";color:#2f7a3d}
.ticks li.off{color:var(--muted)}.ticks li.off::before{content:"–"}
table.ev{width:100%;border-collapse:collapse;font-size:14px}
.ev th,.ev td{text-align:left;vertical-align:top;padding:10px 8px;border-top:1px solid var(--rule)}
.ev thead th{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);border:0}
.ev tbody th{width:30%}.ev td.fav{width:90px}.ev td p:last-child{margin:0}
.ev tr{break-inside:avoid}
.chip{display:inline-block;min-width:30px;text-align:center;padding:2px 10px;border-radius:12px;font-weight:600;font-size:13px}
.chip.rd{background:var(--accent);color:#fff}.chip.soft{background:var(--soft);color:var(--ink)}.chip.blank{color:var(--muted)}
.muted{color:var(--muted);font-style:italic}
.boxes{display:flex;gap:16px;margin-bottom:14px}
.boxes>div{flex:1;background:var(--soft);border-radius:8px;padding:12px 16px}
.boxes small{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted)}
.boxes strong{font-size:20px}
blockquote{margin:0;padding:4px 0 4px 18px;border-left:3px solid var(--gold);font-style:italic}
.footnote{background:#fff;border:1px dashed var(--gold);border-radius:8px;padding:14px 18px;font-size:17px}
.footnote p{margin:0}
footer{margin-top:28px;font-size:11px;color:var(--muted);text-align:center}
@page{size:A4;margin:16mm}
@media print{body{background:#fff}main{margin:0;padding:0;box-shadow:none;max-width:none;background:#fff}.hint{display:none}}
@media (max-width:700px){main{margin:0;padding:24px 18px}.meta{grid-template-columns:repeat(2,1fr)}.boxes{flex-direction:column}}
`;
