---
shortcode: lirthelkon54
name: {full: Lirthelkon 54}
type: vehicle
description: "The Élavendri coaster, a beamy carvel hull 54 feet long with a square sail and oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: elavendriclt
  family: Lirthelkon
  size: 54
  locomotion: [floating]
  role: [merchant]
  length: 54
  width: 18
  hullDepth: 8
  capacity: 624
  crew: 7
  construction: {methods: [carvel], complexity: 4}
  buildTime: 1944
  cost: 11664
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.15, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.03, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.2, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.4, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.2, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.02, distance: 50, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 49
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.8, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.15, distance: 20, distUnit: leagues, timeUnit: day}
  appearance:
    form: round_hull
    material: wood
    extra_features:
      - carvel planking
      - open waist
      - single square sail
      - sternpost rudder
      - oars for calms and estuaries
sohl: {system: {}}
---

# Appearance {#appearance}

A beamy, open-waisted carvel hull with a single square sail on one mast and oars for calms and narrow water. A rudder hangs from the sternpost. The hull is 54 feet long.

# Dossier {#dossier}

The **Lirthelkon** is the working coaster of the [[lore-elavendriclt|Élavendri]] of [[place-elavendre|Élavendre]]. The name is [[skill-elvndrlng|Élavendri]]: _lirve_, a shore, and _thelkon_, a load carried. Together they mean the shore-load, said leer-THEL-kon.

## The Vessel

The Lirthelkon carries salt, wine, fish and timber between small ports and up tidal rivers. The oars take it through calms and narrow water, and its open waist is easy to load and unload. The yards of [[place-sarmelis|Sarmelis]] on [[place-liserebay|Lísere Bay]] build coasters of this kind for the trade with [[affiliation-calypsa|Kalipsa]].

Aureldian yards build carvel, raising the frame first and fixing the planks flush against it, seam to seam, and they hang a rudder on the sternpost ([[doc-vesseltradtn|Seafaring Traditions]]).

## Statistics

| Measure        | Value                       |
| -------------- | --------------------------- |
| Length         | 54 feet                     |
| Beam           | 18 feet                     |
| Hull depth     | 8 feet, keel to main deck   |
| Burthen        | 78 tuns, which is 624 seams |
| Rig            | one square-rigged mast      |
| Sailing grade  | D                           |
| Oar grade      | D                           |
| Operating crew | 7                           |
| Oarsmen        | 49 on a single bank         |
| Build time     | 1,944 man-days              |
| Cost           | 11,664 Pence                |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The number of passengers a hull takes aboard is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]] and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is carvel, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Lirthelkon rolls on the grade D table for a square rig in [[doc-seatravel|Travel at Sea]]. On 15% of days it makes no useful progress, and the other days end at 10 leagues (3%), 20 leagues (20%), 30 leagues (40%), 40 leagues (20%) or 50 leagues (2%), an average of 25.3 leagues. Under oars alone it rolls on the grade D oar table: no progress on 5% of days, otherwise 10 leagues (80%) or 20 leagues (15%), an average of 11.0 leagues. While its sail draws it rolls on the sailing table, because oars add little then. A league is 3 nautical miles. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 54-foot hull. The other sizes are [[vehicle-lirthelkon36|Lirthelkon 36]], [[vehicle-lirthelkon42|Lirthelkon 42]] and [[vehicle-lirthelkon48|Lirthelkon 48]].
