---
shortcode: thebargain
name: {full: The Bargain, en: [The Standing Lease]}
type: lore
subType: history
description: "In 330 BF the Vilérian Republic, holding jars of bound dragon souls, offers to return the souls to the dragons' ancestor pool if the dragons fight its war; the agreement runs as a term of years renewed every year, with a share of the souls released at each renewal and the remaining souls kept in their jars, and its terms are never written down."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - kind: treaty
      depth: world
      when: -330
      summary: >-
        The Republic holds the jars of bound dragon souls taken at Theradon, the only thing it has that the dragons want. It offers to return the bound souls to the dragon ancestor pool, the gathering of dead dragons in the spirit realm, and in exchange the dragons fight its war. The agreement runs as a term of years renewed every year, so the Dragon Riders stay a standing corps for nearly three centuries and outlast the war. Only one term is known: at each renewal the Republic released a share of the souls bound in the jars taken at Theradon, and it kept the remaining souls in their jars. None of its terms are written down. What the Republic's chancery enters is a yearly appropriation for the keeping of a thing named only by a number, under a description it invented so that nobody would query the line.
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
        - how many souls a renewal released, which ones, and how the dragons knew which had been released
        - what else a year's renewal cost, and who on the dragons' side accepted it
        - whether the dragons hold the Republic's successors to an agreement the Republic never recorded
---

**The Bargain** is the agreement the [Vilérian Republic]{.name data-type="affiliation/polity"} made with the dragons in 330 BF, during [[lore-helionscnq|the Conquest of Helionis]]. It turned on a set of sealed jars holding the souls of dead dragons. A mage-warlord of [[place-theradon2|Theradon]] killed dragons. As their souls passed from their bodies to the spirit realm (the transit of death), he trapped them in the jars. The Republic seized the jars when it took his workshop ([[lore-dragondead|The Dragon Dead at Theradon]]).

The jars mattered because a dragon can be killed, and the one real danger to it is the transit of death, when its soul can be taken. A dead dragon's soul belongs in the dragon ancestor pool: the gathering of dead dragons in the spirit realm, which the dragons call their council and their memory together ([[lore-flkdragon|Dragon Folk]]). A soul bound in a jar cannot reach it. The jars were the one thing the Republic held that the dragons wanted, and the Republic offered to return the bound souls to the pool. In exchange the dragons fought the Republic's war against the Helionite mage-warlords.

The agreement ran as a term of years, renewed every year. At each renewal the Republic released a share of the souls bound in the jars taken at Theradon. When the agreement ended, the Republic refused to free the remaining souls. That is why the [Dragon Riders]{.name data-type="affiliation"} stayed a standing corps for more than two and a half centuries after the last Helionite city-state fell, instead of disbanding with the legions that raised them. It is also why a Republican magistrate renewed a standing appropriation every year for the keeping of a thing his docket named only by a number. The chancery put a false description on the line so that nobody would query it.

None of the terms were ever written down. The release at each renewal is the one term known: how many souls, which ones and how the dragons knew are not known. There is no treaty, no clause, no signature and no schedule. The yearly appropriation line, with its false description, is the only written trace of the agreement.

About 45 BF the Republic did not renew the term and refused to release the remaining souls, and the killing of the dragons followed ([[lore-ridersdisb|The Lease Refused]]). It suppressed the renewal records, because they were the evidence of the debt. The jars are still held.

## See Also {#see-also}

[[lore-dragondead|The Dragon Dead at Theradon]]
: how the Republic came to hold the jars

[[lore-helionscnq|The Conquest of Helionis]]
: the war the dragons fought for the return of their dead

[[lore-ridersdisb|The Lease Refused]]
: the year the term was not renewed

[[lore-vylarirpbl|The Establishment of the Vilérian Republic]]
: the Republic that made the agreement

[[lore-flkdragon|Dragon Folk]]
: the dragons as a people, and what the return means to them
