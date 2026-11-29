---
shortcode: kermandar130
name: {full: Kermandar 130}
type: vehicle
description: "The Vilérian Empire's war galley with a ram, a mortise-and-tenon hull 130 feet long with three banks of oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vylarianclt
  family: Kermandar
  size: 130
  locomotion: [floating]
  role: [military]
  length: 130
  width: 20
  hullDepth: 8
  capacity: 1664
  crew: 17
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
      crew: 208
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.21, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.7, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.04, distance: 30, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - smooth flush planking
      - bronze ram at the waterline
      - outriggers carrying the top bank of oars
      - three banks of oars
      - two square sails
      - two steering oars at the quarters
sohl: {system: {}}
---

# Appearance {#appearance}

A long, narrow hull of smooth planking with a bronze ram at the waterline. Outriggers carry the top bank of three banks of oars, and two square sails stand on short masts. The hull is 130 feet long.

# Dossier {#dossier}

The **Kermandar** is the war galley with a ram of the [[affiliation-vylarinmpr|Vilérian Empire]]. The name is [[skill-vylarilng|Vilari]]: _kerm-_, from _kermathen_, to break, and _-andar_, the ending of the present participle. Together they mean the breaker, said kehr-MAHN-dar.

## The Vessel

It forms the main line of the fleet. Three banks of oars drive it, the top bank set on outriggers, and a bronze ram rides at the waterline. It fights by ramming an enemy hull and by shearing away its oars. It is a poor sailer, and its masts are often left ashore before a battle.

Vilérian yards raise the shell before the frame, locking each plank to the next with mortise-and-tenon joints ([[doc-vesseltradtn|Seafaring Traditions]]). The empire's shipyards and naval bases lie in [[place-salkhalon|Salkalon]], the coastal province on the [[place-vylarianse|Vilérian Sea]]. A galley fleet is costly to keep in commission ([[doc-vesselwar|Merchant Ships in War]]).

## Statistics

| Measure        | Value                               |
| -------------- | ----------------------------------- |
| Length         | 130 feet                            |
| Beam           | 20 feet                             |
| Hull depth     | 8 feet, keel to main deck           |
| Burthen        | 208 tuns, which is 1,664 seams      |
| Rig            | two square-rigged masts             |
| Sailing grade  | D                                   |
| Oar grade      | A                                   |
| Operating crew | 17                                  |
| Oarsmen        | 208 on three banks (multiplier 1.6) |
| Build time     | 19,717 man-days                     |
| Cost           | 118,300 Pence                       |

The operating crew steers, commands and works the sails; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, water, stores and marines fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Kermandar rolls on the grade D table for a square rig in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (1%), 20 leagues (10%), 30 leagues (36%), 40 leagues (31%) or 50 leagues (7%), an average of 28.8 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade A oar table: no progress on 5% of days, otherwise 10 leagues (21%), 20 leagues (70%) or 30 leagues (4%), an average of 17.3 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 130-foot hull. The other sizes are [[vehicle-kermandar100|Kermandar 100]] and [[vehicle-kermandar115|Kermandar 115]].
