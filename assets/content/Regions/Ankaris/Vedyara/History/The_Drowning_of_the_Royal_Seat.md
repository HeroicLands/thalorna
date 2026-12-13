---
shortcode: drwnngseat
name: {full: The Drowning of the Royal Seat}
type: lore
subType: history
description: "About six hundred years ago the Mahanodi moved its channel below Rajepur and drowned a town that had been a royal seat of the dissolved kingdom, the one of the river's four recorded moves everybody names."
tags: [history, vedyara]
data:
  culture: vedyariclt
  packFolder: vedyara
  events:
    - when: ~40
      kind: catastrophe
      depth: region
      sources: [place-drownedcptl, place-mahanodi, place-rajavalilib]
      summary: >-
        The Mahanodi changes its channel in the reach below Rajepur, by miles, and drowns a town that was a royal seat of the Kingdom of Mahanodi and has been governed by a sabhra since the dissolution. It is one of four moves of the river within written record, and the one everybody names.
      standing: single-source
      where:
        locus: [place-drownedcptl]
        reach:
          - place: place-mahanodi
            how: >-
              nobody builds on the flood-plain proper, and the villages of the central plain sit on old levees and on mounds raised over generations
            knowledge: named
          - place: place-rajepurjnpd
            how: >-
              the fishermen of the reach foul their nets on the masonry and do not set a net twice in one place
            knowledge: named
      who: [{ref: affiliation-rajeprjnpd, role: victim}]
      follows:
        - event: lore-mhndkngdm#dissolution
          how: enabled
          note: the town was the kingdom's before it was the janpoda's, and its royal buildings are what make the hazard
      accounts:
        - by: place-rajavalilib
          says: The archive names the place and gives the year of the move.
          agrees: full
        - by: affiliation-rajeprjnpd
          says: >-
            A royal capital, drowned. The kingly name stuck because the buildings in the river are the royal ones and a drowned palace is a better story than a drowned market.
          agrees: partly
      unresolved:
        - the extent of the town, which no plan records and which is guessed from where the nets catch
---

The fishermen of the reach below [[place-rajepur|Rajepur]] give a newcomer one rule before anything else: never set a net twice in the same place. Under [[place-mahanodi|the Mahanodi]] there is a town, and its masonry has been tearing nets for six hundred years.

[The Drowning of the Royal Seat]{.name ref=lore-drwnngseat lang=en} is the one of the river's moves everybody names. The Mahanodi has changed its course four times within written record, each time by miles, leaving towns high and dry and drowning others that were nowhere near it the year before. About six hundred years ago, around 40 AF, it moved through the reach below Rajepur and took a town that had been a royal seat of [[lore-mhndkngdm|the Kingdom of Mahanodi]].

By then the kingdom had been gone for some two hundred and eighty years, and the town the river drowned was governed by a sabhra like every other place in the [[affiliation-rajeprjnpd|Rajepur Janpoda]]. The kingly name stuck anyway. The buildings that make the hazard are the royal ones, and a drowned palace is a better story than a drowned market, so the place is [[place-drownedcptl|the Drowned Capital]] to everyone on the river.

The janpoda's archive, kept in [[place-rajavalilib|the Rajavali Library]] since the dissolution, names the place and gives the year of the move, and the Memory-Keeper's recitation names the town among the kingdom's works. Neither carries a plan of it, so what lies down there is guessed from where the nets catch. Nothing has been raised from it. The water is deep and the current fast in the wet season, and the fishermen treat the site as a hazard and not as an opportunity.

What the river taught the plain is visible all along it. Nobody builds on the flood-plain proper; the villages sit on the old levees and on mounds raised over generations, and a village's mound is older than its temple and treated with more care.

## See Also {#see-also}

[[place-drownedcptl|The Drowned Capital]]
: the site under the river

[[place-mahanodi|The Mahanodi]]
: the river that moved

[[lore-mhndkngdm|The Kingdom of Mahanodi]]
: the kingdom whose seat it was
