---
shortcode: peoples
name: {full: Peoples}
type: doc
subType: reference
description: Every folk and every people of Thalorna, the folk by kind and the peoples by the lands they live in, each with the count of its named people.
tags: []
data: {banner: peoplebnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Thalorna is not a world of humans alone. Humans are one **folk**, and the Senali, the Khazár, the Talimari, the Grukar, the dragons and others are folk of their own. Some lineages are written up beside the folk, such as the Pelwar, whose migrations gave rise to many human peoples of Ankaris. A **people** is a culture: the Vedyari, the Nordheimn and the Khelathi are peoples, each with its own beliefs, its own mores and its own idea of what a person owes. Nearly every named person in the setting is of a folk and of a people.

## Where to begin {#where-to-begin}

[[lore-humanflk|Human Folk]]
: humans in farming villages, trading towns and great cities, and among herding and wandering peoples

[[lore-pelwarpepl|Pelwar People]]
: the ancestral nomads whose migrations across Ankaris gave rise to modern kingdoms

[[lore-flksenali|Senali Folk]]
: by their own account the eldest of the speaking peoples, each bound to a living grove

[[lore-flkkhazar|Khazár Folk]]
: the Deep Folk, an eyeless elder people who sleep two years in three in cliff cities

[[lore-flkdragon|Dragon Folk]]
: a mortal people of vast souls, near whom magic comes apart

## Folk and lineages {#folk}

Every folk and every lineage written up beside them, with what sets it apart. The Named people column counts the people of the setting whose note names that folk or lineage as theirs, and is blank where none does.

```sql
SELECT f.address.slug AS _ref,
       f.name.full    AS "Folk or lineage",
       f.description  AS "What sets it apart",
       nullif(count(b.address.canonical), 0) AS "Named people"
FROM notes f
LEFT JOIN notes b
  ON b.type = 'being'
 AND b.subType <> 'creature'
 AND (b.data.species = f.address.canonical
      OR list_contains(b.data.lore, f.address.canonical))
 AND NOT list_contains(coalesce(b.tags, []), 'gm')
WHERE f.type = 'lore'
  AND f.subType = 'folk'
  AND NOT list_contains(coalesce(f.tags, []), 'gm')
GROUP BY f.address.slug, f.name.full, f.description, f.nameSort
ORDER BY f.nameSort COLLATE NOACCENT.NOCASE
```

## The peoples, land by land {#peoples}

Every people, under each land where a place states it as that place's people. A people found in two lands is listed under both. A people whose places lie outside these lands, or whom no place names, comes last under Other places. The Named people column counts the people of the setting who belong to it; [[doc-being|Beings]] lists them by name, people by people.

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
located(place, label, ord) AS (
  SELECT up.start, m.label, m.ord
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place' AND NOT list_contains(coalesce(r.tags, []), 'gm')
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth) = 1
),
placed(culture, label, ord) AS (
  SELECT DISTINCT pl.data.culture, located.label, located.ord
  FROM notes pl
  JOIN located ON located.place = pl.address.canonical
  WHERE pl.type = 'place'
    AND pl.data.culture IS NOT NULL
    AND NOT list_contains(coalesce(pl.tags, []), 'gm')
),
counts(culture, n) AS (
  SELECT b.data.culture, count(*)
  FROM notes b
  WHERE b.type = 'being'
    AND b.subType <> 'creature'
    AND b.data.culture IS NOT NULL
    AND NOT list_contains(coalesce(b.tags, []), 'gm')
  GROUP BY b.data.culture
)
SELECT c.address.slug AS _ref,
       coalesce(placed.label, 'Other places') AS _section,
       c.name.full AS "People",
       c.description AS "Who they are",
       coalesce(counts.n, 0) AS "Named people"
FROM notes c
LEFT JOIN placed ON placed.culture = c.address.canonical
LEFT JOIN counts ON counts.culture = c.address.canonical
WHERE c.type = 'lore'
  AND c.subType = 'culture'
  AND NOT list_contains(coalesce(c.tags, []), 'gm')
ORDER BY placed.ord NULLS LAST, c.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-being|Beings]]: every named person, people by people, and every creature by kind.
- [[doc-polities|Polities]]: the realms, tribes and city-states, land by land, each with its people.
- [[doc-lnggsthlrn|Languages of Thalorna]]: the languages each people speaks and the polities that speak them.
- [[doc-titlelexcn|Title Lexicon]]: the ranks and offices of each people, set side by side.
- [[doc-lore|Lore]]: the setting's myths, histories, customs and laws.
