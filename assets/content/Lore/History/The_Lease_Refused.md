---
shortcode: ridersdisb
name: {full: The Lease Refused, en: [The Disbanding of the Dragon Riders]}
type: lore
subType: history
description: "Around 45 BF the Republic does not renew its yearly agreement with the dragons and refuses to release the remaining bound dragon souls it holds; the killing follows, the Dragon Riders are disbanded and the Eyrie of Arvel is sealed."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: ~-45
      kind: dissolution
      depth: world
      summary: >-
        The Republic does not renew its standing agreement with the dragons, a term of years renewed every year. At each earlier renewal it had released a share of the souls bound in the jars taken at Theradon. On the Arcane Order's counsel it tells the dragons the term is ended and refuses to release the remaining souls and still holds their jars. The killing follows: many dragons die and some escape. The Dragon Riders are disbanded, the Eyrie of Arvel is sealed, and the yearly appropriation line that shows the debt is suppressed. The terms themselves were never written down. The jars are still held, and the surviving dragons and the dragon ancestor pool, where dead dragons gather, have not forgotten.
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
        - how many souls the jars still held when the term was not renewed
        - whether the ancestor pool will still receive what is held, after nearly ten centuries out of it
        - where the one binding went that was missing when the Arcane Magistracy counted its holdings again after the Therona of Alessa, the audit of 75 BF
---

The dragons were real. They have physical bodies. They can think and die. Their mere presence disrupts magic. The [Vilérian Republic]{.name data-type="affiliation/polity"} made an agreement with them ([[lore-thebargain|The Bargain]]), and its terms were never written down.

A dragon cannot be threatened with its body. It can be threatened with its dead. In the early years of
[[lore-helionscnq|the Helionite war]] a mage-warlord killed dragons and took their souls at the transit of death, the passage of a soul from the body to the spirit realm. He bound them into sealed jars, and the Republic took his workshop when it took his city and found the jars ([[lore-dragondead|The Dragon Dead at Theradon]]). A dragon's soul belongs in the dragon ancestor pool: the gathering of dead dragons in the spirit realm, which the dragons call their council and their memory together. A bound soul cannot reach it. The Republic offered to return the bound souls to the pool, and in exchange the dragons fought its war.

[[lore-thebargain|The agreement]] ran as a _term of years, renewed every year_, and outlasted the war. At each renewal the Republic released a share of the souls bound in the jars taken at Theradon. That is why the
[Dragon Riders]{.name data-type="affiliation"} stayed a standing corps for nearly three centuries. It is also why a
Republican magistrate renewed a standing appropriation every year for the keeping of a thing his
docket named only by a number. The chancery put a false description on the line so that nobody would
query it, and that line is the only written trace of the agreement.

Then the Republic let the term lapse and refused to release the remaining souls, and the killing followed. The Republic still holds those souls in their jars, and it still owes the dragons their release. It suppressed the yearly entries, because they are the evidence of that debt.

Others explain the missing records differently. The Helionite academies teach that there were no dragons, and the [[lore-aelendnppl|Áelendan peoples]] say the mounts were drakes that men called dragons.

The dragons who survived went far from the west, and they have remembered the debt ever since ([[lore-flkdragon|Dragon Folk]]). The eldest of those known by name, [[being-chumelshaqal|Ch'umel Sh'aqal]], flew in the war and came south after the refusal.
