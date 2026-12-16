---
shortcode: dragondead
name: {full: The Dragon Dead at Theradon, en: [The Taking of the Workshop]}
type: lore
subType: history
description: "In 330 BF the Vilérian Republic takes Theradon and its mage-warlord's workshop, and carries away what is in it: the dead of dragons, bound and kept in jars, and the only thing in the world a dragon can be threatened with."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: -330
      kind: discovery
      depth: world
      sources: [place-theradon2]
      summary: >-
        A Helionite mage-warlord of Theradon kills dragons and, at the transit of death, takes their souls and binds them into sealed jars. The Republic takes Theradon in the war's early years, takes his workshop with it, and carries the jars away. A mage can catch a dragon's soul at death. While the soul remains captive, it cannot join the other dead dragons in the ancestor pool, the gathering of dead dragons in the spirit realm that the dragons call their council and their memory together. The Republic promised to return the captive souls to the pool if the dragons fought for it. At each yearly renewal it released a share of the souls bound in the jars. It still holds the remaining souls in their jars.
      standing: single-source
      where:
        locus: [place-theradon2]
        reach:
          - place: place-helionis
            how: >-
              a city-state loses its own mage-warlord, his journeymen and everything in his workshop in a single season, and what was carried out of it appears in no account the academies keep
            knowledge: unlinked
          - place: place-midhalnrgn
            how: >-
              dragons appear over Republican armies within the year, and no record anywhere states what was given for them
            knowledge: unlinked
      who: [{ref: affiliation-vylarinmpr, role: actor}, {ref: affiliation-theradon, role: victim}]
      follows:
        - event: lore-helionscnq#conquest
          how: enabled
          note: the war is what puts a Republican magistrate inside a Helionite workshop
      accounts:
        - by: affiliation-vylarinmpr
          says: >-
            Theradon fell early and its sorcerers were a menace to their own side. What the Republic recovered from the city is a matter for the war ministry.
          agrees: partly
          withholds: what was recovered, and what was done with it
        - by: place-helionis
          says: >-
            The mage-warlords were the city-states' own doing and their own shame, and the Republic's account of the war is written by the side that won it.
          agrees: partly
        - by: affiliation-ordoarcanis
          says: >-
            Nothing. The binding of a soul stands at the head of its prohibited list, and it has never explained why it is so particular.
          agrees: silent
      unresolved:
        - how many were taken, which no surviving inventory states
        - whether a soul bound this long can still be received by the pool it belongs in
        - what else came out of the workshop, and where the rest of that work went
        - what became of the workshop's journeymen, whom no list of the war's dead names
---

Dragons are mortal. They are not gods and not spirits: they are creatures of the material plane with
real bodies, long lives and souls of vast scale, and when they die their souls transit to the spirit
realm like anybody else's. There a dead dragon's soul joins the dragon ancestor pool: the gathering of dead dragons in the spirit realm, which the dragons call their council and their memory together ([[lore-flkdragon|Dragon Folk]]). The passage from the body to the spirit realm, the transit of death, is the most dangerous moment in a soul's existence. A soul pulled back out of it and bound to an object cannot reach the pool.

A mage can catch a dragon's soul at the transit of death. While the soul remains captive, it cannot join the other dead dragons. The Republic promised to return the captive souls to the pool if the dragons fought for it.

During the early years of [[lore-helionscnq|the Conquest of Helionis]], a mage-warlord of
[[place-theradon2|Theradon]] killed dragons, took their souls at the transit of death and bound them into jars. The [Vilérian Republic]{.name data-type="affiliation/polity"} took his city in 330 BF, took his
workshop with it, and found the jars. They are bronze, lead-sealed, lettered in Helonik with an inventory
number and nothing else.

Theradon is an inland town of terraced marble and old libraries, and it fell early. Nothing about the
way it fell is remarkable, which is a large part of why nobody has ever looked closely at what left
it. What the Republic carried out of that workshop is the reason the rest of the war went the way it
did. The Republic offered to return the bound souls to the pool if the dragons fought its war ([[lore-thebargain|the Bargain]]). At each yearly renewal it released a share of the souls bound in the jars. It still holds the remaining souls in their jars.

## See Also {#see-also}

[[lore-thebargain|The Bargain]]
: what the Republic offered for the dragons' help in the war

[[lore-ridersdisb|The Lease Refused]]
: the refusal of the return

[[lore-flkdragon|Dragon Folk]]
: the dragons as a people, and why the hour of death is their danger
