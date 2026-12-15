---
shortcode: continents
name: {full: Continents}
type: doc
subType: reference
description: The continents of Thalorna, each with its lands, its population and a line on what it is, where to start among them, and the other worlds the traditions name.
tags: []
data: {banner: continentbnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The continents are the great landmasses of [[place-worldthlrn|the World of Thalorna]], and the world spreads across them from lush subtropical country through vast deserts to icy wastes. Each continent's note describes its geography and lists the regions it holds, and the notes of the settled continents go on to their peoples and their dealings with the rest of the world.

## Where to begin {#where-to-begin}

[[place-ankrscntnnt|Ankaris]] is the largest continent and the setting of nearly all recorded human history, and its lands are woven together by the Vilérian Sea, the overland trade roads and the legacy of the Vilérian Empire. Across that sea lies [[place-xerathia|Zerathia]], which shares the Midhalión basin with Ankaris and keeps in continuous contact with the northern shore. [[place-klhrcntnnt|Kalihara]], a week's sail west of Ankaris in fair weather, admits outsiders only through a few controlled ports, and [[place-kiichchik|Kì'ìch'chik]], further west still, is known in Ankaris largely through secondhand account.

## Every continent {#every-continent}

Each continent, with its lands and the population its note gives. The [[doc-regions|Regions]] page lists the regions of each land.

```sql
WITH declared(land, label, ord, link, continent, regions) AS (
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
)
SELECT c.address.slug AS _ref,
       c.name.full AS "Continent",
       (SELECT string_agg('[[place-' || d.link || '|' || d.label || ']]', ', ' ORDER BY d.ord)
        FROM declared d
        WHERE d.continent = c.shortcode) AS "Lands",
       CASE WHEN c.data.population.apparent IS NULL THEN NULL
            ELSE format('{:,}', c.data.population.apparent::BIGINT) END AS "Population",
       c.description AS "Overview"
FROM notes c
WHERE c.type = 'place'
  AND list_contains(c.tags, 'continent')
  AND NOT list_contains(coalesce(c.tags, []), 'gm')
ORDER BY c.nameSort COLLATE NOACCENT.NOCASE
```

## Other worlds and the heavens {#other-worlds}

The worlds and heavenly bodies beyond Thalorna's own ground that have notes of their own: the planes the faiths name, such as Asguard, and Thalorna's moon.

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full AS "Place",
       subType AS "Kind",
       description AS "Overview"
FROM notes
WHERE type = 'place'
  AND subType IN ('world', 'celestial')
  AND shortcode <> 'worldthlrn'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY subType DESC, nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[place-worldthlrn|The World of Thalorna]]: the shape of the world, its year, its Elder Races and its pantheons.
- [[doc-regions|Regions]]: every region, under the land it lies in, with the peoples and guides of each land.
- [[doc-setlements|Settlements]]: every city, town and village, under the land it lies in.
- [[doc-locations|Locations]]: every ruin, landmark, building, natural feature and road, under the land it lies in.
- [[doc-peoples|Peoples]]: the peoples, races and lineages of the world.
- [[doc-adventurersguides|Adventurer's Guides]]: a player and GM introduction to each land and people.
