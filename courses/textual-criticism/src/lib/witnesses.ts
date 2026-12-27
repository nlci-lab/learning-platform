import { getCollection, type CollectionEntry } from 'astro:content';
import { buildIndex } from './sigla';

type Witness = CollectionEntry<'witnesses'>['data'];

const ORDER: Record<string, number> = { papyrus: 0, majuscule: 1, minuscule: 2, lectionary: 3, version: 5, father: 6 };
const rank = (w: Witness) => (w.greek_ms ? ORDER[w.greek_ms.category] : ORDER[w.kind] ?? 9);

/** Versions and groups have no number to sort by, so their UBS order is written out. A new one goes to the end until it is added. */
const FIXED = ['old-latin', 'vulgate', 'syriac', 'coptic', 'armenian', 'ethiopic', 'georgian', 'slavonic', 'diatessaron', 'family-1', 'family-13', 'byz', 'lect'];
const fixed = (id: string) => (FIXED.includes(id) ? FIXED.indexOf(id) : FIXED.length);

/** All witnesses in UBS citation order: papyri, majuscules, minuscules, lectionaries, versions, fathers (by the end of their dates), then groups. */
export async function allWitnesses() {
  const all = (await getCollection('witnesses')).map((e) => e.data);
  return all.sort((a, b) => {
    const ka = rank(a), kb = rank(b);
    if (ka !== kb) return ka - kb;
    // Fathers by the end of their dates: `from` is a birth for some and a start of work for others, but `to` is always the end.
    if (a.kind === 'father' && b.kind === 'father') return (a.date?.to ?? 1e9) - (b.date?.to ?? 1e9) || (a.date?.from ?? 1e9) - (b.date?.from ?? 1e9) || a.id.localeCompare(b.id);
    // The last two keep the order the same in every build: files are not always read in the same order.
    return (a.greek_ms?.ntvmr_doc_id ?? 1e9) - (b.greek_ms?.ntvmr_doc_id ?? 1e9) || fixed(a.id) - fixed(b.id) || a.id.localeCompare(b.id);
  });
}

/** Aliases plus the forms an apparatus prints for a father (Ir, Or, Eus…) or a version (syrᵖ, copˢᵃ…), so lookup finds them (ADR 0003). */
export function lookupAliases(w: Witness): string[] {
  return [...w.aliases, ...(w.father?.cited_as.map((c) => c.form) ?? []), ...(w.version?.cited_as.map((c) => c.form) ?? [])];
}

/** Alias key -> profile, checked for collisions at build time. */
export async function aliasIndex() {
  const all = await allWitnesses();
  return buildIndex(all.map((w) => ({ id: w.id, siglum: w.siglum, names: w.names, aliases: lookupAliases(w), ga: w.greek_ms?.ga, scope: w.siglum_scope })));
}
