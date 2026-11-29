---
shortcode: delandar75
name: {full: Delandar 75}
type: vehicle
description: "The Vilérian Empire's general merchantman, a mortise-and-tenon hull 75 feet long under two square sails."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vylarianclt
  family: Delandar
  size: 75
  locomotion: [floating]
  role: [merchant]
  length: 75
  width: 23
  hullDepth: 10
  capacity: 1384
  crew: 12
  construction: {methods: [mortise-and-tenon], complexity: 6}
  buildTime: 5625
  cost: 33750
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.1, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.11, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.38, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.33, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.07, distance: 50, distUnit: leagues, timeUnit: day}
  appearance:
    form: round_hull
    material: wood
    extra_features:
      - smooth flush planking
      - large square mainsail
      - small square foresail raked forward
      - two steering oars at the quarters
sohl: {system: {}}
---

# Appearance {#appearance}

A broad, round-bellied hull of smooth planking with a large square mainsail, a small square foresail raked forward and two steering oars hanging from the quarters. The hull is 75 feet long.

# Dossier {#dossier}

The **Delandar** is the general merchantman of the [[affiliation-vylarinmpr|Vilérian Empire]]. The name is [[skill-vylarilng|Vilari]]: _del-_, from _delathen_, to trade, and _-andar_, the ending of the present participle. Together they mean the trader, said deh-LAHN-dar.

## The Vessel

It has the same rig and the same build as the grain ship, the [[vehicle-amrandar80|Amrandar]], at a smaller size. It carries wine, oil and fish sauce in jars on every route of the [[place-vylarianse|Vilérian Sea]], along the coast and across open water. The navy takes hulls of this kind into service only to carry soldiers and stores ([[doc-vesseltradtn|Seafaring Traditions]]), refitted as [[doc-vesselwar|Merchant Ships in War]] sets out.

Vilérian yards raise the shell before the frame, locking each plank to the next with mortise-and-tenon joints ([[doc-vesseltradtn|Seafaring Traditions]]). The empire's shipyards and naval bases lie in [[place-salkhalon|Salkalon]], the coastal province on the sea.

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 75 feet                        |
| Beam           | 23 feet                        |
| Hull depth     | 10 feet, keel to main deck     |
| Burthen        | 173 tuns, which is 1,384 seams |
| Rig            | two square-rigged masts        |
| Sailing grade  | C                              |
| Oar grade      | none                           |
| Operating crew | 12                             |
| Build time     | 5,625 man-days                 |
| Cost           | 33,750 Pence                   |

The operating crew steers, commands and works the sails. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers a hull takes aboard is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Delandar rolls on the grade C table for a square rig in [[doc-seatravel|Travel at Sea]]. On 10% of days it makes no useful progress, and the other days end at 10 leagues (1%), 20 leagues (11%), 30 leagues (38%), 40 leagues (33%) or 50 leagues (7%), an average of 30.4 leagues. It has no oar table. A league is 3 nautical miles. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 75-foot hull. The other sizes are [[vehicle-delandar45|Delandar 45]], [[vehicle-delandar55|Delandar 55]] and [[vehicle-delandar65|Delandar 65]].
