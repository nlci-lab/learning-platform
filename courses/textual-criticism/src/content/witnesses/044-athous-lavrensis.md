---
id: athous-lavrensis
kind: greek_ms
siglum: "Ψ"
names: ["Codex Athous Lavrensis"]
aliases: ["044", "Psi", "Athous Laurae"]
lead: "A Greek book from the 9th or 10th century, kept in the Great Lavra monastery on Mount Athos. It has the Gospels from Mark 9 on, Acts and the letters."
date:
  label: "9th or 10th century"
  from: 800
  to: 999
  basis: "UBS5 and Metzger and Ehrman date it to the 9th or 10th century."
  src: [ubs5-lists, me]
text_character:
  label: "Mixed"
  contested_note: "In Mark, Kirsopp Lake found an early text with Alexandrian and Western readings. In the other Gospels it is mostly Byzantine (Metzger and Ehrman)."
  src: [me]
key_units:
  - ref: "Mark 16:9–20"
    note: "Gives the shorter ending first and then verses 9–20, as L does. The UBS committee rated the omission of verses 9–20 {A}."
    src: [ubs5-app, me, pk-p341]
  - ref: "Acts 20:28"
    note: "Reads \"the church of the Lord\", with 𝔓⁷⁴, A, C* and D. The UBS text prints \"of God\", rated {C}."
    src: [ubs5-app]
  - ref: "1 Timothy 3:16"
    note: "Reads θεός, \"God\", with the correctors of א, A, C and D (06) and with most later manuscripts. The UBS text prints ὅς, \"who\", rated {A}."
    src: [ubs5-app]
  - ref: "John 7:53–8:11"
    note: "Does not have the story of the woman caught in adultery."
    src: [pk-p342]
links:
  - { label: "CSNTM record (GA 044)", url: "https://manuscripts.csntm.org/manuscript/View/GA_044", kind: images, licence: "CSNTM: every use needs their permission; link only." }
  - { label: "INTF NT.VMR record (GA 044)", url: "https://ntvmr.uni-muenster.de/manuscript-workspace?docID=20044", kind: record, licence: "unconfirmed" }
sources:
  - { id: ubs5-lists, cite: "UBS Greek New Testament, 5th ed., Introduction pp. 11*–46*, lists of witnesses, as given in the Logos edition of the apparatus (read Dec 2026).", checked: true }
  - { id: ubs5-app, cite: "UBS Greek New Testament, 5th ed., apparatus at Mark 16:9–20, Acts 20:28 and 1 Timothy 3:16, as shown in Paratext (seen Dec 2026).", checked: true }
  - { id: me, cite: "Bruce M. Metzger and Bart D. Ehrman, The Text of the New Testament, 4th ed. (Oxford University Press, 2005), pp. 84–85.", checked: true }
  - { id: pk-p341, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), p. 341.", checked: true }
  - { id: pk-p342, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), p. 342.", checked: true }
narrative_checked: true
unverified:
  - { claim: "It is on parchment and has 261 leaves.", from: "Wikipedia, 24 Dec 2026" }
  - { claim: "The shelfmark is B′ 52.", from: "Wikipedia, 24 Dec 2026" }
ubs5_list_checked: false
last_checked: "2026-12-25"
greek_ms:
  ga: "044"
  ntvmr_doc_id: 20044
  category: majuscule
  content_letters: { value: "eacp", src: [ubs5-lists] }
  contents:
    - { book: Mt, status: absent }
    - { book: Mk, status: partial, note: "from chapter 9 on" }
    - { book: Lk, status: complete }
    - { book: Jn, status: complete }
    - { book: Ac, status: complete }
    - { book: Jas, status: complete }
    - { book: 1Pe, status: complete }
    - { book: 2Pe, status: complete }
    - { book: 1Jn, status: complete }
    - { book: 2Jn, status: complete }
    - { book: 3Jn, status: complete }
    - { book: Jd, status: complete }
    - { book: Ro, status: complete }
    - { book: 1Cor, status: complete }
    - { book: 2Cor, status: complete }
    - { book: Ga, status: complete }
    - { book: Eph, status: complete }
    - { book: Php, status: complete }
    - { book: Col, status: complete }
    - { book: 1Th, status: complete }
    - { book: 2Th, status: complete }
    - { book: He, status: partial, note: "one leaf is missing" }
    - { book: 1Tm, status: complete }
    - { book: 2Tm, status: complete }
    - { book: Tt, status: complete }
    - { book: Phm, status: complete }
    - { book: Re, status: absent }
  contents_src: [ubs5-lists, me]
  holdings:
    - { institution: "Great Lavra monastery", place: "Mount Athos", src: [me] }
---

Ψ has no Matthew, and Mark begins in chapter 9. So Ψ cannot appear in the apparatus for Matthew or for Mark 1–8. Its absence there says nothing about the reading. The Catholic letters are in an unusual order: Peter, James, John, Jude (Metzger and Ehrman, p. 84).

With L, it is one of the few Greek manuscripts that give both endings of Mark (UBS5 apparatus at Mark 16:9–20).
