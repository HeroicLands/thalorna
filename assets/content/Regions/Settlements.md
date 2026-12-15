---
shortcode: setlements
name: {full: Settlements}
type: doc
subType: reference
description: Every city, town, village and encampment of Thalorna, under the land it lies in, with its size and the region around it.
tags: [draft]
data: {banner: settlementbnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

A settlement is a place people live: a metropolis, a city, a town, a village, a hamlet or an encampment. Each settlement's note says where it lies, who lives there, who governs it and how its people make a living. Every settlement answers to a government its note names, and a quarter or ward of a larger place is a district of it. This page lists every settlement in the setting under the land it lies in, with each city district under its land and its city named in the Within column.

## Where to begin {#where-to-begin}

The settlements whose notes mark them as a capital or a metropolis, largest first. Population is the figure each note gives.

```sql
WITH RECURSIVE edges(child, parent) AS (
  SELECT c.address.canonical, unnest(c.data.parents)
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
up(start, addr, depth) AS (
  SELECT p.address.canonical, p.address.canonical, 0
  FROM notes p
  WHERE p.type = 'place' AND NOT list_contains(coalesce(p.tags, []), 'gm')
  UNION
  SELECT up.start, edges.parent, up.depth + 1
  FROM up
  JOIN edges ON edges.child = up.addr
),
declared(land, label, ord, link, continent, regions) AS (
  VALUES ('aureldia', 'Aureldia', 1, 'aureldirgn', 'ankrscntnnt', ['aureldirgn']),
         ('elavendre', 'Élavendre', 2, 'elavendre', 'ankrscntnnt', ['elavendre']),
         ('provenzia', 'Provénzia', 3, 'provenzrgn', 'ankrscntnnt', ['provenzrgn']),
         ('tarvenia', 'Tarvénia', 4, 'tarvenirgn', 'ankrscntnnt', ['tarvenirgn']),
         ('kalipsa-aelwyth', 'Kalipsa and Eilwìth', 5, 'calypsaisle', 'ankrscntnnt', ['eilwith', 'calypsaisle']),
         ('hellad', 'Hellád', 6, 'heladrgn', 'ankrscntnnt', ['heladrgn']),
         ('midhalion', 'Midhalión', 7, 'midhalnrgn', 'ankrscntnnt', ['midhalnrgn', 'vylariargn', 'taruzelrgn']),
         ('velanthia', 'Velanthia', 8, 'velanthrgn', 'ankrscntnnt', ['velanthrgn']),
         ('grukarholm', 'Grukarholm', 9, 'grkrhlmrgn', 'ankrscntnnt', ['grkrhlmrgn']),
         ('nordlands', 'Nordlands', 10, 'nrdlndsrgn', 'ankrscntnnt', ['nrdlndsrgn']),
         ('vristwald', 'Vristwald', 11, 'vrystwald', 'ankrscntnnt', ['vrystwald']),
         ('dunhara', 'Dunhara', 12, 'dunharargn', 'ankrscntnnt', ['dunharargn']),
         ('vedyara', 'Vedyara', 13, 'vedyarargn', 'ankrscntnnt', ['vedyarargn', 'graznmntns']),
         ('khazryn', 'Khazrin Desert', 14, 'khzryndsrtrgn', 'ankrscntnnt', ['khzryndsrtrgn']),
         ('tantsou', 'Tantsou', 15, 'tantsouregin', 'ankrscntnnt', ['tantsouregin', 'blackwilds']),
         ('jenchai', 'Jenchai', 16, 'jenchairgn', 'ankrscntnnt', ['jenchairgn']),
         ('zerathia', 'Zerathia', 17, 'xerathia', 'xerathia', ['nrthrnfrtlrgn', 'cntrlrnfrsts', 'sthmrchsrgn', 'sthrnsvnhs', 'velkhara']),
         ('kalihara', 'Kalihara', 18, 'kaliharargn', 'klhrcntnnt', ['kaliharargn']),
         ('kiichchik', 'Kì''ìch''chik', 19, 'kiichchik', 'kiichchik', ['northkiichchik', 'centralkiichchik', 'southkiichchik'])
),
members(land, label, ord, link, continent, region) AS (
  SELECT land, label, ord, link, continent, unnest(regions)
  FROM declared
),
located(location, label, ord, link) AS (
  SELECT up.start, m.label, m.ord, m.link
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth, m.ord) = 1
),
continents(start, name, sort) AS (
  SELECT up.start, min(c.name.full), min(c.nameSort)
  FROM up
  JOIN notes c ON c.address.canonical = up.addr AND NOT list_contains(coalesce(c.tags, []), 'gm')
  WHERE c.type = 'place'
    AND list_contains(c.tags, 'continent')
  GROUP BY up.start
),
worlds(start, name) AS (
  SELECT up.start, min(w.name.full)
  FROM up
  JOIN notes w ON w.address.canonical = up.addr AND NOT list_contains(coalesce(w.tags, []), 'gm')
  WHERE w.type = 'place'
    AND w.subType = 'world'
    AND w.shortcode <> 'worldthlrn'
  GROUP BY up.start
)
SELECT r.address.slug AS _ref,
       r.name.full AS "Settlement",
       coalesce(located.label,
                'Other Places of ' || regexp_replace(continents.name, ' Continent$', ''),
                worlds.name,
                'No Land Found') AS "Land",
       r.data.type AS "Kind",
       CASE WHEN r.data.population.apparent IS NULL THEN NULL
            ELSE format('{:,}', r.data.population.apparent::BIGINT) END AS "Population"
FROM notes r
LEFT JOIN located ON located.location = r.address.canonical
LEFT JOIN continents ON continents.start = r.address.canonical
LEFT JOIN worlds ON worlds.start = r.address.canonical
WHERE r.type = 'place'
  AND r.subType = 'settlement'
  AND (r.data.type = 'metropolis' OR list_contains(r.tags, 'capital'))
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY r.data.population.apparent DESC NULLS LAST, r.nameSort COLLATE NOACCENT.NOCASE
```

## Every settlement, by land {#by-land}

Every settlement and district, under the land of the [[doc-regions|Regions]] page it lies in. Each settlement goes under the nearest land up the chain of places it lies within. The Within column names the region or place each settlement lies directly inside.

```sql {section-level=3}
WITH RECURSIVE edges(child, parent) AS (
  SELECT c.address.canonical, unnest(c.data.parents)
  FROM notes c
  WHERE c.type = 'place' AND NOT list_contains(coalesce(c.tags, []), 'gm')
),
up(start, addr, depth) AS (
  SELECT p.address.canonical, p.address.canonical, 0
  FROM notes p
  WHERE p.type = 'place' AND NOT list_contains(coalesce(p.tags, []), 'gm')
  UNION
  SELECT up.start, edges.parent, up.depth + 1
  FROM up
  JOIN edges ON edges.child = up.addr
),
declared(land, label, ord, link, continent, regions) AS (
  VALUES ('aureldia', 'Aureldia', 1, 'aureldirgn', 'ankrscntnnt', ['aureldirgn']),
         ('elavendre', 'Élavendre', 2, 'elavendre', 'ankrscntnnt', ['elavendre']),
         ('provenzia', 'Provénzia', 3, 'provenzrgn', 'ankrscntnnt', ['provenzrgn']),
         ('tarvenia', 'Tarvénia', 4, 'tarvenirgn', 'ankrscntnnt', ['tarvenirgn']),
         ('kalipsa-aelwyth', 'Kalipsa and Eilwìth', 5, 'calypsaisle', 'ankrscntnnt', ['eilwith', 'calypsaisle']),
         ('hellad', 'Hellád', 6, 'heladrgn', 'ankrscntnnt', ['heladrgn']),
         ('midhalion', 'Midhalión', 7, 'midhalnrgn', 'ankrscntnnt', ['midhalnrgn', 'vylariargn', 'taruzelrgn']),
         ('velanthia', 'Velanthia', 8, 'velanthrgn', 'ankrscntnnt', ['velanthrgn']),
         ('grukarholm', 'Grukarholm', 9, 'grkrhlmrgn', 'ankrscntnnt', ['grkrhlmrgn']),
         ('nordlands', 'Nordlands', 10, 'nrdlndsrgn', 'ankrscntnnt', ['nrdlndsrgn']),
         ('vristwald', 'Vristwald', 11, 'vrystwald', 'ankrscntnnt', ['vrystwald']),
         ('dunhara', 'Dunhara', 12, 'dunharargn', 'ankrscntnnt', ['dunharargn']),
         ('vedyara', 'Vedyara', 13, 'vedyarargn', 'ankrscntnnt', ['vedyarargn', 'graznmntns']),
         ('khazryn', 'Khazrin Desert', 14, 'khzryndsrtrgn', 'ankrscntnnt', ['khzryndsrtrgn']),
         ('tantsou', 'Tantsou', 15, 'tantsouregin', 'ankrscntnnt', ['tantsouregin', 'blackwilds']),
         ('jenchai', 'Jenchai', 16, 'jenchairgn', 'ankrscntnnt', ['jenchairgn']),
         ('zerathia', 'Zerathia', 17, 'xerathia', 'xerathia', ['nrthrnfrtlrgn', 'cntrlrnfrsts', 'sthmrchsrgn', 'sthrnsvnhs', 'velkhara']),
         ('kalihara', 'Kalihara', 18, 'kaliharargn', 'klhrcntnnt', ['kaliharargn']),
         ('kiichchik', 'Kì''ìch''chik', 19, 'kiichchik', 'kiichchik', ['northkiichchik', 'centralkiichchik', 'southkiichchik'])
),
members(land, label, ord, link, continent, region) AS (
  SELECT land, label, ord, link, continent, unnest(regions)
  FROM declared
),
located(location, label, ord, link) AS (
  SELECT up.start, m.label, m.ord, m.link
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth, m.ord) = 1
),
continents(start, name, sort) AS (
  SELECT up.start, min(c.name.full), min(c.nameSort)
  FROM up
  JOIN notes c ON c.address.canonical = up.addr AND NOT list_contains(coalesce(c.tags, []), 'gm')
  WHERE c.type = 'place'
    AND list_contains(c.tags, 'continent')
  GROUP BY up.start
),
worlds(start, name) AS (
  SELECT up.start, min(w.name.full)
  FROM up
  JOIN notes w ON w.address.canonical = up.addr AND NOT list_contains(coalesce(w.tags, []), 'gm')
  WHERE w.type = 'place'
    AND w.subType = 'world'
    AND w.shortcode <> 'worldthlrn'
  GROUP BY up.start
)
SELECT coalesce(located.label,
                'Other Places of ' || regexp_replace(continents.name, ' Continent$', ''),
                worlds.name,
                'No Land Found') AS _section,
       r.address.slug AS _ref,
       r.name.full AS "Settlement",
       coalesce(r.data.type, r.subType) AS "Kind",
       CASE WHEN r.data.population.apparent IS NULL THEN NULL
            ELSE format('{:,}', r.data.population.apparent::BIGINT) END AS "Population",
       (SELECT string_agg('[[' || w.address.slug || '|' || w.name.full || ']]', ', ' ORDER BY w.nameSort)
        FROM notes w
        WHERE list_contains(r.data.parents, w.address.canonical) AND NOT list_contains(coalesce(w.tags, []), 'gm')) AS "Within",
       r.description AS "Overview"
FROM notes r
LEFT JOIN located ON located.location = r.address.canonical
LEFT JOIN continents ON continents.start = r.address.canonical
LEFT JOIN worlds ON worlds.start = r.address.canonical
WHERE r.type = 'place'
  AND r.subType IN ('settlement', 'district')
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY located.ord NULLS LAST,
         continents.sort COLLATE NOACCENT.NOCASE NULLS LAST,
         worlds.name NULLS LAST,
         r.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-regions|Regions]]: every region, with the peoples and guides of each land.
- [[doc-locations|Locations]]: every ruin, landmark, building, natural feature and road, under the land it lies in.
- [[doc-continents|Continents]]: the continents and the lands of each.
- [[doc-polities|Polities]]: the realms and governments that hold these settlements.
- [[doc-adventurersguides|Adventurer's Guides]]: a player and GM introduction to each land and people.
