---
shortcode: satralena80
name: {full: Satralena 80}
type: vehicle
description: "The Provénzians' fast trading hull, a carvel hull 80 feet long under triangular sails."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: provenzianclt
  family: Satralena
  size: 80
  locomotion: [floating]
  role: [merchant]
  length: 80
  width: 24
  hullDepth: 12
  capacity: 1840
  crew: 17
  construction: {methods: [carvel], complexity: 7}
  buildTime: 7467
  cost: 44800
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.04, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.27, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.2, distance: 50, distUnit: leagues, timeUnit: day}
        - {prob: 0.02, distance: 60, distUnit: leagues, timeUnit: day}
  appearance:
    form: round_hull
    material: wood
    extra_features:
      - carvel planking
      - triangular sails on three masts
      - sternpost rudder
      - low sharp lines
sohl: {system: {}}
---

# Appearance {#appearance}

A slim carvel hull with smooth, flush planking and low, sharp lines. Three masts each carry a triangular sail on a long slanting spar, and a rudder hangs from the sternpost. The hull is 80 feet long.

# Dossier {#dossier}

The **Satralena** is the fast trading hull of the [[lore-provenzianclt|Provénzians]] of [[place-provenzrgn|Provénzia]]. The name is [[skill-provnzlng|Provenzal]]: _sater_, a wind, and _ralena_, a boat. Together they mean the wind-boat, said sah-trah-LEH-nah.

## The Vessel

The Satralena is the best sailer of Aureldia's seas. It points high into the wind and can claw off a lee shore that would wreck a square-rigged ship, and the swell of the ocean coast does not trouble it. It carries two masts, and the larger hulls carry three. Its hold is small for its length, so it does not carry bulk goods. Provénzian captains send it on long trading runs, use it to carry couriers and fit it out for voyages of discovery.

Aureldian yards build carvel, raising the frame first and fixing the planks flush against it, seam to seam ([[doc-vesseltradtn|Seafaring Traditions]]).

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 80 feet                        |
| Beam           | 24 feet                        |
| Hull depth     | 12 feet, keel to main deck     |
| Burthen        | 230 tuns, which is 1,840 seams |
| Rig            | three triangular-rigged masts  |
| Sailing grade  | B                              |
| Oar grade      | none                           |
| Operating crew | 17                             |
| Build time     | 7,467 man-days                 |
| Cost           | 44,800 Pence                   |

The operating crew steers, commands and works the sails. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers a hull takes aboard is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]] and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is carvel, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Satralena rolls on the grade B table for a triangular rig in [[doc-seatravel|Travel at Sea]]: every day ends at 20 leagues (4%), 30 leagues (27%), 40 leagues (47%), 50 leagues (20%) or 60 leagues (2%), an average of 38.9 leagues. A league is 3 nautical miles. It has no oar table. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 80-foot hull. The other sizes are [[vehicle-satralena50|Satralena 50]], [[vehicle-satralena60|Satralena 60]] and [[vehicle-satralena70|Satralena 70]].
