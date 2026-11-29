---
shortcode: palthrena100
name: {full: Palthrena 100}
type: vehicle
description: "The Tarvenan galley of the Aureldian ocean coasts, a carvel hull 100 feet long with triangular sails and one bank of oars."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: tarvenanclt
  family: Palthrena
  size: 100
  locomotion: [floating]
  role: [military]
  length: 100
  width: 17
  hullDepth: 7
  capacity: 952
  crew: 16
  construction: {methods: [carvel], complexity: 6}
  buildTime: 10000
  cost: 60000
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
      crew: 85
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

A long, narrow carvel hull with a single bank of oars and sides that stand higher out of the water than a southern galley's. Two masts carry triangular sails. The hull is 100 feet long.

# Dossier {#dossier}

The **Palthrena** is the galley of the [[lore-tarvenanclt|Tarvenan]] of [[place-tarvenirgn|Tarvénia]]. The name is [[skill-tarvenlng|Tarveni]]: _palgo_, an oar, and _threna_, a ship. Together they mean the oar-ship, said pahl-THREH-nah.

## The Vessel

The Palthrena rows one bank of oars and sets triangular sails. The ocean swell swamps a low hull, so it stands higher out of the water than a galley of the southern seas and can ride the swell ([[doc-vesseltradtn|Seafaring Traditions]]). A few hulls together raid an enemy coast, guard a convoy or carry war into an enemy's estuaries. Tarvenan yards build it. The few galleys of [[place-provenzrgn|Provénzia]], [[affiliation-crownships|The Crown's Ships]], are called _kordutreema_, the [[skill-provnzlng|Provenzal]] word for a warship.

Aureldian yards build carvel, raising the frame first and fixing the planks flush against it, seam to seam ([[doc-vesseltradtn|Seafaring Traditions]]).

## Statistics

| Measure        | Value                        |
| -------------- | ---------------------------- |
| Length         | 100 feet                     |
| Beam           | 17 feet                      |
| Hull depth     | 7 feet, keel to main deck    |
| Burthen        | 119 tuns, which is 952 seams |
| Rig            | two triangular-rigged masts  |
| Sailing grade  | C                            |
| Oar grade      | B                            |
| Operating crew | 16                           |
| Oarsmen        | 85 on a single bank          |
| Build time     | 10,000 man-days              |
| Cost           | 60,000 Pence                 |

The operating crew steers, commands and works the sails; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: oarsmen, marines, water and stores fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]] and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is carvel, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Palthrena rolls on the grade C table for a triangular rig in [[doc-seatravel|Travel at Sea]]: every day ends at 20 leagues (8%), 30 leagues (37%), 40 leagues (42%), 50 leagues (12%) or 60 leagues (1%), an average of 36.1 leagues. Under oars alone it rolls on the grade B oar table: no progress on 5% of days, otherwise 10 leagues (47%), 20 leagues (47%) or 30 leagues (1%), an average of 14.4 leagues. While its sails draw it rolls on the sailing table, because oars add little then. A league is 3 nautical miles. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 100-foot hull. The other sizes are [[vehicle-palthrena80|Palthrena 80]] and [[vehicle-palthrena120|Palthrena 120]].
