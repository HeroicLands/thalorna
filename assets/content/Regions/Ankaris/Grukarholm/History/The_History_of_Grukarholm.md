---
shortcode: hstrygrkrhlm
name: {full: The History of Grukarholm, en: [History of Grukarholm, The Story of the Nests]}
type: lore
subType: history
description: "The history of the Grukar nests between Skathwald and the Velanthian rivers as their neighbors record it: the burning of the nest at Grimak, the one tribe's horde that burned Targud's east, and the nests that bud, grow, fail and die with no record kept by anyone."
tags: [history, grukarholm]
data:
  culture: grukarclt
  packFolder: grukarholm
  events:
    - id: nestatgrimak
      when: ~532
      until: ~536
      kind: catastrophe
      depth: region
      sources:
        - place-grkrhlmrgn
        - place-grimak
        - place-skathwald
        - lore-grukarfolk
        - lore-grimakburning
      summary: >-
        A tribe that has outgrown its ground wakes a nest in a marsh thicket among the Varokh villages of Skathwald, takes three villages in a winter and is burned out with its spawner four winters later. The thicket stays empty of sound and of nests until a new tribe buds at its edge.
      standing: attested
      names: [{name: the Grimak nest, by: lore-varokhiclt}]
      where:
        locus: [place-grimak]
        reach:
          - place: place-skathwald
            how: the villages learn that a common muster can burn a nest, and learn what it costs
            knowledge: named
      who: [{ref: lore-grukarfolk, role: actor}, {ref: affiliation-vrystwldtrbs, role: victim}]
      accounts: []
      unresolved:
        - whether the tribe budding at the thicket's edge was drawn by the place or found unclaimed ground
    - id: marshhorde
      when: 604
      until: 614
      kind: war
      depth: region
      sources:
        - place-grkrhlmrgn
        - place-skathengrund
        - place-targud
        - lore-grukarfolk
        - lore-burningeast
      summary: >-
        One tribe of the marsh country raises a horde of Uk in thousands and drives it at the farms of Targud's east for ten summers. No other tribe joins it. The horde spends itself in its own quarrels, and the nests of Grukarholm return to the scattered fighting that holds the country's numbers down.
      standing: attested
      names: [{name: the horde, by: affiliation-kingdmtrgd}]
      where:
        locus: [place-grkrhlmrgn]
        reach:
          - place: place-targud
            how: the eastern districts burn and the farms draw back from the river
            knowledge: named
      who: [{ref: lore-grukarfolk, role: actor}, {ref: affiliation-kingdmtrgd, role: victim}]
      accounts: []
      unresolved:
        - "which nest raised the horde, since the Targudi watch never saw the tribe's home ground and the Grukar keep no records"
---

The Grukar keep no records, and Grukarholm has no kings, wars of its own or founding. The country's history is what its neighbors suffered and wrote down: the Varokh villages of Skathwald on the west and the watch of Targud on the north, and the layers under it are the nests themselves: each a tribe around one spawner, each beginning when a faction carries a spawner out of its parent's reach, and each ending when its ground fails or a muster comes. No nest outlives a few lifetimes of the people who watch it, and the oldest hunter of the margin cannot say which nest stood where his grandfather trapped.

## Two Disasters

Two events in the country reached the people who write things down.

**The nest at Grimak.** The Varokh of Skathwald keep this account. About 452 AF a tribe budded into the Skathwald forest while the famine of the Three Winters had emptied it of watchers, and took three Varokh villages in one winter. About 456 the villages mustered together for the first time and burned the nest with its spawner in it. What the burning left is a silent thicket and a mound with nobody in it ([[lore-grimakburning|The Burning at Grimak]], [[place-grimak|Grimak]]).

**The horde.** The watch of Targud keeps this account, and calls the thing a horde. From 524 to 534 one tribe from the marsh country, a Sha planning and a Hushk leading, raised a horde of Uk and burned the east of Targud, until the horde broke up in its own quarrels. Which nest raised it is not known; that a single tribe raised it is ([[lore-burningeast|The Burning of the East]]).

## The Layers Under Them

Between and around the two disasters the nests go on as they always have. A tribe that outgrows its range buds a new nest at the edge of unclaimed land, as the budding tribe at [[place-thraholt|Thraholt]] has. A tribe whose ground fails shrinks and dies on it, or goes silent, as [[place-volkobor|Volkobor]] has. A tribe that finds a defensible place keeps it, as [[place-dorgenstein|Dorgenstein]] keeps its split tor, and [[place-dunkelwern|Dunkelwern]] keeps its lake. The nests above [[place-zvekbregad|Zvek Bregad]] at [[place-lervobor|Lervobor]] send their canoes down the rivers each summer, and nobody at the forts can say which nest sent the last.

Because the tribes fight one another, the region's numbers hold near the fifty thousand its land feeds, and no tribe has combined with another ([[place-grkrhlmrgn|Grukarholm Region]]). Neither disaster breaks that rule. At Grimak one tribe grew where nobody watched it, and at Targud one tribe put a whole larder into soldiers and held its horde together for ten summers.

## What It Leaves Today {#what-it-left}

- **Grimak and Mahnhrum.** A blood-field in Skathwald and an empty mound in Mahnreth.
- **Targud's fort-rotation.** The frontier arrangement of the kingdom that the horde burned.
- **A map of nests that is always out of date.** Every list of nests is a list of nests as they stood when a hunter last saw them.

## See Also {#see-also}

[[place-grkrhlmrgn|Grukarholm Region]]
: the country of the nests

[[lore-grimakburning|The Burning at Grimak]]
: the waking, the burning and the empty mound

[[lore-burningeast|The Burning of the East]]
: the horde and the three days at the ford

[[lore-grukarfolk|Grukar Folk]]
: spawners, castes and how a tribe buds
