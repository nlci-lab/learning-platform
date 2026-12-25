---
id: sangallensis
kind: greek_ms
siglum: "Δ"
names: ["Codex Sangallensis"]
aliases: ["037", "Delta", "Sangallensis"]
lead: "A 9th-century book of the four Gospels in Greek, with a Latin translation written between the lines. It is still in the monastery library of St Gall in Switzerland."
date:
  label: "9th century"
  from: 800
  to: 899
  basis: "UBS5 and Metzger and Ehrman date it to the 9th century. The library dates it to about 850."
  src: [ubs5-lists, me, ecod]
text_character:
  label: "Alexandrian in Mark, Byzantine in the other Gospels"
  contested_note: "This is the judgement of Metzger and Ehrman, who say that in Mark its text is like that of L. So the weight of Δ depends on which Gospel you are in."
  src: [me]
key_units:
  - ref: "Mark 7:16"
    note: "The first hand (Δ*) leaves out the verse, with א, B and L. A corrector (Δᶜ) added it. The UBS text leaves it out, rated {A}."
    src: [ubs5-app]
  - ref: "Luke 22:43–44"
    note: "The first hand (Δ*) has the verses. A corrector (Δᶜ) marked them with signs of doubt. The UBS committee rated the omission {A}."
    src: [ubs5-app]
  - ref: "Mark 16:17"
    note: "Reads \"they will speak in tongues\", without \"new\", together with C*, L and Ψ. The UBS text has \"new\", rated {B}."
    src: [ubs5-app]
links:
  - { label: "INTF NT.VMR record (GA 037)", url: "https://ntvmr.uni-muenster.de/manuscript-workspace?docID=20037", kind: record, licence: "unconfirmed" }
  - { label: "e-codices: Cod. Sang. 48 (full images)", url: "https://www.e-codices.unifr.ch/en/list/one/csg/0048", kind: images, licence: "unconfirmed" }
sources:
  - { id: ubs5-lists, cite: "UBS Greek New Testament, 5th ed., Introduction pp. 11*–46*, lists of witnesses, as given in the Logos edition of the apparatus (read Dec 2026).", checked: true }
  - { id: ubs5-app, cite: "UBS Greek New Testament, 5th ed., apparatus at Mark 7:16, Mark 16:17 and Luke 22:43–44, as shown in Paratext (seen Dec 2026).", checked: true }
  - { id: me, cite: "Bruce M. Metzger and Bart D. Ehrman, The Text of the New Testament, 4th ed. (Oxford University Press, 2005), pp. 82–83.", checked: true }
  - { id: ecod, cite: "e-codices, St. Gallen, Stiftsbibliothek, Cod. Sang. 48 (read Dec 2026).", url: "https://www.e-codices.unifr.ch/en/list/one/csg/0048", checked: true }
narrative_checked: true
unverified:
  - { claim: "The mistake with \"eyes\" and \"brothers\" is at Luke 21:32.", from: "Metzger and Ehrman, p. 83. But that verse does not have the word \"brothers\". Luke 22:32 does, so the number may be a printing error." }
ubs5_list_checked: false
last_checked: "2026-12-25"
greek_ms:
  ga: "037"
  ntvmr_doc_id: 20037
  category: majuscule
  material: { value: parchment, src: [ecod] }
  leaves: { value: "395 pages", src: [ecod] }
  content_letters: { value: "e", src: [ubs5-lists] }
  correctors:
    - { siglum: "Δ*", note: "The reading of the first scribe, before correction.", src: [ubs5-app] }
    - { siglum: "Δᶜ", note: "The reading of a corrector.", src: [ubs5-app] }
  contents:
    - { book: Mt, status: complete }
    - { book: Mk, status: complete }
    - { book: Lk, status: complete }
    - { book: Jn, status: partial, note: "19:17–35 is missing" }
  contents_src: [me]
  holdings:
    - { institution: "Stiftsbibliothek (Abbey Library)", place: "St Gall", shelfmark: "Cod. Sang. 48", src: [ecod] }
page_image:
  file: "img/ms/m20037-jn1.webp"
  width: 900
  height: 1128
  label: "the beginning of John, with the Latin between the lines"
  source_name: "Wikimedia Commons"
  source_url: "https://commons.wikimedia.org/wiki/File:Codex_Sangallensis_48_318.jpg"
  credit: "The manuscript is in the Stiftsbibliothek, St Gall."
---

Sangallensis has the four Gospels complete, except for John 19:17–35. The Latin stands between the lines of the Greek, not on a facing page as in Codex Bezae (Metzger and Ehrman, p. 82). The library's description links it to Bobbio in northern Italy (e-codices).

Scribes make mistakes, and this one has a well-known example. In one place in Luke the scribe wrote ὀφθαλμούς, "eyes", instead of ἀδελφούς, "brothers" (Metzger and Ehrman, p. 83).
