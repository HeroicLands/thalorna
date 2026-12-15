---
shortcode: vandyabhumi
name:
  full: The Barren Country
  en: [The Central Plateau]
  vedy: [vandyabhumi]
  demonym: Vandyabhumi
type: place
subType: region
description: "The arid central plateau of Vedyara—high dry grazing between the river valleys, where the wells are property and the ground is not, and the ruined capital the civilization dates its years from stands on open pasture."
tags: [region, held]
data:
  lore: [vedyariclt]
  parents: [vedyarargn]
  population: {actual: 1200000}
  packFolder: vedyara
  government: gomarga

# terran_analog: "Semi-arid interior plateau of peninsular India—basalt tableland in the rain-shadow of the coastal ranges, held by transhumant cattle-herding lineages whose wealth is stock and water rights rather than cultivated land"
---

[vandyabhumi]{.name ref=place-vandyabhumi lang="vedy"} is the high dry interior of [[place-vedyarargn|Vedyara]], the block of tableland the four great rivers run past and do not water. It stands a thousand feet or so above the plains that surround it, it is bounded on the east by [[place-mahanodi|the Mahanodi]]'s western tributaries and on the west by the escarpment that falls to the arid western coast, and it is the one large country of the subcontinent that no river valley organizes.

The name is the lowlands'. _Bendya_ means barren, and a Vedyari of the Mahanodi plain glosses it as ground that will not take a plow. The people on the plateau use the name and do not accept the judgment in it. The country carries more cattle to the acre than any floodplain in Vedyara, and the floodplains plow with bullocks bred on it.

## The Water

The monsoon reaches the plateau late, thin and unreliably. What falls runs off inside a week down channels that are dry for ten months of the year and impassable for three days of it, and none of the four rivers rises here or bends far enough to help.

So the plateau is a country of held water. Every generation's surplus goes into tanks dammed across a shallow valley and into wells sunk through the rock to the standing water beneath, and both are cut by a named lineage that keeps them and takes from those who use them. A well is heritable, divisible and pledgeable. Grazing is none of those things: the grass belongs to whoever brings stock to it first in the season, and the quarrels that reach a court are never about grass.

## The Grass

The herds move three times a year and the plateau moves with them. Cattle on the deeper soils in the north and east, sheep and goats on the stony southern ground, and the whole of it walking between wells on droveways whose width and watering rights are older than any charter written on the plateau. A drove is a month of work, and the men who do it are away from their households for most of the year. A drover watering stock at a tank puts the plateau's bargain in a sentence: "Graze where the grass is. Pay where the water is."

The plateau sells bullocks, hides, horn, ghee, coarse wool and the draft animals the river kingdoms plow and haul with, and buys grain, cloth and iron. In a bad year it sells breeding stock, which is the beginning of a worse one.

## The Calendar Question

The plateau plants nothing that matters and its year does not turn on a flood. It turns on the day the herds move, and that day is fixed by a priest reading the season, not by a river. Where a river janpoda and a coastal port keep two different calendars and argue about the [Mahva-Melka]{.name data-type="lore/gathering"}, the plateau keeps a third and is not consulted.

It is also where the count began. The temples here follow [[lore-mdstncnt|the Madustan count]] as the [[affiliation-triyangagorvasutka|Triyanga-gorvasutka]] sights it and hold the computed year to be an impertinence, and they say so more loudly than temples with more at stake, because the epoch is theirs.

## Madustan

The capital of the philosopher-kings stands on open pasture in the center of the plateau, roofless and unquarried. Its walls are standing to the height of a man over most of their circuit, its street grid is legible from the ridge above it, and drovers water stock at its tanks, which still hold. The dry air has kept it. Nothing on the plateau has been built at that scale since, and nothing needs to be.

The reign that raised it standardized Classical [[skill-vedyarlng|Vedyari]] and produced the commentaries, the legal codes and the epics every educated Vedyari still studies, and the whole civilization numbers its years from it. A quarter of a million people gather at the [[affiliation-janpdsvdyr|Mahva-Sangra's assembly]] on the Mahanodi to do business in a calendar that begins at a ruin nobody governs and few of them have seen.

## Who Holds It {#who-holds-it}

[[affiliation-gomarga|Gomarga]] holds the plateau: a small kingdom whose crown holds the wells and the droveways and makes no claim on the ground between them. Away from a well there is nothing to hold, so the distinction costs the crown nothing and is defended anyway, because the lineages that cut the wells insist on it.

Janpodas sit where the tanks are largest, in the north and east where the soil deepens toward the Mahanodi's tributaries. They are few, they are small, and their sabhas meet in the dry season when the herds are furthest away.

## Current Situation {#present}

The plateau is a country of held water. Tanks and wells are cut and kept by named lineages that take from those who use them, a well is heritable, divisible and pledgeable and grazing is none of those, and the quarrels that reach a court are never about grass. The herds move three times a year on droveways whose width and watering rights are older than any charter, and a drove is a month of work. [[affiliation-gomarga|Gomarga]] holds the wells and the droveways and makes no claim on the ground between them, a distinction that costs the crown nothing and is defended because the lineages insist on it. A few small janpodas sit where the tanks are largest in the north and east, and their sabhras meet in the dry season when the herds are furthest away. The plateau sells bullocks, hides, horn, ghee, coarse wool and draft animals to the river kingdoms and buys grain, cloth and iron, and in a bad year it sells breeding stock. Its temples follow [[lore-mdstncnt|the Madustan count]] as the [[affiliation-triyangagorvasutka|Triyanga-gorvasutka]] sights it and hold the computed year an impertinence, more loudly than temples with more at stake, because the epoch is theirs. The lowlands' name for it, barren, is used by the people on the plateau, who do not accept the judgment in it.

## Settlements {#settlements}

```sql {allow-empty=true}
SELECT s.address.slug AS _ref,
       s.name.full AS "Name",
       s.data.market || ' ' || m.name AS "Market",
       s.data.population.apparent AS "People",
       (SELECT CASE
                   WHEN p.address.slug IS NULL THEN p.name.full
                   ELSE '[[' || p.address.slug || '|' || p.name.full || ']]'
               END
        FROM entries p
        WHERE p.type = 'affiliation'
          AND p.documents IS NULL
          AND s.data.government IN (p.address.canonical, p.documentation)
          AND NOT list_contains(coalesce(p.tags, []), 'gm')) AS "Government",
       -- No field states why a place stands where it does, so "For" projects nothing.
       NULL AS "For"
FROM entries s
LEFT JOIN market m ON m.value = s.data.market
WHERE s.type = 'place'
  AND s.subType = 'settlement'
  AND list_contains(s.data.parents, 'thalorna-note-place-vandyabhumi')
  AND NOT list_contains(coalesce(s.tags, []), 'gm')
ORDER BY s.name.full COLLATE NOCASE
```

The query names the settlements of the plateau. A herd walks between wells for most of the year and a well is property rather than a place, so the people of the country are counted at the tanks and not at any settlement of their own.

## See Also {#see-also}

[[place-vedyarargn|Vedyara Region]]
: parent region

[[affiliation-gomarga|Gomarga]]
: the kingdom of the wells and the droveways

[[lore-mdstncnt|The Madustan Count]]
: the year-count dated from the capital on the plateau

[[place-mahanodi|The Mahanodi]] · [[place-sarvedarivr|the Sarveda]]
: the valleys the plateau stands between

[[affiliation-janpdsvdyr|Janpodas of Vedyara]]
: the confederation the plateau's few sabhas sit in

[[place-madustan|The Capital of the Philosopher-Kings]]

[[place-gajastal|The Elephant Ground]]

[[place-shunyakupa|The Empty Well]]

[[lore-wellwhite|Well-White]]
: the crust that grows on the well rims
