---
shortcode: shalqazet95
name: {full: Shalqazet 95}
type: vehicle
description: "The Khelathi delta sea trader, a broad shallow hull 95 feet long under one square sail, with a rope truss and oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: khelathiclt
  family: Shalqazet
  size: 95
  locomotion: [floating]
  role: [merchant]
  length: 95
  width: 25
  hullDepth: 10
  capacity: 1904
  crew: 12
  construction: {methods: [mortise-and-tenon], complexity: 5}
  buildTime: 7521
  cost: 45125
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
      crew: 119
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.8, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.15, distance: 20, distUnit: leagues, timeUnit: day}
  appearance:
    form: flat_bottomed_hull
    material: wood
    extra_features:
      - rope hogging truss over crutches from stem to stern
      - one broad low square sail on a tall yard
      - pair of steering oars aft
      - shallow beamy hull
      - oars for harbor and calms
sohl: {system: {}}
---

# Appearance {#appearance}

A shallow, beamy hull with a great truss of heavy rope running over crutches from stem to stern. One broad, low square sail hangs from a tall yard, and a pair of steering oars hang aft. Oars stand ready along the sides for harbor work and for calms. The hull is 95 feet long.

# Dossier {#dossier}

The **Shalqazet** is the sea trader of the [[lore-khelathiclt|Khelathi]], built in the channels and ports of [[affiliation-deltaselatu|The Delta Selatu]] and sailed along the south coast of the [[place-vylarianse|Vilérian Sea]]. The name is [[skill-khelathlng|Khelathi]]: _shal-_, from _shalmur_, a rope, and _qaz-_, from _qazret_, a spine, so the rope-spine, for the heavy truss of rope that runs along its hull. It is said shahl-KAH-zet.

## The Vessel

The Shalqazet is built on the lines of the keel-less river hulls of [[place-zumeleshrvr|the Zumelesh]]. Its planks are locked edge to edge with tenons and the shell is raised before any frame. A hull without a keel sags at its ends, so a great truss of heavy rope runs over crutches from stem to stern to hold it straight. One broad, low square sail on a tall yard drives the hull, and oars move it where the wind fails. The hull is shallow and beamy, made for the mouths of the delta, and it weathers a storm worse than a Vilérian ship. It is cheap and common in the channels of the Delta Selatu. The larger hulls row only in harbor or in a dead calm.

Khelathi shipwrights work in a river tradition even for seagoing hulls, with a pair of steering oars aft ([[doc-vesseltradtn|Seafaring Traditions]]). The Khelathi leave the long sea routes to foreign hulls, and the Shalqazet keeps to the delta and the southern shore.

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 95 feet                        |
| Beam           | 25 feet                        |
| Hull depth     | 10 feet, keel to main deck     |
| Burthen        | 238 tuns, which is 1,904 seams |
| Rig            | one square-rigged mast         |
| Sailing grade  | D                              |
| Oar grade      | D                              |
| Operating crew | 12                             |
| Oarsmen        | 119 on a single bank           |
| Build time     | 7,521 man-days                 |
| Cost           | 45,125 Pence                   |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers a hull takes aboard is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is built mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Shalqazet rolls on the grade D table for a square rig in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (1%), 20 leagues (15%), 30 leagues (39%), 40 leagues (26%) or 50 leagues (4%), an average of 27.2 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade D oar table: no progress on 5% of days, otherwise 10 leagues (80%) or 20 leagues (15%), an average of 11.0 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 95-foot hull. The other sizes are [[vehicle-shalqazet50|Shalqazet 50]], [[vehicle-shalqazet65|Shalqazet 65]] and [[vehicle-shalqazet80|Shalqazet 80]].
