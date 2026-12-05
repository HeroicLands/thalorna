---
shortcode: vyalendraland
name: {full: Vyalendra Land}
type: place
subType: region
description: "The land of the city-state of Vyalendra—the Nilachari valleys of cotton and indigo, the loom villages that feed the city's halls, and the river road that carries the cloth down to the sea."
tags: [region, held]
data:
  demonym: Vyalendri
  lore: [vedyariclt]
  parents: [vedyarargn]
  population: {actual: 6000000}
  packFolder: vedyara
  government: vyalendra2
---

## Overview {#overview}

The indigo announces **Vyalendra Land** well before the first village does: a stain on the air and the water that tells a traveler the dyers are working upstream. The land is the country [[affiliation-vyalendra2|the city-state of Vyalendra]] holds, the valleys of the [Nilachari]{.name data-type="place/feature"} in the southern [[place-vedyarargn|Vedyara Region]] where cotton fields run to the foot of the hills on both sides, together with the river road that carries the finished cloth down to the sea. The city sits in the middle of it, and the land is a single manufacture spread across a hundred villages—carders in one, spinners in the next, dyers wherever the water is right, and weavers everywhere.

## How the land is held

The land is _held_, and it is held by the loom. A village belongs to the house of the **Loom-Master** whose shrena has carded, spun or dyed there since anyone can name, and the holding passes down the craft-line with the dye-books and the pattern-books. There is no king above them and there has not been for a long age. The [Loom-Council]{.name data-type="affiliation/governmental"} the masters sit on is the only body that can take a holding away. It does so about as often as a shrena expels a master, which is to say almost never, and then very publicly.

The arrangement is not an assembly-republic and should not be mistaken for one. A Vyalendri village has no turn in any sabhra and no voice of its own; what it has is a master, and what the master has is a seat. The cultivators of the cotton land hold use-rights and nothing more, exactly as they would in a janpoda, and the difference they feel is whose door they go to.

## Current Situation {#present}

A village belongs to the house of the **Loom-Master** whose shrena has carded, spun or dyed there since anyone can name, and the holding passes down the craft-line with the dye-books and the pattern-books. The [Loom-Council]{.name data-type="affiliation/governmental"} is the only body that can take a holding away. A village has no turn in any sabhra and no voice of its own, and the cultivators hold use-rights and nothing more, the difference being whose door they go to. The valleys grow the long-staple cotton the city's finest work requires, the dye-villages hold the indigo vats and the mordant recipes, and the loom villages weave the plain goods and send the difficult patterns into the city's halls. Silk comes in by trade and is worked here and not grown here. What leaves is cloth, by the river road to [[place-nilatir|Nilatir]], through the yards there, and the season in which the bales move is argued out every year with [[affiliation-chendrapur|Chendrapur]], whose galleys carry them beyond the coast. The indigo stains the air and the water well before the first village.

## Settlements {#settlements}

```sql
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
          AND s.data.government IN (p.address.canonical, p.documentation)) AS "Government",
       -- No field states why a place stands where it does, so "For" projects nothing.
       NULL AS "For"
FROM entries s
LEFT JOIN market m ON m.value = s.data.market
WHERE s.type = 'place'
  AND s.subType = 'settlement'
  AND list_contains(s.data.parents, 'thalorna-note-place-vyalendraland')
ORDER BY s.name.full COLLATE NOCASE
```

The query names the city and the bale-port at the river's mouth. The carding, spinning, dyeing and weaving villages of the valleys are counted with the shrena house whose craft-line holds them.

## Economy

Cotton and indigo are the land's crops, and both exist for the cloth. The valleys grow the long-staple cotton the city's finest work requires; the dye-villages hold the indigo vats and the mordant recipes that make Vyalendri color worth what it is; the loom villages weave the plain goods and send the difficult patterns into the city's great halls. Silk comes in by trade. It is worked here and not grown here.

What leaves is cloth, and it leaves by water. The river road down to the coast is the land's one artery, and it ends at [[place-nilatir|Nilatir]], the bale-port at the river's mouth three days below the last of the valleys. Everything the land makes passes through the yards there. The season in which the bales move is argued out every year with [[affiliation-chendrapur|Chendrapur]], whose galleys carry them beyond the coast.

## See Also {#see-also}

[[affiliation-vyalendra2|Vyalendra]]
: the city-state that holds this land

[[place-vyalendra3|Vyalendra]]
: the city itself

[[place-nilatir|Nilatir]]
: the port at the river's mouth

[[place-vedyarargn|Vedyara Region]]
: the enclosing region

[[affiliation-dnrktjnpd|Danurkot Janpoda]]
: where the commander of the city watch is always found
