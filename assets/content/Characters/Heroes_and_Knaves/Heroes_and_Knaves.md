---
shortcode: heroesknvs
name: {full: Heroes and Knaves}
type: doc
subType: reference
description: "The ready-made people of the setting, from several cultures and occupations, listed land by land with their people and their work."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The Heroes and Knaves are the ready-made people of the setting: a variety of characters from several cultures and occupations. They are gathered here by the land they live in, and each row names the people and the work of the character. A character with homes in two lands is listed under both. A character whose home lies in none of these lands comes last under Other places.

```sql {section-level=2}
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
located(place, label, ord) AS (
  SELECT up.start, m.label, m.ord
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth) = 1
),
homes(being, home) AS (
  SELECT b.address.canonical, unnest(b.data.homes)
  FROM notes b
  WHERE b.type = 'being'
    AND b.documents IS NULL
    AND list_contains(b.tags, 'heroes-and-knaves')
    AND NOT list_contains(coalesce(b.tags, []), 'gm')
),
placed(being, label, ord) AS (
  SELECT DISTINCT homes.being, located.label, located.ord
  FROM homes
  JOIN located ON located.place = homes.home
)
SELECT b.address.slug AS _ref,
       coalesce(placed.label, 'Other places') AS _section,
       b.name.full AS "Name",
       c.name.full AS "People",
       b.data.occupation AS "Occupation",
       b.description AS "Who they are"
FROM notes b
LEFT JOIN placed ON placed.being = b.address.canonical
LEFT JOIN notes c ON c.address.canonical = b.data.culture AND NOT list_contains(coalesce(c.tags, []), 'gm')
WHERE b.type = 'being'
  AND b.documents IS NULL
  AND list_contains(b.tags, 'heroes-and-knaves')
  AND NOT list_contains(coalesce(b.tags, []), 'gm')
ORDER BY placed.ord NULLS LAST, b.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-being|Beings]]: every named person in the setting, people by people.
- [[doc-heroessgrd|Heroes of Asguard]]: the heroes of the Nordlands songs and sagas.
- [[doc-peoples|Peoples]]: the folk and the peoples these characters belong to.
- [[doc-affiliation|Affiliations]]: the faiths, orders, guilds and other bodies a character can belong to.
