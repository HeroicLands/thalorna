---
shortcode: felza75
name: {full: Felza 75}
type: vehicle
description: "The Vilérian Empire's merchant galley, a mortise-and-tenon hull 75 feet long with one square sail and a single bank of oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vylarianclt
  family: Felza
  size: 75
  locomotion: [floating]
  role: [merchant]
  length: 75
  width: 14
  hullDepth: 6
  capacity: 504
  crew: 10
  construction: {methods: [mortise-and-tenon], complexity: 6}
  buildTime: 5625
  cost: 33750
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
      crew: 53
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.66, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.29, distance: 20, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - smooth flush planking
      - long slim hull
      - single square sail
      - single bank of oars
      - two steering oars at the quarters
sohl: {system: {}}
---

# Appearance {#appearance}

A long, slim hull of smooth planking with one square sail, a single bank of oars and two steering oars hanging from the quarters. The hull is 75 feet long.

# Dossier {#dossier}

The **Felza** is the merchant galley of the [[affiliation-vylarinmpr|Vilérian Empire]]. The name is [[skill-vylarilng|Vilari]]: _felz-_, from _felzos_, an envoy sent with the sovereign's authority, and the feminine ending _-a_. Together they mean she who is sent, said FEL-zah.

## The Vessel

It carries cargo that cannot wait or that is worth more than the risk: officials, dispatches, coin and luxury goods. One square sail and a single bank of oars let it keep a schedule whatever the wind does. Its rowers are paid free men, which makes it dear to run.

Vilérian yards raise the shell before the frame, locking each plank to the next with mortise-and-tenon joints ([[doc-vesseltradtn|Seafaring Traditions]]). The empire's shipyards and naval bases lie in [[place-salkhalon|Salkalon]], the coastal province on the [[place-vylarianse|Vilérian Sea]].

## Statistics

| Measure        | Value                       |
| -------------- | --------------------------- |
| Length         | 75 feet                     |
| Beam           | 14 feet                     |
| Hull depth     | 6 feet, keel to main deck   |
| Burthen        | 63 tuns, which is 504 seams |
| Rig            | one square-rigged mast      |
| Sailing grade  | C                           |
| Oar grade      | C                           |
| Operating crew | 10                          |
| Oarsmen        | 53 on a single bank         |
| Build time     | 5,625 man-days              |
| Cost           | 33,750 Pence                |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers a hull takes aboard is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Felza rolls on the grade C table for a square rig in [[doc-seatravel|Travel at Sea]]. On 10% of days it makes no useful progress, and the other days end at 20 leagues (7%), 30 leagues (33%), 40 leagues (38%), 50 leagues (11%) or 60 leagues (1%), an average of 32.6 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade C oar table: no progress on 5% of days, otherwise 10 leagues (66%) or 20 leagues (29%), an average of 12.4 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 75-foot hull. The other sizes are [[vehicle-felza60|Felza 60]], [[vehicle-felza90|Felza 90]] and [[vehicle-felza105|Felza 105]].
