---
shortcode: bhaundoka50
name: {full: Bhaundoka 50}
type: vehicle
description: "The war galley of Chendrapur, a long slim hull 50 feet long with one bank of oars and a triangular sail."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vedyariclt
  family: Bhaundoka
  size: 50
  locomotion: [floating]
  role: [military]
  length: 50
  width: 8
  hullDepth: 3.2
  capacity: 104
  crew: 8
  construction: {methods: [carvel], complexity: 5}
  buildTime: 2083
  cost: 12500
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
      crew: 20
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.47, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.01, distance: 30, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - long slim hull
      - one bank of oars
      - one triangular sail on a long slanting spar
      - no cargo space
sohl: {system: {}}
---

# Appearance {#appearance}

A long, slim, single-banked galley with one triangular sail on a long slanting spar and a row of oars along each side. The hull is 50 feet long.

# Dossier {#dossier}

The **Bhaundoka** is the war galley of [[affiliation-chendrapur|Chendrapur]]. The name is [[skill-vedyarlng|Vedyari]]: _bhaund-_, from _bhaundu_, to fight, and _-oka_, one who does it. Together they mean the fighter, said bhown-DOH-kah.

## The Vessel

The Bhaundoka is the war galley of [[affiliation-chendrapur|Chendrapur]], which keeps the only standing war-fleet in [[place-vedyarargn|Vedyara Region]]. The galleys are slim and single-banked under a triangular sail, are built in that city alone and carry no cargo, and [[affiliation-vyalendra2|Vyalendra City-State]] hires them season by season ([[doc-vesseltradtn|Seafaring Traditions]]). The crown's yards at [[place-chandrmukha|the Moon-Mouth]] build a galley over about two years, and it is worked for twenty and broken up in the yard that built it. The bulk of an expedition sails in refitted [[vehicle-utroka80|Utroka]] hulls, and the Bhaundoka is the escort and the raider beside them. A galley fleet is costly to keep in commission ([[doc-vesselwar|Merchant Ships in War]]).

Vedyari shipwrights tie their planks together with cord or fasten them with nails ([[doc-vesseltradtn|Seafaring Traditions]]). The Bhaundoka is the nailed kind: its planks are fixed to a frame raised first and laid flush, the carvel method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## Statistics

| Measure        | Value                       |
| -------------- | --------------------------- |
| Length         | 50 feet                     |
| Beam           | 8 feet                      |
| Hull depth     | 3.2 feet, keel to main deck |
| Burthen        | 13 tuns, which is 104 seams |
| Rig            | one triangular-rigged mast  |
| Sailing grade  | C                           |
| Oar grade      | B                           |
| Operating crew | 8                           |
| Oarsmen        | 20 on a single bank         |
| Build time     | 2,083 man-days              |
| Cost           | 12,500 Pence                |

The operating crew steers, commands and works the sail; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, water, stores and marines fill the hull. It carries no cargo.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is carvel, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Bhaundoka rolls on the grade C table for a triangular rig in [[doc-seatravel|Travel at Sea]]: every day ends at 20 leagues (8%), 30 leagues (37%), 40 leagues (42%), 50 leagues (12%) or 60 leagues (1%), an average of 36.1 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade B oar table: no progress on 5% of days, otherwise 10 leagues (47%), 20 leagues (47%) or 30 leagues (1%), an average of 14.4 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 50-foot hull. The other sizes are [[vehicle-bhaundoka65|Bhaundoka 65]], [[vehicle-bhaundoka80|Bhaundoka 80]] and [[vehicle-bhaundoka95|Bhaundoka 95]].
