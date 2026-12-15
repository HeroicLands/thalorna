---
shortcode: regions
name: {full: Regions}
type: doc
subType: reference
description: Every region of Thalorna, from the great lands of each continent to the provinces, valleys, mountains and seas within them, grouped by continent and land.
tags: []
data: {banner: regionbnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

A region in Thalorna is land defined by its geography or its people: a realm's heartland, a province, a valley, a mountain range, a desert or a sea. Regions nest inside one another. The setting is divided into **lands**, such as Aureldia, the Nordlands, Vedyara or Zerathia, each made of one or more great regions, and a place belongs to the nearest land above it. The [[doc-setlements|Settlements]] and [[doc-locations|Locations]] pages use the same lands. This page lists every region in the setting under its land.

## Where to begin {#where-to-begin}

Five regions, each told in a line from its own note.

[[place-aureldirgn|Aureldia]]
: the western heartland of the Aureldian faiths, a mosaic of kingdoms, city-states and island realms bound by the Twelve rather than by crown

[[place-midhalnrgn|Midhalión]]
: the polities ringing the Vilérian Sea, successor-lands of the old Vilérian Empire

[[place-aukhelathrgq|Au'Khelathu]]
: the great river valley and delta of Zerathia's northern shore, and the seat of the Empire of Au'Khelathu

[[place-khzryndsrtrgn|The Khazrin Desert]]
: the largest and emptiest country of Ankaris, crossed by one camel road that the tribes sell by the mile

[[place-centralkiichchik|Central Kì'ìch'chik]]
: four realms of pyramid-cities, observatories and trade roads bound by one priesthood

## The lands, by continent {#lands}

Each continent's lands, with the great regions that make up each one, the peoples and cultures named by the notes of the regions within it, and the Adventurer's Guides written for the culture of any place within it.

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
),
regions(land, lore, culture) AS (
  SELECT d.land, r.data.lore, r.data.culture
  FROM notes r
  JOIN located ON located.location = r.address.canonical
  JOIN declared d ON d.ord = located.ord
  WHERE r.type = 'place'
    AND r.subType = 'region'
    AND NOT list_contains(coalesce(r.tags, []), 'gm')
),
cultures(land, culture) AS (
  SELECT DISTINCT d.land, r.data.culture
  FROM notes r
  JOIN located ON located.location = r.address.canonical
  JOIN declared d ON d.ord = located.ord
  WHERE r.type = 'place'
    AND r.data.culture IS NOT NULL
    AND NOT list_contains(coalesce(r.tags, []), 'gm')
)
SELECT regexp_replace(c.name.full, ' Continent$', '') AS _section,
       'place-' || d.link AS _ref,
       d.label AS "Land",
       (SELECT string_agg('[[' || r.address.slug || '|' || r.name.full || ']]', ', ' ORDER BY r.nameSort)
        FROM members m
        JOIN notes r ON r.type = 'place' AND r.shortcode = m.region AND NOT list_contains(coalesce(r.tags, []), 'gm')
        WHERE m.land = d.land) AS "Regions",
       (SELECT string_agg('[[' || x.slug || '|' || x.name || ']]', ', ' ORDER BY x.name)
        FROM (SELECT DISTINCT f.address.slug AS slug, f.name.full AS name
              FROM regions g
              JOIN notes f ON f.type = 'lore'
                          AND f.subType IN ('folk', 'culture')
                          AND (list_contains(g.lore, f.address.canonical) OR f.address.canonical = g.culture)
                          AND NOT list_contains(coalesce(f.tags, []), 'gm')
              WHERE g.land = d.land) x) AS "Peoples",
       (SELECT string_agg('[[' || x.slug || '|' || x.name || ']]', ', ' ORDER BY x.name)
        FROM (SELECT DISTINCT a.address.slug AS slug, a.name.full AS name
              FROM cultures g
              JOIN notes a ON a.type = 'doc'
                          AND a.subType = 'settingguide'
                          AND a.data.culture = g.culture
                          AND NOT list_contains(coalesce(a.tags, []), 'gm')
              WHERE g.land = d.land) x) AS "Guides",
       l.description AS "Overview"
FROM declared d
JOIN notes c ON c.type = 'place' AND c.shortcode = d.continent AND NOT list_contains(coalesce(c.tags, []), 'gm')
JOIN notes l ON l.type = 'place' AND l.shortcode = d.link AND NOT list_contains(coalesce(l.tags, []), 'gm')
ORDER BY d.ord
```

A guide whose culture no place within a land names, such as the Talimari guide, is listed with every other guide on the [[doc-adventurersguides|Adventurer's Guides]] page.

## Every region, by land {#by-land}

Every region, under the nearest land above it, with the land's own region first. The Within column names the places each region lies directly inside. After the lands come the continents with the seas and other regions that lie in no land, then the regions of other worlds, then any region for which no land is found.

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
       r.name.full AS "Region",
       (SELECT string_agg('[[' || w.address.slug || '|' || w.name.full || ']]', ', ' ORDER BY w.nameSort)
        FROM notes w
        WHERE list_contains(r.data.parents, w.address.canonical) AND NOT list_contains(coalesce(w.tags, []), 'gm')) AS "Within",
       r.description AS "Overview"
FROM notes r
LEFT JOIN located ON located.location = r.address.canonical
LEFT JOIN continents ON continents.start = r.address.canonical
LEFT JOIN worlds ON worlds.start = r.address.canonical
WHERE r.type = 'place'
  AND r.subType = 'region'
  AND NOT list_contains(coalesce(r.tags, []), 'gm')
ORDER BY located.ord NULLS LAST,
         continents.sort COLLATE NOACCENT.NOCASE NULLS LAST,
         worlds.name NULLS LAST,
         r.shortcode = located.link DESC,
         r.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-continents|Continents]]: the continents and the lands of each.
- [[doc-setlements|Settlements]]: every city, town and village, under the land it lies in.
- [[doc-locations|Locations]]: every ruin, landmark, building, natural feature and road, under the land it lies in.
- [[place-worldthlrn|The World of Thalorna]]: the shape of the world, its continents and its seas.
- [[doc-peoples|Peoples]]: the peoples, races and lineages of the world.
- [[doc-adventurersguides|Adventurer's Guides]]: a player and GM introduction to each land and people.
