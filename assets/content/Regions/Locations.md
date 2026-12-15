---
shortcode: locations
name: {full: Locations}
type: doc
subType: reference
description: Every ruin, landmark, building, natural feature and road of Thalorna, under the land it lies in.
tags: []
data: {banner: sitebnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

A location is a named place that is neither a region nor a settlement. Four kinds share this page: **sites**, such as ruins, battlefields, holy places and lairs; **buildings**, such as temples, halls, fortresses and the works of older peoples; **natural features**, such as rivers, lakes, mountains and passes; and **roads and routes**, the roads, passes and sea lanes a journey follows. A ruin's note situates it, says what remains and tells what the people nearby believe about it.

## Where to begin {#where-to-begin}

The locations whose notes mark them as haunted, by land.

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
       r.name.full AS "Location",
       coalesce(located.label,
                'Other Places of ' || regexp_replace(continents.name, ' Continent$', ''),
                worlds.name,
                'No Land Found') AS "Land",
       r.description AS "Overview"
FROM notes r
LEFT JOIN located ON located.location = r.address.canonical
LEFT JOIN continents ON continents.start = r.address.canonical
LEFT JOIN worlds ON worlds.start = r.address.canonical
WHERE r.type = 'place'
  AND r.subType IN ('site', 'structure', 'feature', 'route')
  AND list_contains(r.tags, 'haunted')
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY located.ord NULLS LAST,
         continents.sort COLLATE NOACCENT.NOCASE NULLS LAST,
         worlds.name NULLS LAST,
         r.nameSort COLLATE NOACCENT.NOCASE
```

## Every location, by land {#by-land}

Every location, under the land of the [[doc-regions|Regions]] page it lies in, sites first, then buildings, natural features and roads. Each location goes under the nearest land up the chain of places it lies within. The Within column names the place each location lies directly inside.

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
       r.name.full AS "Location",
       CASE r.subType
         WHEN 'site' THEN 'site'
         WHEN 'structure' THEN 'building'
         WHEN 'feature' THEN 'natural feature'
         WHEN 'route' THEN 'road or route'
       END AS "Kind",
       (SELECT string_agg('[[' || w.address.slug || '|' || w.name.full || ']]', ', ' ORDER BY w.nameSort)
        FROM notes w
        WHERE list_contains(r.data.parents, w.address.canonical) AND NOT list_contains(coalesce(w.tags, []), 'gm')) AS "Within",
       r.description AS "Overview"
FROM notes r
LEFT JOIN located ON located.location = r.address.canonical
LEFT JOIN continents ON continents.start = r.address.canonical
LEFT JOIN worlds ON worlds.start = r.address.canonical
WHERE r.type = 'place'
  AND r.subType IN ('site', 'structure', 'feature', 'route')
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY located.ord NULLS LAST,
         continents.sort COLLATE NOACCENT.NOCASE NULLS LAST,
         worlds.name NULLS LAST,
         CASE r.subType WHEN 'site' THEN 1 WHEN 'structure' THEN 2 WHEN 'feature' THEN 3 ELSE 4 END,
         r.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-regions|Regions]]: every region, with the peoples and guides of each land.
- [[doc-setlements|Settlements]]: every city, town and village, under the land it lies in.
- [[doc-continents|Continents]]: the continents and the lands of each.
- [[doc-thlbestiary|Bestiary]]: the creatures a party meets in these places.
