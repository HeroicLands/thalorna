---
shortcode: recensio
name: {full: The Therona of Alessa, en: [The Audit]}
type: lore
subType: history
description: "In 75 BF the Kandral assembles every registered practitioner in the Republic and their working-books in one place to be copied into a single register—and in the fourth month there is an unchanneled release."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: -75
      kind: catastrophe
      depth: world
      summary: >-
        The usos of the year orders every registered practitioner in the Republic to bring their working-books to one place in the Alessan country, to be copied into a single register the Senate can hold. It puts the whole of the Republic's arcane knowledge and very nearly the whole of its arcane manpower inside one set of walls for a season. In the fourth month there is an unchanneled release. The books burn, most of the Republic's senior arcanists die, and a tract of good land is left bare. Whether it was accident or act has never been established, and the inventory taken afterward did not balance.
      standing: single-source
      where:
        locus: [place-alyssa]
        reach:
          - place: place-midhalnrgn
            how: >-
              a tract of good farmland is still bare and still fenced more than seven centuries later, at the charge of a body that has never dug it and will stop anyone who tries
            knowledge: named
          - place: place-helionis
            how: >-
              the corpus that burned was largely Helionite work, and what is taught afterward is what living masters could write back down from memory
            knowledge: named
      who:
        - {ref: affiliation-vylarinmpr, role: actor}
        - {ref: affiliation-ordoarcanis, role: victim}
      follows:
        - event: lore-helionscnq#conquest
          how: caused
          note: the register that could summon every practitioner in the Republic was made by that conquest
      accounts:
        - by: affiliation-ordoarcanis
          says: >-
            An audit that became the most conspicuous arcane event in history, and very nearly ended the craft. Establishing what happened and who did it is the first commission of the Sekran, and it has never been closed.
          agrees: partly
          withholds: what the inventory came up short of
        - by: affiliation-vylarinmpr
          says: >-
            A Senate that had just lost control of its own generals discovered it had also lost every man who could tell it whether this would happen again.
          agrees: full
      unresolved:
        - whether the release was an accident or an act, which nobody has ever been able to say
        - what the inventory taken afterward came up one short of
        - what is under the fenced ground, which has never been dug
        - why the masters who kept the Kandral's holdings are not on the roll of the dead
---

The Therona was an audit. Every registered practitioner in the [Vilérian Republic]{.name data-type="affiliation/polity"} was ordered to bring their
working-books to one place in the Alessan country, a day's ride from what is now [[place-velysara|Velisara]], to be
copied into a single register the [[affiliation-seldan|Seldan]], the Senate, could hold—and for a season it put the whole of the
Republic's arcane knowledge, and very nearly the whole of its arcane manpower, inside one set of
walls.

In the fourth month there was an unchanneled release. The mechanics need no stretching: a wide
channel opened and not channeled discharges as raw magic, the releaser is at the center and does not
survive, and a large release levels buildings, depopulates villages and blights farmland for
generations.

The books burned. Most of the Republic's senior arcanists died. A tract of good Alessan land is bare
nearly eight centuries later and is fenced at the [[affiliation-ordoarcanis|Thordimalon]]'s charge.

A deliberate release is the kind of thing that ends sieges, which is precisely why nobody has ever
been able to say whether this was an accident or an act—and why that question is [[affiliation-sekran|The Arcane Inquisition]]'s
whole reason for existing.

The audit did one other thing that is not in any account of it. It counted what [[affiliation-kandral|The Arcane Magistracy]] (the Kandral) held,
and when the count was taken again afterward it came up short.
