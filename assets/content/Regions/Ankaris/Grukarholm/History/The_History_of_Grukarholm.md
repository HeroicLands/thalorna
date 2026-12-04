---
shortcode: hstrygrkrhlm
name: {full: The History of Grukarholm, en: [History of Grukarholm, The Story of the Nests]}
type: lore
subType: history
description: "A Game Master's reading history of the Grukar nests between Skathwald and the Velanthian rivers, gathering the burning of the nest at Grimak and the horde that burned Targud's east, and what neither left behind: nests that bud, grow, fail and die with no record kept by anyone."
tags: [history, grukarholm]
data:
  culture: grukarclt
  packFolder: grukarholm
  events:
    - id: nest-at-grimak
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
      names: [{name: the Grimak nest, by: lore-grukarclt}]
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
    - id: marsh-horde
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
        A tribe of the marsh country raises a horde of Uk in thousands and drives it at the farms of Targud's east for ten summers. The horde spends itself in its own quarrels, and the nests of Grukarholm return to the scattered fighting that holds the country's numbers down.
      standing: attested
      names: [{name: the marsh horde, by: lore-grukarclt}]
      where:
        locus: [place-grkrhlmrgn]
        reach:
          - place: place-targud
            how: the eastern districts burn and the farms draw back from the river
            knowledge: named
      who: [{ref: lore-grukarfolk, role: actor}, {ref: affiliation-kingdmtrgd, role: victim}]
      accounts: []
      unresolved: ["which nest raised the horde, since no Grukar record names one"]
---

The Grukar keep no records, and Grukarholm has no kings, wars of its own or founding. The country's history is what its neighbors suffered and wrote down, and the layers under it are the nests themselves: each a tribe around one spawner, each beginning when a faction carries a spawner out of its parent's reach, and each ending when its ground fails or a muster comes. No nest outlives a few lifetimes of the people who watch it, and the oldest hunter of the margin cannot say which nest stood where his grandfather trapped.

## Two Disasters

Two events in the country reached the people who write things down.

**The nest at Grimak.** About 532 AF a tribe budded into the Skathwald forest while the famine of the Three Winters had emptied it of watchers, and took three Varokh villages in one winter. In 536 the villages mustered together for the first time and burned the nest with its spawner in it. What the burning left is a silent thicket and a mound with nobody in it ([[lore-grimakburning|The Burning at Grimak]], [[place-grimak|Grimak]]).

**The horde.** From 604 to 614 a tribe from the marsh country raised a horde of Uk and burned the east of Targud, until the horde broke up in its own quarrels. The nests that raised it are not known ([[lore-burningeast|The Burning of the East]]).

## The Layers Under Them

Between and around the two disasters the nests go on as they always have. A tribe that outgrows its range buds a new nest at the edge of unclaimed land, as the budding tribe at [[place-thraholt|Thraholt]] has. A tribe whose ground fails shrinks and dies on it, as [[place-skathak|Skathak]] is doing, or goes silent, as [[place-volkobor|Volkobor]] has. A tribe that finds a defensible place keeps it, as [[place-dorgenstein|Dorgenstein]] keeps its split tor, and [[place-dunkelwern|Dunkelwern]] keeps its lake. The nests above [[place-zvekbregad|Zvek Bregad]] at [[place-lervobor|Lervobor]] send their canoes down the rivers each summer, and nobody at the forts can say which nest sent the last.

Because the tribes fight one another, the region's numbers hold near the fifty thousand its land feeds and the tribes seldom combine ([[place-grkrhlmrgn|Grukarholm Region]]). The two disasters are the exceptions. One tribe grew unwatched, and one horde held together for ten summers.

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
