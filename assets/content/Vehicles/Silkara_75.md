---
shortcode: silkara75
name: {full: Silkara 75}
type: vehicle
description: "The Vilérian Empire's light war galley, a mortise-and-tenon hull 75 feet long with two banks of oars and one square sail."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vylarianclt
  family: Silkara
  size: 75
  locomotion: [floating]
  role: [military]
  length: 75
  width: 12
  hullDepth: 4.8
  capacity: 344
  crew: 10
  construction: {methods: [mortise-and-tenon], complexity: 5}
  buildTime: 4688
  cost: 28125
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.1, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.07, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.33, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.38, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.11, distance: 50, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 60, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 56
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
      - long slim hull
      - two banks of oars
      - single square sail
      - two steering oars at the quarters
sohl: {system: {}}
---

# Appearance {#appearance}

A long, slim, low hull of smooth planking with two banks of oars, one square sail and two steering oars hanging from the quarters. The hull is 75 feet long.

# Dossier {#dossier}

The **Silkara** is the light war galley of the [[affiliation-vylarinmpr|Vilérian Empire]]. The name is [[skill-vylarilng|Vilari]]: _silkar-_, from _silkarethen_, to watch, and the feminine ending _-a_. Together they mean the watcher, said seel-KAH-rah.

## The Vessel

It is the patrol, scout and pirate-hunting ship of the imperial fleet, fast and cheap to build, and the most numerous warship in imperial service. Piracy is endemic on the [[place-vylarianse|Vilérian Sea]], and the Silkara is the hull that answers it. The empire's navy runs from light scouts of two banks to three-banked galleys with bronze rams to heavy galleys with fighting towers ([[doc-vesseltradtn|Seafaring Traditions]]).

Vilérian yards raise the shell before the frame, locking each plank to the next with mortise-and-tenon joints. The empire's shipyards and naval bases lie in [[place-salkhalon|Salkalon]], the coastal province on the sea. A galley fleet is costly to keep in commission ([[doc-vesselwar|Merchant Ships in War]]).

## Statistics

| Measure        | Value                             |
| -------------- | --------------------------------- |
| Length         | 75 feet                           |
| Beam           | 12 feet                           |
| Hull depth     | 4.8 feet, keel to main deck       |
| Burthen        | 43 tuns, which is 344 seams       |
| Rig            | one square-rigged mast            |
| Sailing grade  | C                                 |
| Oar grade      | A                                 |
| Operating crew | 10                                |
| Oarsmen        | 56 on two banks (multiplier 1.25) |
| Build time     | 4,688 man-days                    |
| Cost           | 28,125 Pence                      |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, water, stores and marines fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Silkara rolls on the grade C table for a square rig in [[doc-seatravel|Travel at Sea]]. On 10% of days it makes no useful progress, and the other days end at 20 leagues (7%), 30 leagues (33%), 40 leagues (38%), 50 leagues (11%) or 60 leagues (1%), an average of 32.6 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade A oar table: no progress on 5% of days, otherwise 10 leagues (21%), 20 leagues (70%) or 30 leagues (4%), an average of 17.3 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 75-foot hull. The other sizes are [[vehicle-silkara60|Silkara 60]] and [[vehicle-silkara90|Silkara 90]].
