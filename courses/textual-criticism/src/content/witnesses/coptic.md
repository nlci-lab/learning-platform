---
id: coptic
kind: version
siglum: "cop"
names: ["Coptic versions"]
aliases: ["sahidic", "bohairic", "fayyumic", "achmimic", "middle egyptian"]
lead: "Translations of the New Testament into Coptic, the last form of the ancient Egyptian language. The small letters name the dialect."
date:
  label: "From the 3rd century"
  from: 200
  to: 499
  basis: "UBS5 dates the Coptic versions from the 3rd century. Parts of the New Testament were put into Sahidic from about the beginning of that century (Metzger and Ehrman)."
  src: [ubs5-lists, me]
text_character:
  label: "Mostly Alexandrian"
  contested_note: "Metzger and Ehrman add that the Sahidic has many \"Western\" readings in the Gospels and Acts. Parker warns that the older studies of this must be used with caution."
  src: [me, pk-p292]
key_units:
  - ref: "Mark 16:9–20"
    note: "One Sahidic manuscript ends Mark at 16:8, with א and B. Others have the shorter ending and then verses 9–20."
    src: [ubs5-app, me]
  - ref: "John 5:4"
    note: "The Sahidic, Proto-Bohairic and Sub-Achmimic leave out the angel, and so does part of the Bohairic. The UBS text leaves it out, rated {A}."
    src: [ubs5-app]
  - ref: "Luke 23:34"
    note: "The Sahidic and part of the Bohairic leave out \"Father, forgive them\". The UBS committee rated the omission {A}."
    src: [ubs5-app]
sources:
  - { id: ubs5-lists, cite: "UBS Greek New Testament, 5th ed., Introduction pp. 11*–46*, lists of witnesses, as given in the Logos edition of the apparatus (read Dec 2026).", checked: true }
  - { id: ubs5-app, cite: "UBS Greek New Testament, 5th ed., apparatus at Mark 16:9–20, Luke 23:34, John 5:4 and Revelation 13:18, as shown in Paratext (seen Dec 2026).", checked: true }
  - { id: me, cite: "Bruce M. Metzger and Bart D. Ehrman, The Text of the New Testament, 4th ed. (Oxford University Press, 2005), pp. 95 and 110–14.", checked: true }
  - { id: pk-p66, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), pp. 66–67.", checked: true }
  - { id: pk-p292, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), p. 292.", checked: true }
narrative_checked: true
unverified: []
ubs5_list_checked: false
last_checked: "2026-12-24"
version:
  language: { value: "Coptic, in several dialects, written in Greek capitals with a few extra letters", src: [me] }
  made_from: { value: "Greek. The Sahidic and the Bohairic are independent translations", src: [pk-p292] }
  parts: { value: "eacpr", src: [ubs5-app] }
  cited_as:
    - { form: "copˢᵃ", note: "Sahidic, the dialect of the south.", src: [ubs5-lists, me] }
    - { form: "copᵇᵒ", note: "Bohairic, the dialect of the north.", src: [ubs5-lists, me] }
    - { form: "copᵖᵇᵒ", note: "Proto-Bohairic, an early form.", src: [ubs5-lists] }
    - { form: "copᵐᵉᵍ", note: "Middle Egyptian.", src: [ubs5-lists] }
    - { form: "copᶠᵃʸ", note: "Fayyumic.", src: [ubs5-lists] }
    - { form: "copᵃᶜʰ", note: "Achmimic.", src: [ubs5-lists] }
    - { form: "copᵃᶜʰ²", note: "Sub-Achmimic.", src: [ubs5-lists] }
  limits: { value: "Coptic has no passive verbs, so it cannot always show the form of a Greek verb.", src: [me] }
---

Look at the small letters after "cop". Sahidic and Bohairic are separate translations, so they are two witnesses, not one (Parker, p. 292).

The mark ᵖᵗ, as in copᵇᵒᵖᵗ, means that the copies are divided. Look for the other part under another reading.

The Bohairic became the Bible of the Coptic Church (Parker, p. 66). Most of its copies are late, but one papyrus with John may be from the 4th century. It has neither the angel at the pool nor the story of the woman caught in adultery (Metzger and Ehrman, p. 112).
