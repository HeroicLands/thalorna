---
shortcode: palthrena120
name: {full: Palthrena 120}
type: vehicle
description: "The Tarvenan galley of the Aureldian ocean coasts, a carvel hull 120 feet long with triangular sails and one bank of oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: tarvenanclt
  family: Palthrena
  size: 120
  locomotion: [floating]
  role: [military]
  length: 120
  width: 20
  hullDepth: 8
  capacity: 1536
  crew: 18
  construction: {methods: [carvel], complexity: 6}
  buildTime: 14400
  cost: 86400
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.08, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.37, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.42, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.12, distance: 50, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 60, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 120
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 30, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - carvel planking
      - high freeboard for a galley
      - triangular sails
      - single bank of oars
sohl: {system: {}}
---

# Appearance {#appearance}

A long, narrow carvel hull with a single bank of oars and sides that stand higher out of the water than a southern galley's. Two masts carry triangular sails. The hull is 120 feet long.

# Dossier {#dossier}

The **Palthrena** is the galley of the [[lore-tarvenanclt|Tarvenan]] of [[place-tarvenirgn|Tarvénia]]. The name is [[skill-tarvenlng|Tarveni]]: _palgo_, an oar, and _threna_, a ship. Together they mean the oar-ship, said pahl-THREH-nah.

## The Vessel

The Palthrena rows one bank of oars and sets triangular sails. The ocean swell swamps a low hull, so it stands higher out of the water than a galley of the southern seas and can ride the swell ([[doc-vesseltradtn|Seafaring Traditions]]). A few hulls together raid an enemy coast, guard a convoy or carry war into an enemy's estuaries. Tarvenan yards build it. The few galleys of [[place-provenzrgn|Provénzia]], [[affiliation-crownships|The Crown's Ships]], are called _kordutreema_, the [[skill-provnzlng|Provenzal]] word for a warship.

Aureldian yards build carvel, raising the frame first and fixing the planks flush against it, seam to seam ([[doc-vesseltradtn|Seafaring Traditions]]).

## Statistics

| Measure        | Value                          |
| -------------- | ------------------------------ |
| Length         | 120 feet                       |
| Beam           | 20 feet                        |
| Hull depth     | 8 feet, keel to main deck      |
| Burthen        | 192 tuns, which is 1,536 seams |
| Rig            | two triangular-rigged masts    |
| Sailing grade  | C                              |
| Oar grade      | B                              |
| Operating crew | 18                             |
| Oarsmen        | 120 on a single bank           |
| Build time     | 14,400 man-days                |
| Cost           | 86,400 Pence                   |

The operating crew steers, commands and works the sails; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: oarsmen, marines, water and stores fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]] and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is carvel, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Palthrena rolls on the grade C table for a triangular rig in [[doc-seatravel|Travel at Sea]]: every day ends at 20 leagues (8%), 30 leagues (37%), 40 leagues (42%), 50 leagues (12%) or 60 leagues (1%), an average of 36.1 leagues. Under oars alone it rolls on the grade B oar table: no progress on 5% of days, otherwise 10 leagues (47%), 20 leagues (47%) or 30 leagues (1%), an average of 14.4 leagues. While its sails draw it rolls on the sailing table, because oars add little then. A league is 3 nautical miles. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 120-foot hull. The other sizes are [[vehicle-palthrena80|Palthrena 80]] and [[vehicle-palthrena100|Palthrena 100]].
