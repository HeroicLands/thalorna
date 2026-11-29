---
shortcode: amrandar140
name: {full: Amrandar 140}
type: vehicle
description: "The Vilérian Empire's grain ship, a mortise-and-tenon hull 140 feet long under two square sails."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vylarianclt
  family: Amrandar
  size: 140
  locomotion: [floating]
  role: [merchant]
  length: 140
  width: 39
  hullDepth: 18
  capacity: 7864
  crew: 18
  construction: {methods: [mortise-and-tenon], complexity: 7}
  buildTime: 22867
  cost: 137200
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
  appearance:
    form: round_hull
    material: wood
    extra_features:
      - smooth flush planking
      - swan-necked sternpost
      - deckhouse aft
      - large square mainsail
      - small square foresail raked forward
      - two steering oars at the quarters
sohl: {system: {}}
---

# Appearance {#appearance}

A huge, round-bellied hull of smooth planking, with a swan-necked sternpost and a deckhouse aft. A great square mainsail and a small square foresail raked forward drive it, and two steering oars hang from the quarters. The hull is 140 feet long.

# Dossier {#dossier}

The **Amrandar** is the grain ship of the [[affiliation-vylarinmpr|Vilérian Empire]]. The name is [[skill-vylarilng|Vilari]]: _amr-_, from _amrethen_, to bring, and _-andar_, the ending of the present participle. Together they mean the bringer, said ahm-RAHN-dar.

## The Vessel

It is the largest merchant hull the empire builds, and the grain it carries keeps the capital fed ([[doc-vesseltradtn|Seafaring Traditions]]). A great square mainsail and a small foresail raked forward drive it, and a pair of oars at the stern steer it. It is sluggish and sound, and its deckhouse aft lodges the master and its passengers; the largest hulls carry passengers by the hundred. The navy takes hulls of this kind into service only to carry soldiers and stores ([[doc-vesseltradtn|Seafaring Traditions]]), refitted as [[doc-vesselwar|Merchant Ships in War]] sets out.

Vilérian yards raise the shell before the frame, locking each plank to the next with mortise-and-tenon joints ([[doc-vesseltradtn|Seafaring Traditions]]). The method is immensely strong and costs a great deal of labor, which makes the Amrandar slow and dear to build. The empire's shipyards and naval bases lie in [[place-salkhalon|Salkalon]], the coastal province on the [[place-vylarianse|Vilérian Sea]].

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 140 feet                       |
| Beam           | 39 feet                        |
| Hull depth     | 18 feet, keel to main deck     |
| Burthen        | 983 tuns, which is 7,864 seams |
| Rig            | two square-rigged masts        |
| Sailing grade  | D                              |
| Oar grade      | none                           |
| Operating crew | 18                             |
| Build time     | 22,867 man-days                |
| Cost           | 137,200 Pence                  |

The operating crew steers, commands and works the sails. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers a hull takes aboard is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Amrandar rolls on the grade D table for a square rig in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (1%), 20 leagues (15%), 30 leagues (39%), 40 leagues (26%) or 50 leagues (4%), an average of 27.2 leagues. It has no oar table. A league is 3 nautical miles. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 140-foot hull. The other sizes are [[vehicle-amrandar80|Amrandar 80]], [[vehicle-amrandar100|Amrandar 100]] and [[vehicle-amrandar120|Amrandar 120]].
