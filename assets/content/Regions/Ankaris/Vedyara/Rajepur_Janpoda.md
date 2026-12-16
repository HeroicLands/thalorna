---
shortcode: rajepurjnpd
name: {full: Rajepur Janpoda, demonym: Rajepuri}
type: place
subType: region
description: "The land of the Rajepur Janpoda—villages on a fertile floodplain forty miles along the central Mahanodi, around the temple raised on the ruins of the old royal capital."
tags: [region, endowed]
data:
  lore: [vedyariclt]
  parents: [vedyarargn]
  population: {actual: 25000}
  packFolder: vedyara
  government: rajeprjnpd

# terran_analog: "Medieval South Indian temple-republic that emerged from the ruins of a failed kingdom—a Chola-era brahmadeya village federation centered on a temple complex built atop or alongside an abandoned royal capital, governed by an assembly that explicitly preserves the memory of the displaced dynasty"
---

Rajepur Janpoda, the land held by the [[affiliation-rajeprjnpd|Rajepur Janpoda]], runs forty miles along the central reaches of [[place-mahanodi|the Mahanodi]], from [[place-khandapur|Khandapur]] at the head of the irrigation works to [[place-muktoshvara|Muktoshvara]] at the burning-ground, and a boatman working upstream with a load of sugar names it by those two ends. Between them live twenty-five thousand people on a fertile floodplain in the central plain of [[place-vedyarargn|Vedyara]].

What a stranger notices first is how far the houses stand from the river. The Mahanodi moves, and the villages keep a mile back from it, on old levees and raised mounds, with the fields between. [[place-nadipada|Nadipada]], the fishing village, is the one that lives on the bank.

## Current Situation {#present}

The janpoda is the pattern that [[being-shemarajap|Shemapal Rajapali]]'s letters hold up to every kingdom that would dissolve itself, and its Dutsa carries the sabhra's word on that to the Melka and to the neighboring halls. At planting the water is divided at [[place-khandapur|Khandapur]], and the spring festival feeds its pilgrims out of the surplus while [[place-pushpaban|Pushpaban]] garlands the temple for them.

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
          AND s.data.government IN (p.address.canonical, p.documentation)
          AND NOT list_contains(coalesce(p.tags, []), 'gm')) AS "Government",
       -- No field states why a place stands where it does, so "For" projects nothing.
       NULL AS "For"
FROM entries s
LEFT JOIN market m ON m.value = s.data.market
WHERE s.type = 'place'
  AND s.subType = 'settlement'
  AND list_contains(s.data.parents, 'thalorna-note-place-rajepurjnpd')
  AND NOT list_contains(coalesce(s.tags, []), 'gm')
ORDER BY s.name.full COLLATE NOCASE
```

The table names the constituent villages and the temple-town of [[place-rajepur|Rajepur]]. Most of the janpoda lives outside them, in the hamlets and riverside farmsteads that each village answers for.

## The Fields

The cultivator villages grow the standard Vedyari mix of rice, cotton and pulse. [[place-vrihistal|Vrihistal]] is the largest of the rice villages, and [[place-mashakshetra|Mashakshetra]] on the higher ground grows the pulse that carries the janpoda through a failed rice year. One crop belongs to the janpoda alone: Mahanodi sugar, cut and boiled at [[place-gudagram|Gudagram]] and one of Rajepur's principal exports.

## The Surplus

Floodplain farming, the sugar, the manuscript trade out of the scriptoria of [[place-lipigram|Lipigram]] and the temple, and the pilgrim economy of the [[affiliation-vyalendra|Vyalendra]] temple together leave the janpoda a comfortable surplus most years. The pilgrims of the spring festival are fed from that surplus, and [[place-pushpaban|Pushpaban]] garlands the temple for them.

## Places in the Janpoda

```sql
SELECT address.slug AS _ref,
       name.full    AS "Place",
       subType      AS "Kind",
       description  AS "Overview"
FROM notes
WHERE type = 'place'
  AND list_contains(data.parents, 'thalorna-note-place-rajepurjnpd')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## See Also {#see-also}

[[affiliation-rajeprjnpd|Rajepur Janpoda]]
: the temple-republic that holds this land

[[place-vedyarargn|Vedyara Region]]
: the enclosing region

[[place-rajepur|Rajepur]]
: the temple-seat

[[place-mahanodi|The Mahanodi]]
: the river the villages keep their distance from

[[place-puranagram|Puranagram]]
: a settlement in the Rajepur Janpoda

[[place-setugram|Setugram]]
: a settlement in the Rajepur Janpoda

[[place-shitakoshta|The Cold Chamber]]
: a building in the Rajepur Janpoda

[[place-drownedcptl|The Drowned Capital]]
: a site in the Rajepur Janpoda

[[place-rushaghat|The Dust Landing]]
: a settlement in the Rajepur Janpoda

[[place-olurtaran|The Ford of the Restless Dead]]
: a site in the Rajepur Janpoda

[[place-puranastan|The Old Seat]]
: a site in the Rajepur Janpoda

[[place-palacecellar|The Palace Cellars]]
: a site in the Rajepur Janpoda

[[place-rajavalilib|The Rajavali Library]]
: a building in the Rajepur Janpoda

[[place-sandstonealtr|The Sandstone Altar]]
: a building in the Rajepur Janpoda

[[place-uttaratir|Uttaratir]]
: a settlement in the Rajepur Janpoda
