---
shortcode: basinbldrs
name: {full: The Basin Builders, en: [The Lake People]}
type: lore
subType: history
description: "A people of canals, stepped mounds and sealed jars who farmed the shores of a great lake in the heart of the Khazrin from before 2600 BF until the water failed, around 1700 BF, and left behind a salt flat, a few wells and their dead."
tags: [history]
data:
  packFolder: settinglore
  events:
    - id: founding
      when: ~-2600
      kind: founding
      depth: region
      sources: [place-khzryndsrtrgn, place-ewod, place-qelod, place-osikor]
      summary: >-
        By this time a people have cut canals across the basin, raised stepped mounds of baked brick along the shore of a great lake and dug stair-wells far deeper than anything the steppe digs now. They leave no name for themselves and no writing anyone has read, and their dead lie in a ravine in the stone uplands to the south.
      standing: reconstructed
      where:
        locus: [place-ewod]
        reach:
          - place: place-qelod
            how: >-
              the greatest of the stair-wells is cut, to a water table far below the lake
            knowledge: unlinked
          - place: place-osikor
            how: >-
              the rulers are laid in the ravine burial ground in the Diqraqor, south of the basin
            knowledge: unlinked
      accounts:
        - by: place-khzryndsrtrgn
          says: >-
            The tribes call them the Basin Builders and say no more, because the builders left nothing a tribe could claim as its own.
          agrees: partly
      unresolved:
        - what the builders called themselves, or the lake
        - why the wells were cut to a water table far below a lake that already gave water
    - id: catastrophe
      when: ~-2200
      until: ~-1700
      kind: catastrophe
      depth: region
      sources: [place-khzryndsrtrgn, place-ewod, place-qelod]
      summary: >-
        The lake falls over some five centuries until the basin is the sand it is now, and the people fall with it. The tribes hold that the water drained down the wells into the underworld and will return when the last of the builders' blood is paid for.
      standing: reconstructed
      where:
        locus: [place-ewod]
        reach:
          - place: place-hskrrgn
            how: >-
              the tribes of the sand country draw from the builders' deep wells and treat the sand of the basin as the builders' own
            knowledge: unlinked
      accounts:
        - by: place-khzryndsrtrgn
          says: >-
            The lake did not dry, it drained. The wells took it.
          agrees: silent
      unresolved: [whether the lake failed first or the people did]
---

The center of the [[place-khzryndsrtrgn|Khazrin]] is a basin, and for a span of centuries it held a lake. The people who lived on its shores left no name for themselves, no writing anyone has read and no tale a living people tells as its own, so the tribes who cross the sand now call them the Basin Builders and leave it there. What they built is the evidence: canal banks that run straight for miles before the sand covers them, stepped mounds of baked brick along a shoreline that is now a dry white edge, and wells cut so deep that nothing the tribes dig today comes near them.

## When

Their canals and mounds are already old by 2600 BF. That is a century before the oldest document the [Bureau of Records]{.name data-type="affiliation/governmental"} in [[affiliation-tantsouempr|Tantsou]] can date, which opens around 2500 BF and names no people and no country west of the mountains, so no archive holds a word about them. The lake fell over some five centuries, from about 2200 BF to about 1700 BF, and the people fell with it. By 1500 BF, the year the [[lore-khazrynclt|Tellumi]] count as their first, the basin was the sand it is today. The span runs from before 2600 BF to about 1700 BF, and every date in it is an estimate from brick, salt layers and the depth of the wells.

## What Is Left

Four things survive, and each is a place a party can walk to:

- **The shoreline.** [[place-ewod|Evod]], the dry salt lake, is the lake bed itself, with the mounds standing along its edge.
- **The deep wells.** [[place-qelod|Kelod]] is the greatest of the stair-wells, and there are lesser ones along the old canal lines that the tribes of the [[place-hskrrgn|Ghoshiqor]] still draw from and refuse to explain.
- **The highland tombs.** [[place-osikor|Oshiqor]] is the ravine burial ground in the Diqraqor, the stone uplands south of the sands, where their rulers lay.
- **The sand.** Every dune field of the central waste may cover a buried street or field-wall, and the tribes treat the sand of the basin as the builders' own.

## What the Tribes Say

The tribes agree on one thing, that the lake did not dry but drained. The water went down the wells into the underworld, taking the builders' prayers with it, and the tribes expect it back the day the last of the builders' blood is paid for. Where that debt stands is a matter on which no two tribes agree, and a well that gives sweet water in a year of drought is read as the debt coming due.

## Where It Stands

Nobody knows what the builders called the lake, how many they were, or why the dead lie so far from the water. The question the tribes and the scholars share is the plainest: the wells were cut to reach a water table that stood hundreds of feet below the lake itself, and a people with a lake to draw on had no reason to dig them. No one has explained that, and the [[affiliation-rwlstrb|Uruvolur]], who have walked the basin longer than any, give the same answer each time they are asked, which is to name a price.

## See Also {#see-also}

[[place-ewod|Evod]]
: the dry lake bed and its mounds

[[place-qelod|Kelod]]
: the greatest of the stair-wells

[[place-osikor|Oshiqor]]
: the ravine tombs of the rulers

[[lore-waterunder|The Buried Water]]
: the Oroqidur song of the lake people
