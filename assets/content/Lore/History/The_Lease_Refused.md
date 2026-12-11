---
shortcode: ridersdisb
name: {full: The Lease Refused, en: [The Disbanding of the Dragon Riders]}
type: lore
subType: history
description: "Around 45 BF the standing lease of the dragons is not renewed, the return of what the Republic holds is refused, the killing follows, the Dragon Riders are disbanded and the Eyrie of Arvel is sealed."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: ~-45
      kind: dissolution
      depth: world
      summary: >-
        The standing lease of the dragons is not renewed. On the Arcane Order's counsel the Republic tells the dragons the term is ended and refuses the return of what it holds of theirs. The killing follows: many dragons die and some escape. The Dragon Riders are disbanded, the Eyrie of Arvel is sealed, and the records of the terms are suppressed rather than the records of the war. The hold is still in force, the survivors and the ancestor pool have not forgotten, and what the Republic took has never been given back.
      standing: single-source
      where:
        locus: [place-vylariargn]
        reach:
          - place: place-midhalnrgn
            how: >-
              no dragon has been seen in these provinces since, and the sealed galleries under the citadel hill are rooms sized for men and a chest
            knowledge: unlinked
          - place: place-helionis
            how: >-
              the academies conclude from the same evidence that there were never any dragons, and teach it
            knowledge: misattributed
            attributedTo: lore-helionscnq
          - place: place-aureldirgn
            how: >-
              the countryside settles on great beasts under saddle and leaves the one fact everybody agrees on unexplained
            knowledge: misattributed
            attributedTo: lore-helionscnq
      who:
        - {ref: affiliation-vylarinmpr, role: actor}
        - {ref: affiliation-ordoarcanis, role: instrument}
      follows:
        - event: lore-kandrol
          how: enabled
          note: only an arcane body with a monopoly could keep what was held, and the holdings moved onto its books
        - event: lore-helionscnq#conquest
          how: ended
          note: the corps raised in that war ends here
        - event: lore-thebargain
          how: ended
          note: this is the year the term is not renewed, and it is the agreement it defaults on
      accounts:
        - by: place-helionis
          says: >-
            There were no dragons. None has been seen in western Ankaris in nearly seven centuries, the mounts were never displayed in any triumph, the galleries are the wrong size, and magic failing on a battlefield is exactly what a large working does. The Riders screened a corps of turncoats working suppression, and the records are missing because there is nothing in them.
          agrees: denies
        - by: lore-aelendnppl
          says: >-
            They were drakes, and men called them dragons. Anyone who has stood near a mountain drake knows what a great beast under saddle looks like from a mile off.
          agrees: partly
        - by: affiliation-vylarinmpr
          says: >-
            The Republic did not see fit to record the manner of the Riders' departure honestly, and the chancery's own word for what was kept says egg.
          agrees: silent
          withholds: the terms, the object, and the debt still owed
        - by: affiliation-ordoarcanis
          says: >-
            Nothing. The binding of a soul stands at the head of its prohibited list, and it has never explained why it is so particular.
          agrees: silent
      unresolved:
        - where the mounts were housed, the galleries under Arvel being rooms for men and a chest
        - whether the ancestor pool will still receive what is held, after nearly ten centuries out of it
        - where the one binding went that the Therona's count came up short of
---

The account that follows holds that the dragons were real, and the question it answers is not what they were but _what the [Vilérian Republic]{.name data-type="affiliation/polity"} had of theirs_. Dragons are mortal, material and sapient, the destabilization of magic is a property of
theirs and not a Vilérian invention, and the Republic and the dragons reached some kind of agreement.
What is not recorded anywhere is the _terms_.

A dragon cannot be threatened with its body. It can be threatened with its dead. In the early years of
[[lore-helionscnq|the Helionite war]] a mage-warlord killed dragons and, at the transit, took their
souls; the Republic took his workshop (see [[lore-dragondead|the Dragon Dead at Theradon]]) when it took his city, and found the jars. What it offered was
the one thing only it could offer—the return of the bound to the pool—and the dragons' price for
that was the war.

The [[lore-thebargain|Republic's terms]] were not "when the war ends" but a _term of years, renewed_. That is why the
[Dragon Riders]{.name data-type="affiliation"} were a standing corps for nearly three centuries rather than a wartime expedient, and why a
Republican magistrate renewed a standing appropriation every year for the keeping of a thing his
docket named only by a number, under a cover-description the chancery invented so that nobody would
query the line.

Then the term was not renewed, the return was refused, and the killing followed. So the betrayal is a
_default_ rather than an ambush—and the reason the missing records are the terms and not the war
is that what was suppressed is the evidence of a debt still owed and an object still held.

Two other readings stand over the same silence, and each is held in earnest: the Helionite academies hold that there were no dragons, and the [[lore-aelendnppl|Áelendan peoples]] hold that the mounts were drakes that men called dragons.

The dragons who survived went far from the west, and they have kept the debt ever since ([[lore-flkdragon|Dragon Folk]]). The eldest of those known by name, [[being-chumelshaqal|Ch'umel Sh'aqal]], flew in the war and came south after the refusal.
