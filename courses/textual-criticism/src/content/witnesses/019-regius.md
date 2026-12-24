---
id: regius
kind: greek_ms
siglum: "L"
siglum_scope: "the Gospels"
names: ["Codex Regius"]
aliases: ["019", "L019", "Regius"]
lead: "An 8th-century Greek book of the four Gospels, now in Paris. It gives two endings of Mark, one after the other."
date:
  label: "8th century"
  from: 700
  to: 799
  basis: "UBS5 and Metzger and Ehrman date it to the 8th century."
  src: [ubs5-lists, me]
text_character:
  label: "Often agrees with Vaticanus (B)"
  contested_note: "Metzger and Ehrman call its type of text good, although the scribe made many mistakes. It does not always go with B: it has Matthew 17:21 and Luke 23:34a, which B does not."
  src: [me, ubs5-app]
key_units:
  - ref: "Mark 16:9–20"
    note: "Gives the shorter ending first and then verses 9–20. Ψ and a few other witnesses do the same. The UBS committee rated the omission of verses 9–20 {A}."
    src: [ubs5-app, me]
  - ref: "Mark 7:16"
    note: "Leaves out the verse, with א and B. The UBS text also leaves it out, rated {A}."
    src: [ubs5-app]
  - ref: "John 5:3b–4"
    note: "Leaves out the end of verse 3, but has verse 4 with the angel. The UBS text leaves out both, each rated {A}."
    src: [ubs5-app]
links:
  - { label: "INTF NT.VMR record (GA 019)", url: "https://ntvmr.uni-muenster.de/manuscript-workspace?docID=20019", kind: record, licence: "unconfirmed" }
sources:
  - { id: ubs5-lists, cite: "UBS Greek New Testament, 5th ed., Introduction pp. 11*–46*, lists of witnesses, as given in the Logos edition of the apparatus (read Dec 2026).", checked: true }
  - { id: ubs5-app, cite: "UBS Greek New Testament, 5th ed., apparatus at Matthew 17:21, Mark 7:16, Mark 16:9–20, Luke 23:34 and John 5:3b–4, as shown in Paratext (seen Dec 2026).", checked: true }
  - { id: me, cite: "Bruce M. Metzger and Bart D. Ehrman, The Text of the New Testament, 4th ed. (Oxford University Press, 2005), p. 77.", checked: true }
  - { id: pinakes, cite: "Pinakes (IRHT-CNRS), record 49623, Paris, BnF, Grec 62 (read Dec 2026).", url: "https://pinakes.irht.cnrs.fr/notices/cote/49623/", checked: true }
  - { id: wiki, cite: "Wikipedia, \"Codex Regius (New Testament)\" (read 24 Dec 2026).", url: "https://en.wikipedia.org/wiki/Codex_Regius_(New_Testament)", checked: true }
narrative_checked: true
unverified:
  - { claim: "These verses are lost: Matthew 4:22–5:14 and 28:17–20; Mark 10:16–30 and 15:2–20; John 21:15–25.", from: "Wikipedia, 24 Dec 2026" }
ubs5_list_checked: false
last_checked: "2026-12-24"
greek_ms:
  ga: "019"
  ntvmr_doc_id: 20019
  category: majuscule
  leaves: { value: "257", src: [wiki] }
  content_letters: { value: "e", src: [ubs5-lists] }
  contents:
    - { book: Mt, status: partial }
    - { book: Mk, status: partial }
    - { book: Lk, status: partial }
    - { book: Jn, status: partial }
  contents_src: [ubs5-lists, me]
  holdings:
    - { institution: "Bibliothèque nationale de France", place: "Paris", shelfmark: "Grec 62", src: [pinakes] }
---

Codex Regius has nearly all of the four Gospels. Its scribe made many mistakes, but the text itself often agrees with Codex Vaticanus (Metzger and Ehrman, p. 77). This is why a manuscript from the 8th century can still matter: a late copy can keep an early text.

In the Gospels, L means this manuscript (019). In Acts, the Catholic letters and Paul, L means a different one, Codex Angelicus (020), from the 9th century (UBS5, list of majuscules).
