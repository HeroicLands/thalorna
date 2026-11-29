---
shortcode: thazmakhalar180
name: {full: Thazmakhalar 180}
type: vehicle
description: "The Khelathi twin-hulled galley, two polyreme hulls 180 feet long joined by one broad fighting deck."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: khelathiclt
  family: Thazmakhalar
  size: 180
  locomotion: [floating]
  role: [military]
  length: 180
  width: 40
  hullDepth: 6
  capacity: 2416
  crew: 22
  construction: {methods: [mortise-and-tenon], complexity: 8}
  buildTime: 43200
  cost: 259200
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.25, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.04, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.23, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.34, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.13, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 50, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 441
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.8, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.15, distance: 20, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - two joined hulls
      - broad fighting deck with towers and catapults
      - two square-rigged masts
      - long oars worked several men to each along both hulls
sohl: {system: {}}
---

# Appearance {#appearance}

Two long hulls joined by a broad fighting deck that carries towers and catapults, 40 feet wide overall. Each hull has a mast with a square sail and a bank of long oars along its side, several men to each oar. Each hull is 180 feet long.

# Dossier {#dossier}

The **Thazmakhalar** is the great twin-hulled galley of the navy of the [[affiliation-empireakhlth|Empire of Au'Khelathu]]. The name is [[skill-khelathlng|Khelathi]]: _thaz_, great, and [[vehicle-makhalar90|_makhalar_]], the fighter, so the great fighter. It is said thahz-mah-KHAH-lar.

## The Vessel

Two polyreme hulls, several men to each oar, are joined by a broad fighting deck that carries towers, catapults and hundreds of marines. The ship is barely seaworthy outside calm summer conditions, and the navy keeps it near home in any other season ([[doc-vesseltradtn|Seafaring Traditions]]). It is as much a statement of the empire's power as a warship: the [[lore-garauu|Gar-Au]]'s court builds it so that the [[affiliation-vylarinmpr|Vilérian Empire]] does not field the larger ship.

## Statistics

| Measure        | Value                                                  |
| -------------- | ------------------------------------------------------ |
| Length         | 180 feet, each hull                                    |
| Beam           | 40 feet overall, 14 feet each hull                     |
| Hull depth     | 6 feet, keel to main deck                              |
| Burthen        | 302 tuns for both hulls, which is 2,416 seams          |
| Rig            | two square-rigged masts                                |
| Sailing grade  | E                                                      |
| Oar grade      | D                                                      |
| Operating crew | 22                                                     |
| Oarsmen        | 441, both hulls together, at the polyreme rate (×1.75) |
| Build time     | 43,200 man-days                                        |
| Cost           | 259,200 Pence                                          |

The operating crew steers, commands and works the sails; the oarsmen are counted separately, and the oarsmen of one hull are worked out from that hull's own beam and then doubled ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen is worked out for one hull and doubled ([[doc-vesselhulls|Vessel Dimensions and Burthen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, marines, water and stores fill the hulls. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is built mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Thazmakhalar rolls on the grade E table for a square rig in [[doc-seatravel|Travel at Sea]]. On 25% of days it makes no useful progress, and the other days end at 10 leagues (4%), 20 leagues (23%), 30 leagues (34%), 40 leagues (13%) or 50 leagues (1%), an average of 20.9 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade D oar table: no progress on 5% of days, otherwise 10 leagues (80%) or 20 leagues (15%), an average of 11.0 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the twin-hulled ship with hulls 180 feet long. The other sizes are [[vehicle-thazmakhalar150|Thazmakhalar 150]] and [[vehicle-thazmakhalar210|Thazmakhalar 210]].
