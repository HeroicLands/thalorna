---
shortcode: khanigel80
name: {full: Khanigel 80}
type: vehicle
description: "The Khelathi light patrol galley, a shallow single-bank hull 80 feet long with one square sail."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: khelathiclt
  family: Khanigel
  size: 80
  locomotion: [floating]
  role: [military]
  length: 80
  width: 13
  hullDepth: 5
  capacity: 416
  crew: 10
  construction: {methods: [mortise-and-tenon], complexity: 5}
  buildTime: 5333
  cost: 32000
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
      crew: 52
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.21, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.7, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.04, distance: 30, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features: [light shallow hull, single bank of oars, single square sail]
sohl: {system: {}}
---

# Appearance {#appearance}

A light, shallow galley with a single bank of oars and one square sail. The hull sits low enough to run into the marshes. The hull is 80 feet long.

# Dossier {#dossier}

The **Khanigel** is the light patrol galley of the navy of the [[affiliation-empireakhlth|Empire of Au'Khelathu]]. The name is [[skill-khelathlng|Khelathi]]: _khan-_, from _khanur_, a dog, and _igel_, from _igelu_, the river, so the river-hound. It is said khah-NEE-gel.

## The Vessel

The Khanigel is a light galley with a single bank of oars, built for the river, the channels of [[affiliation-deltaselatu|The Delta Selatu]] and the coast. Its hull is shallow enough to chase smugglers into the marshes. It is the light ship of a navy that holds the mouths of the delta and the southern shore ([[doc-vesseltradtn|Seafaring Traditions]]).

## Statistics

| Measure        | Value                       |
| -------------- | --------------------------- |
| Length         | 80 feet                     |
| Beam           | 13 feet                     |
| Hull depth     | 5 feet, keel to main deck   |
| Burthen        | 52 tuns, which is 416 seams |
| Rig            | one square-rigged mast      |
| Sailing grade  | C                           |
| Oar grade      | A                           |
| Operating crew | 10                          |
| Oarsmen        | 52 on a single bank         |
| Build time     | 5,333 man-days              |
| Cost           | 32,000 Pence                |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, water, stores and marines fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is built mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Khanigel rolls on the grade C table for a square rig in [[doc-seatravel|Travel at Sea]]. On 10% of days it makes no useful progress, and the other days end at 20 leagues (7%), 30 leagues (33%), 40 leagues (38%), 50 leagues (11%) or 60 leagues (1%), an average of 32.6 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade A oar table: no progress on 5% of days, otherwise 10 leagues (21%), 20 leagues (70%) or 30 leagues (4%), an average of 17.3 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 80-foot hull. The other sizes are [[vehicle-khanigel50|Khanigel 50]] and [[vehicle-khanigel65|Khanigel 65]].
