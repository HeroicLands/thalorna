---
shortcode: makhalar130
name: {full: Makhalar 130}
type: vehicle
description: "The Khelathi battle galley, a heavy hull 130 feet long with one square sail and a bank of oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: khelathiclt
  family: Makhalar
  size: 130
  locomotion: [floating]
  role: [military]
  length: 130
  width: 22
  hullDepth: 8
  capacity: 1832
  crew: 15
  construction: {methods: [mortise-and-tenon], complexity: 7}
  buildTime: 19717
  cost: 118300
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.15, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.1, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.36, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.31, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.07, distance: 50, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 143
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 30, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - heavy hull with greater beam than a Vilérian galley
      - single square sail
      - bank of oars
      - deck given over to archers
sohl: {system: {}}
---

# Appearance {#appearance}

A heavy galley, broader in the beam than a Vilérian one, with one square sail and a bank of oars, and a deck given over to archers. The hull is 130 feet long.

# Dossier {#dossier}

The **Makhalar** is the battle galley of the navy of the [[affiliation-empireakhlth|Empire of Au'Khelathu]]. The name is [[skill-khelathlng|Khelathi]]: _makhal_, to fight, and _-ar_, one who does the thing, so the fighter. It is said mah-KHAH-lar.

## The Vessel

Khelathi shipwrights favor a greater beam and a heavier hull than the [[lore-vylarianclt|Vilérian]] yards do. The Makhalar carries more archers than a Vilérian galley and fights at a distance, thinning the enemy's deck before the hulls meet, rather than relying mainly on the ram ([[doc-vesseltradtn|Seafaring Traditions]]). It is the main warship of the navy that holds the mouths of the delta and the southern shore. The [[vehicle-thazmakhalar150|Thazmakhalar]] is the great twin-hulled fighter built on the same lines.

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 130 feet                       |
| Beam           | 22 feet                        |
| Hull depth     | 8 feet, keel to main deck      |
| Burthen        | 229 tuns, which is 1,832 seams |
| Rig            | one square-rigged mast         |
| Sailing grade  | D                              |
| Oar grade      | B                              |
| Operating crew | 15                             |
| Oarsmen        | 143 on a single bank           |
| Build time     | 19,717 man-days                |
| Cost           | 118,300 Pence                  |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, archers, water and stores fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is built mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Makhalar rolls on the grade D table for a square rig in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (1%), 20 leagues (10%), 30 leagues (36%), 40 leagues (31%) or 50 leagues (7%), an average of 28.8 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade B oar table: no progress on 5% of days, otherwise 10 leagues (47%), 20 leagues (47%) or 30 leagues (1%), an average of 14.4 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 130-foot hull. The other sizes are [[vehicle-makhalar90|Makhalar 90]] and [[vehicle-makhalar110|Makhalar 110]].
