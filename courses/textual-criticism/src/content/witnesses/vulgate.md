---
id: vulgate
kind: version
siglum: "vg"
names: ["Vulgate"]
aliases: ["latin vulgate"]
lead: "The standard Latin Bible of the western church for over a thousand years. Jerome revised the Gospels in the 380s from older Latin copies, using Greek manuscripts."
date:
  label: "4th and 5th centuries"
  from: 382
  to: 499
  basis: "UBS5 dates it to the 4th and 5th centuries. Pope Damasus asked Jerome for the revision in about 382."
  src: [ubs5-lists, me]
text_character:
  label: "Mixed"
  contested_note: "Jerome kept the Latin he had as far as he could. His Greek manuscripts were apparently Alexandrian (Metzger and Ehrman). Later copies are mixed with Old Latin readings."
  src: [me]
key_units:
  - ref: "Matthew 6:13"
    note: "Leaves out \"for yours is the kingdom …\". vgᶜˡ adds only \"amen\". The UBS text leaves out both, rated {A}."
    src: [ubs5-app]
  - ref: "John 5:4"
    note: "The two scholarly editions (vgʷʷ, vgˢᵗ) leave out the angel. The Clementine edition (vgᶜˡ) has it. The UBS text leaves it out, rated {A}."
    src: [ubs5-app]
  - ref: "1 Timothy 3:16"
    note: "Reads \"which\" (ὅ), with the first hand of D (06). The UBS text prints \"who\", rated {A}."
    src: [ubs5-app]
sources:
  - { id: ubs5-lists, cite: "UBS Greek New Testament, 5th ed., Introduction pp. 11*–46*, lists of witnesses, as given in the Logos edition of the apparatus (read Dec 2026).", checked: true }
  - { id: ubs5-app, cite: "UBS Greek New Testament, 5th ed., apparatus at Matthew 6:13, John 5:4 and 1 Timothy 3:16, as shown in Paratext (seen Dec 2026).", checked: true }
  - { id: me, cite: "Bruce M. Metzger and Bart D. Ehrman, The Text of the New Testament, 4th ed. (Oxford University Press, 2005), pp. 95 and 105–6.", checked: true }
  - { id: me-p109, cite: "Bruce M. Metzger and Bart D. Ehrman, The Text of the New Testament, 4th ed. (Oxford University Press, 2005), p. 109.", checked: true }
  - { id: pk-p57, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), p. 57.", checked: true }
  - { id: pk-p120, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), p. 120.", checked: true }
  - { id: pk-p327, cite: "D. C. Parker, An Introduction to the New Testament Manuscripts and Their Texts (Cambridge University Press, 2008), p. 327.", checked: true }
narrative_checked: true
unverified: []
ubs5_list_checked: false
last_checked: "2026-12-24"
version:
  language: { value: "Latin", src: [ubs5-lists] }
  made_from: { value: "Older Latin copies, revised with the help of Greek manuscripts", src: [me, pk-p327] }
  parts: { value: "eacpr", src: [ubs5-lists] }
  cited_as:
    - { form: "vg", note: "The three editions below agree.", src: [ubs5-lists] }
    - { form: "vgᶜˡ", note: "The Clementine Vulgate, the official printed edition of 1592.", src: [ubs5-lists, me-p109] }
    - { form: "vgʷʷ", note: "The edition of Wordsworth and White.", src: [ubs5-lists] }
    - { form: "vgˢᵗ", note: "The Stuttgart edition.", src: [ubs5-lists] }
  limits: { value: "Latin has no definite article, so it cannot show whether the Greek had one.", src: [me] }
---

Jerome finished the Gospels first. Who revised the rest of the New Testament is not certain (Metzger and Ehrman, p. 105; Parker, p. 120).

About ten thousand copies are thought to survive (Parker, p. 57). They are copies of one version, so their number does not add weight. Count the Vulgate as one witness to the Greek that its revisers used.

When you see vgᶜˡ on one side and vgʷʷ, vgˢᵗ on the other, the church's printed Bible of 1592 differs from the text that modern scholars have worked out from the old copies.
