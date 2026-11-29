---
shortcode: qaltaru90
name: {full: Qaltaru 90}
type: vehicle
description: "The Khelathi river barge, an enormously broad and shallow hull 90 feet long under one square sail."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: khelathiclt
  family: Qaltaru
  size: 90
  locomotion: [floating]
  role: [merchant]
  length: 90
  width: 30
  hullDepth: 7
  capacity: 1512
  crew: 11
  construction: {methods: [mortise-and-tenon], complexity: 3}
  buildTime: 4050
  cost: 24300
  movementProperties:
    - medium: floating
      rates:
        - {prob: 0.15, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.03, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.2, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.4, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.2, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.02, distance: 50, distUnit: leagues, timeUnit: day}
  appearance:
    form: flat_bottomed_hull
    material: wood
    extra_features:
      - enormously broad flat hull
      - very shallow
      - single square sail
      - towing lines and poles
sohl: {system: {}}
---

# Appearance {#appearance}

An enormously broad, very shallow hull with one square sail on a single mast. Towing lines and long poles lie along the deck for the days the wind fails. The hull is 90 feet long.

# Dossier {#dossier}

The **Qaltaru** is the river barge of the [[lore-khelathiclt|Khelathi]]. The name is [[skill-khelathlng|Khelathi]], the language's own word for a river barge, and Khelathi verse and inscriptions use it for the barges of the river, the laden grain barges among them. It is said kahl-TAH-roo.

## The Vessel

The Qaltaru is enormously broad and very shallow. One square sail drives it upstream on the prevailing north wind, and the current of [[place-zumeleshrvr|the Zumelesh]] brings it back down. It carries grain, building stone, cattle and, on the business of the throne, the great monument stones. A Qaltaru has no oar rating: a large one is towed by rowing boats or from the bank, or poled, when the wind fails ([[doc-vesseltradtn|Seafaring Traditions]]).

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 90 feet                        |
| Beam           | 30 feet                        |
| Hull depth     | 7 feet, keel to main deck      |
| Burthen        | 189 tuns, which is 1,512 seams |
| Rig            | one square-rigged mast         |
| Sailing grade  | D                              |
| Oar grade      | none                           |
| Operating crew | 11                             |
| Build time     | 4,050 man-days                 |
| Cost           | 24,300 Pence                   |

The operating crew steers, commands and works the sail ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers and the load a barge takes aboard are the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is built mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Qaltaru rolls on the grade D table for a square rig in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (3%), 20 leagues (20%), 30 leagues (40%), 40 leagues (20%) or 50 leagues (2%), an average of 25.3 leagues. A league is 3 nautical miles. It has no oar table. A barge on a river gets most of its movement from the current, from towing and from poling, so the table describes it only on open water; the rule for rivers is in the River Vessels section of [[doc-seatravel|Travel at Sea]]. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 90-foot hull. The other sizes are [[vehicle-qaltaru60|Qaltaru 60]], [[vehicle-qaltaru120|Qaltaru 120]] and [[vehicle-qaltaru150|Qaltaru 150]].
