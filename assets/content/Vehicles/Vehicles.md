---
shortcode: thlvehicles
name: {full: Vessels of Thalorna}
type: doc
subType: reference
description: "Every hull in the setting, from the river barge to the twin-hulled battle galley, by the people whose yards build it."
tags: []
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The hulls of Thalorna's seas and rivers are written as vehicle notes. Each note is one hull at one length, and a design appears at several lengths: the number in a name is the hull's length in feet. A note gives the hull's build, its rig and what it is for, and the tables below set every hull beside the others of its people. The measures that hold for every vessel, such as burthen, crew, rigs and grades, sit in the seafaring notes linked next.

## Where to begin {#where-to-begin}

[[doc-vesseltradtn|Seafaring Traditions]] is the place to start. It tells what six seafaring peoples send to war, which hulls carry their trade, and how their shipwrights plank, rig and steer.

[[doc-vesselhulls|Vessel Dimensions and Burthen]]
: how a hull is measured in feet, how burthen in tuns follows from its dimensions, and the seam, the unit in which every vehicle's carrying capacity is stated

[[doc-vesselrigs|Vessel Rigs]]
: the three sail rigs of Thalorna's seas (square, triangular and battened), the crew each mast needs, and how a rig changes the chance of a becalmed day

[[doc-vesselgrades|Vessel Grades]]
: the A to E sailing and oar grades that rate a vessel's performance, with the chance of a day without progress and the typical day's distance each grade gives

[[doc-seatravel|Travel at Sea]]
: how far a vessel travels in a day under sail or oar

[[doc-vesselcrew|Vessel Crew and Oarsmen]]
: how many hands a vessel needs to sail it and how many rowers to drive it

[[doc-vesselbuild|Shipbuilding Time and Cost]]
: the man-days and the Pence it takes to build and fit out a vessel from its length, and the five hull construction methods of Thalorna's seas

[[doc-vesseljunks|Junks]]
: what makes a hull a junk, and the two junks of the eastern seas

[[doc-vesselwar|Merchant Ships in War]]
: the price, labor and soldiers of refitting a merchant ship to fight and back to trade

## Every hull {#every-hull}

Every vehicle note, grouped by the culture of the people whose yards build it, then by design and length. The peoples are the six that [[doc-vesseltradtn|Seafaring Traditions]] describes.

```sql {section-level=3}
WITH v AS (
  SELECT address.slug AS slug,
         name.full    AS vessel,
         description  AS blurb,
         CASE data.culture
           WHEN 'thalorna-note-lore-khelathiclt'   THEN 'Au''Khelathu'
           WHEN 'thalorna-note-lore-elavendriclt'  THEN 'Aureldia'
           WHEN 'thalorna-note-lore-provenzianclt' THEN 'Aureldia'
           WHEN 'thalorna-note-lore-tarvenanclt'   THEN 'Aureldia'
           WHEN 'thalorna-note-lore-nordheimnclt'  THEN 'The Nordlands'
           WHEN 'thalorna-note-lore-tantsouclt'    THEN 'Tantsou'
           WHEN 'thalorna-note-lore-vedyariclt'    THEN 'Vedyara'
           WHEN 'thalorna-note-lore-vylarianclt'   THEN 'The Vilérian Empire'
           ELSE 'Other hulls'
         END AS people,
         regexp_replace(name.full, ' [0-9]+$', '') AS design,
         TRY_CAST(regexp_extract(name.full, '[0-9]+$') AS INTEGER) AS feet
  FROM notes
  WHERE type = 'vehicle' AND NOT list_contains(coalesce(tags, []), 'gm')
    AND documents IS NULL
)
SELECT slug   AS _ref,
       vessel AS "Hull",
       blurb  AS "What it is",
       people AS _section
FROM v
ORDER BY CASE people WHEN 'Other hulls' THEN 1 ELSE 0 END,
         people COLLATE NOACCENT.NOCASE,
         design COLLATE NOACCENT.NOCASE,
         feet
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-weapongear|Weapons]], [[doc-armorgear|Armor]] and [[doc-miscgear|Miscellaneous gear]]: the gear catalogs.
- [[doc-polities|Polities]]: the realms whose yards and fleets these hulls belong to.
- [[place-worldthlrn|The World of Thalorna]]: the shape of the world, its continents and its seas.
- [[doc-thlskills|Skills of Thalorna]], [[doc-thltrauma|Trauma of Thalorna]] and [[doc-thlmysteries|Mysteries of Thalorna]]: the other notes written for play.
