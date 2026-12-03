---
id: visual-filters
title: "Visual Filters: colour what you want to see in the text"
cover: Visual Filters
level: 3
summary: Make Logos colour or mark words in a Bible, such as the name of God or every verb form, and turn the colours on and off whenever you like.
tags: [visual-filters, morphology, formatting, hebrew, greek]
learn:
  - What a Visual Filter is and the three types
  - How to turn a search into a Visual Filter
  - How to put several rules in one filter
  - How to show filters in an English Bible
  - Where your filters are kept
before: morph-search
related: [morph-search, search, interlinears]
sources:
  - id: create-vf
    cite: Faithlife, “Create a Visual Filter”, Logos Help Center (edited 13 Mar 2026)
    url: https://support.logos.com/hc/en-us/articles/360016747431
    checked: true
  - id: morph
    cite: Faithlife, “Morph Search”, Logos Help Center (edited 29 Jan 2026)
    url: https://support.logos.com/hc/en-us/articles/360017524952
    checked: true
unverified:
  - claim: "A search can be turned into a filter with Save as visual filter in the Search panel's ⋮ menu; the filter opens with the search already filled in."
    from: "Seen in a demonstration; to check in the app."
  - claim: "Filters are turned on and off from the Formatting menu of a Bible panel (Show visual filters), and save automatically."
    from: "Seen in a demonstration; to check in the app."
  - claim: "Formatting choices include foreground and background colours, larger text, and effects such as On Fire and Yellow Glow."
    from: "Seen in a demonstration; to check in the app."
  - claim: "A filter limited to one Bible does not show in other Bibles; choosing Your Books makes a morph filter show in every Bible with that morphology, including reverse interlinears."
    from: "Seen in a demonstration; to check in the app."
  - claim: "In the morphology picker, unsetting a value turns it into ?, which matches any value (for example morph.h:V?P for every perfect verb in any stem)."
    from: "Seen in a demonstration; to check in the app and the Morph Search help."
  - claim: "In the Logos Hebrew morphology, @V?P, @V?I and @V?M match perfect, imperfect and imperative verbs in any stem."
    from: "Seen in a demonstration; to check in the app."
  - claim: "An open filter can be copied with Duplicate in its ⋮ menu."
    from: "Seen in a demonstration; to check in the app."
  - claim: "While a Search panel is open, its hits are also highlighted in an open Bible."
    from: "Seen in a demonstration; to check in the app."
---

<aside class="callout">
<p class="callout-title">How this guide was checked</p>
<p>Written from Faithlife's help pages for Logos version 55 (November 2026) and a demonstration in the app. Steps marked with a note box come from the demonstration.</p>
</aside>

## What a Visual Filter does

A **Visual Filter** formats words in a book: a colour, a highlight, larger text. The formatting stays until you turn the filter off. You might use one to:

- see every place the name of God (YHWH) appears;
- colour Hebrew or Greek verbs by form, to see how a story or an argument moves forward;
- mark key words in a passage you are checking.

There are three types, matching three of the search types: **Books** filters work in any resource, **Bible** filters in Bibles only, and **Morph** filters in books tagged with morphology.

## Make a filter

**From the Documents menu.** Click **Documents › New › Visual Filter**. Choose the type, give it a name, choose the resources it applies to, type the search, and choose how matches are formatted.

**From a search**. Run a search first, for example a lemma search from the right-click menu on a word. Then, in the Search panel's **⋮** menu, choose **Save as visual filter**. The filter opens with the search filled in. Rename it and choose the formatting. There is no Save button: changes are kept as you make them.

<aside class="callout">
<p class="callout-title">Not yet checked</p>
<p>This step was seen in a demonstration in the app. Faithlife's help pages do not confirm it yet.</p>
</aside>

## Several rules in one filter

A filter can hold several rows, each with its own search and its own formatting. Turning the filter off turns them all off. For example, a "Hebrew verb forms" filter in the Old Testament (codes and colours as seen in a demonstration):

<aside class="callout">
<p class="callout-title">Not yet checked</p>
<p>This step was seen in a demonstration in the app. Faithlife's help pages do not confirm it yet.</p>
</aside>

| Search | Formatting | Shows |
|---|---|---|
| `@V?P` (perfect, any stem) | red | the perfect (*qatal*, the form often used for completed action) |
| `@V?I` (imperfect, any stem) | blue | the imperfect (*yiqtol*, the form often used for ongoing or future action) |
| `@V?M` (imperative, any stem) | orange | commands |

Type **@** in a row to open the morphology picker. To widen the search, click a chosen value again to clear it. It then shows **?**, which matches any value (see [Morph Search](~/guides/morph-search/)). The Hebrew narrative form *wayyiqtol* may be coded separately; check how your morphology codes it before relying on the filter for a story.

A Greek filter works the same way. A row limited to the **indicative** mood shows indicative verbs only: participles and infinitives are left out, but so are imperatives and subjunctives. To leave out only participles and infinitives, add rows for the other finite moods too.

To make a second filter from the first, open it and use **Duplicate** in its **⋮** menu, then change the name, the resource and the rows.

<aside class="callout">
<p class="callout-title">Not yet checked</p>
<p>This step was seen in a demonstration in the app. Faithlife's help pages do not confirm it yet.</p>
</aside>

## Show filters in a Bible

In the Bible panel, open the **Formatting** menu and choose **Show visual filters**, then tick the filters you want. Close any open Search panel if you want to see only the filters: an open search may also highlight its own hits.

<aside class="callout">
<p class="callout-title">Not yet checked</p>
<p>This step was seen in a demonstration in the app. Faithlife's help pages do not confirm it yet.</p>
</aside>

## Filters in English Bibles

A filter limited to one Hebrew or Greek Bible shows only there. To see the same colours in an English Bible, set the filter's resource to **Your Books**: it then works in every book with the same morphology, including English Bibles with a **reverse interlinear** (see [Interlinears](~/guides/interlinears/)). Not every English Bible uses the same tagging scheme, so a filter may not work in all of them.

## Find your filters again

Filters are kept with your other documents. Open **Documents** and filter the list by type **Visual Filter**.

## Try it

1. Search the Old Testament for the Hebrew lemma for YHWH (type `h:YHWH` in the search box and choose the lemma).
2. Save it as a visual filter, name it, and choose a bright formatting.
3. Turn it on in an English Bible with a reverse interlinear, such as the World English Bible if your library has it with interlinear data, and read Genesis 2. Where does the English say "LORD"?
