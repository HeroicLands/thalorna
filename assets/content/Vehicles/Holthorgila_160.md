---
shortcode: holthorgila160
name: {full: Holthorgila 160}
type: vehicle
description: "The Vilérian Empire's towered war galley, a mortise-and-tenon hull 160 feet long with several men to each oar."
tags: []
data:
  templatePriority: null
  packFolder: vehicles
  culture: vylarianclt
  family: Holthorgila
  size: 160
  locomotion: [floating]
  role: [military]
  length: 160
  width: 29
  hullDepth: 11
  capacity: 4080
  crew: 20
  construction: {methods: [mortise-and-tenon], complexity: 8}
  buildTime: 34133
  cost: 204800
  movementProperties:
    - medium: floating
      label: sail
      rates:
        - {prob: 0.25, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.02, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.18, distance: 20, distUnit: leagues, timeUnit: day}
        - {prob: 0.35, distance: 30, distUnit: leagues, timeUnit: day}
        - {prob: 0.18, distance: 40, distUnit: leagues, timeUnit: day}
        - {prob: 0.02, distance: 50, distUnit: leagues, timeUnit: day}
    - medium: floating
      label: oar
      crew: 406
      rates:
        - {prob: 0.05, distance: 0, distUnit: leagues, timeUnit: day}
        - {prob: 0.66, distance: 10, distUnit: leagues, timeUnit: day}
        - {prob: 0.29, distance: 20, distUnit: leagues, timeUnit: day}
  appearance:
    form: narrow_hull
    material: wood
    extra_features:
      - smooth flush planking
      - broad deck
      - wooden fighting towers
      - bolt-throwers on the towers
      - long heavy oars
      - two square sails
      - two steering oars at the quarters
sohl: {system: {}}
---

# Appearance {#appearance}

A long, heavy hull of smooth planking with a broad deck. Wooden fighting towers carry bolt-throwers, long oars each need several men, and two square sails stand on short masts. The hull is 160 feet long.

# Dossier {#dossier}

The **Holthorgila** is the towered war galley of the [[affiliation-vylarinmpr|Vilérian Empire]]. The name is [[skill-vylarilng|Vilari]]: _hol-_, the prefix of rank and precedence, and _thorgila_, a tower. Together they mean the high tower, said hohl-thor-GEE-lah.

## The Vessel

It is the heaviest galley of the fleet: several men pull each oar, the deck is broad, and wooden fighting towers carry bolt-throwers and a large company of marines. It is slow and unhandy. It exists to board an enemy, to bombard it and to anchor the battle line, and the fleet's flagships are drawn from this class. The heavy galleys of the navy are its pride on the [[place-vylarianse|Vilérian Sea]].

Vilérian yards raise the shell before the frame, locking each plank to the next with mortise-and-tenon joints ([[doc-vesseltradtn|Seafaring Traditions]]). The empire's shipyards and naval bases lie in [[place-salkhalon|Salkalon]], the coastal province on the sea. A galley fleet is costly to keep in commission ([[doc-vesselwar|Merchant Ships in War]]).

## Statistics

| Measure        | Value                                          |
| -------------- | ---------------------------------------------- |
| Length         | 160 feet                                       |
| Beam           | 29 feet                                        |
| Hull depth     | 11 feet, keel to main deck                     |
| Burthen        | 510 tuns, which is 4,080 seams                 |
| Rig            | two square-rigged masts                        |
| Sailing grade  | E                                              |
| Oar grade      | C                                              |
| Operating crew | 20                                             |
| Oarsmen        | 406, several men to each oar (multiplier 1.75) |
| Build time     | 34,133 man-days                                |
| Cost           | 204,800 Pence                                  |

The operating crew steers, commands and works the sails; the oarsmen are counted separately, and the sailing crew can take oars when the hull is rowed. A sailing hull at sea carries about twice its operating crew, to stand watches and cover sickness and losses ([[doc-vesselcrew|Vessel Crew and Oarsmen]]). The burthen of a warship is hull volume, not cargo space, and so is the capacity recorded here: rowers, marines, water and stores fill the hull. Any cargo is the Game Master's choice.

Length, beam, hull depth and burthen follow [[doc-vesselhulls|Vessel Dimensions and Burthen]], the crew follows [[doc-vesselcrew|Vessel Crew and Oarsmen]], and the time and cost, counted in [[miscgear-pence|Pence]], follow [[doc-vesselbuild|Shipbuilding Time and Cost]]. The grades are explained in [[doc-vesselgrades|Vessel Grades]] and the rig in [[doc-vesselrigs|Vessel Rigs]]. The hull is mortise-and-tenon, a method described in [[doc-vesselbuild|Shipbuilding Time and Cost]].

## A Day's Passage

Under sail the Holthorgila rolls on the grade E table for a square rig in [[doc-seatravel|Travel at Sea]]. On 25% of days it makes no useful progress, and the other days end at 10 leagues (2%), 20 leagues (18%), 30 leagues (35%), 40 leagues (18%) or 50 leagues (2%), an average of 22.5 leagues. A league is 3 nautical miles. Under oars alone it rolls on the grade C oar table: no progress on 5% of days, otherwise 10 leagues (66%) or 20 leagues (29%), an average of 12.4 leagues. While its sail draws it rolls on the sailing table, because oars add little then. The figures assume smooth open water, a usable wind and a skilled crew; contrary currents, storms and heavy seas are for the players and the Game Master to settle.

## Sizes

This note is the 160-foot hull. The other sizes are [[vehicle-holthorgila140|Holthorgila 140]] and [[vehicle-holthorgila180|Holthorgila 180]].
