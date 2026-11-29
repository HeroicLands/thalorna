---
shortcode: bhornoka46
name: {full: Bhornoka 46}
type: vehicle
description: "The Vedyari river barge, a beamy shallow hull 46 feet long under one square sail, with long sweeps."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vedyariclt
  family: Bhornoka
  size: 46
  locomotion: [floating]
  role: [merchant]
  length: 46
  width: 15
  hullDepth: 3.8
  capacity: 208
  crew: 7
  construction: {methods: [carvel], complexity: 3}
  buildTime: 1058
  cost: 6348
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.15, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.15, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.39, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.26, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.04, distance: 50, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 35
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.8, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.15, distance: 20, distUnit: leagues, timeUnit: day}
  appearance:
    form: flat_bottomed_hull
    material: wood
    extra_features: [beamy shallow hull, one square sail, long sweeps along the sides, tow-lines]
sohl: {system: {}}
---

# Appearance {#appearance}

A beamy, shallow, flat-bottomed hull with one square sail on a single mast. Long sweeps lie along the sides and tow-lines lie coiled on the deck for the days the wind fails. The hull is 46 feet long.

# Dossier {#dossier}

The **Bhornoka** is the river barge of the [[lore-vedyariclt|Vedyari]]. The name is [[skill-vedyarlng|Vedyari]]: _bhorn-_, from _bhornu_, to carry, and _-oka_, one who does it. Together they mean the carrier, said bhor-NOH-kah.

## The Vessel

The Bhornoka is the cargo barge of the four great rivers. A square sail takes it upstream on the wind, and long sweeps or tow-lines carry it the rest of the way. It is a flat-bottomed river-boat of the kind that works the rivers and never crosses the bar ([[doc-vesseltradtn|Seafaring Traditions]]); its cargo changes hulls at the river mouths, as it does at [[place-chandrmukha|the Moon-Mouth]], because a river craft cannot cross open water.

Vedyari shipwrights tie their planks together with cord or fasten them with nails ([[doc-vesseltradtn|Seafaring Traditions]]). The Bhornoka is the nailed kind: its planks are fixed to a frame raised first and laid flush, the carvel method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## Statistics

| Measure        | Value                       |
| -------------- | --------------------------- |
| Length         | 46 feet                     |
| Beam           | 15 feet                     |
| Hull depth     | 3.8 feet, keel to main deck |
| Burthen        | 26 tuns, which is 208 seams |
| Rig            | one square-rigged mast      |
| Sailing grade  | D                           |
| Oar grade      | D                           |
| Operating crew | 7                           |
| Oarsmen        | 35                          |
| Build time     | 1,058 man-days              |
| Cost           | 6,348 Pence                 |

The operating crew steers, commands and works the sail; the oarsmen are counted separately and work the sweeps, and the sailing crew can take sweeps when the hull is rowed ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers and the load a barge takes aboard are the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is carvel, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Bhornoka rolls on the grade D table for a square-rigged ordinary hull in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (1%), 20 leagues (15%), 30 leagues (39%), 40 leagues (26%) or 50 leagues (4%), an average of 27.2 leagues. At 46 feet long and 15 feet in the beam this size is just over three times as long as its beam, so it sails as an ordinary hull while its sister sizes, at three times their beam or less, sail as bluff hulls. A league is 3 nautical miles. Under oars alone it rolls on the grade D oar table: no progress on 5% of days, otherwise 10 leagues (80%) or 20 leagues (15%), an average of 11.0 leagues. While its sail draws it rolls on the sailing table, because oars add little then. A barge on a river gets most of its movement from the current, from towing and from poling, so the tables describe it only on open water; the rule for rivers is in the River Vessels section of [[doc-seatravel|Travel at Sea]]. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 46-foot hull. The other sizes are [[vehicle-bhornoka30|Bhornoka 30]], [[vehicle-bhornoka38|Bhornoka 38]] and [[vehicle-bhornoka54|Bhornoka 54]].
