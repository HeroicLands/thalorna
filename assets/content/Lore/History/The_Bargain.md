---
shortcode: thebargain
name: {full: The Bargain, en: [The Standing Lease]}
type: lore
subType: history
description: "In 330 BF, holding the dragons' dead, the Vilérian Republic offers the one thing only it can offer—their return—and the dragons' price is the war; the term runs by the year, renewed, and nothing about it is ever written down."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - kind: treaty
      depth: world
      when: -330
      summary: >-
        Holding what was taken at Theradon, the Republic offers the dragons the only thing it has that they want: the return of the bound to the ancestor pool. The dragons' price is the war. The agreement is not made for the war's duration but as a term of years renewed annually, which is why the Dragon Riders are a standing corps for nearly three centuries rather than a wartime expedient. Nothing of it is written down. What the Republic's chancery enters is a yearly appropriation for the keeping of a thing named only by a number, under a description it invented so that nobody would query the line.
      standing: single-source
      where:
        locus: [place-vylariargn]
        reach:
          - place: place-midhalnrgn
            how: >-
              a corps of Dragon Riders is kept in the field year on year for nearly three centuries, and a magistrate renews an appropriation every year for a thing his docket names by a number
            knowledge: named
          - place: place-helionis
            how: >-
              the war is lost to an arm the city-states cannot answer, and nobody here is ever told what bought it
            knowledge: unlinked
      who: [{ref: affiliation-vylarinmpr, role: signatory}]
      follows:
        - event: lore-dragondead
          how: enabled
          note: nothing can be leased that is not first held, and the jars come out of Theradon first
        - event: lore-helionscnq#conquest
          how: answered
          note: the Republic is answering a war its legions are losing to the city-states' mages
      accounts:
        - by: affiliation-vylarinmpr
          says: >-
            The Republic and the dragons reached an agreement, and the Dragon Riders broke the great mages of Helionis where legions could not. What was promised in exchange is not recorded.
          agrees: partly
          withholds: the terms, the object held, and the debt outstanding
        - by: affiliation-ordoarcanis
          says: >-
            Nothing. The records for this stretch are missing, and what the Arcane Order holds of the Republic's arcane property is not a subject on which it corresponds.
          agrees: silent
        - by: place-helionis
          says: >-
            There were no dragons. No such creature has been seen in western Ankaris in nearly seven centuries, the mounts were never shown in any triumph, and magic failing on a battlefield is what a large working does.
          agrees: denies
      unresolved:
        - what was promised, in so many words, the terms having never been written down at all
        - what a year's renewal cost, and who on the dragons' side accepted it
        - whether the dragons hold the Republic's successors to an agreement the Republic never recorded
---

**The Bargain** is the agreement the [Vilérian Republic]{.name data-type="affiliation/polity"} made with the dragons in 330 BF, during [[lore-helionscnq|the Conquest of Helionis]]. The Republic held the jars taken at [[lore-dragondead|Theradon]] and nothing else the dragons wanted. What it offered was the one thing only
it could offer: the return of the bound to the pool that is the dragons' totem and afterlife at once.
The dragons' price was the war.

The shape of the agreement is visible from outside, although none of its terms are known. It was not made for the war's duration. It was a _term of years, renewed_—which is why the [Dragon Riders]{.name data-type="affiliation"} were a standing corps for more than two and a half centuries after the last
Helionite city-state fell, instead of disbanding with the legions that raised them, and why a
Republican magistrate renewed a standing appropriation every year for the keeping of a thing his
docket named only by a number. The chancery put a description on the line so that nobody would query
it. The description was not true.

_Nothing of the terms was ever written down._ There is no treaty, no clause, no signature and no
schedule; what exists is a renewal line with a lie on it, which is the only reason an arrangement of
this kind survived at all. A party that establishes everything establishable—that something of the
dragons' dead is held, where it is kept, and who keeps it—still cannot produce what was promised,
because it was never anywhere to be produced.

Nearly three centuries later the term was not renewed and the return was refused, and
[[lore-ridersdisb|what followed]] was a default rather than an ambush. The hold is still in force.

## See Also {#see-also}

[[lore-dragondead|The Dragon Dead at Theradon]]
: how the Republic came to hold the jars

[[lore-helionscnq|The Conquest of Helionis]]
: the war the dragons were the price of

[[lore-ridersdisb|The Lease Refused]]
: the year the term was not renewed

[[lore-vylarirpbl|The Establishment of the Vilérian Republic]]
: the Republic that made the agreement

[[lore-flkdragon|Dragon Folk]]
: the dragons as a people, and what the return means to them
