---
shortcode: peoples
name: {full: Peoples}
type: doc
subType: reference
description: Every folk and every people of Thalorna, the folk by kind and the peoples by the continent and the lands their places lie in, each with the count of its named people.
tags: [draft]
data: {banner: peoplebnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Thalorna is not a world of humans alone. A **folk** is a kind of being that speaks, keeps customs and raises children: humans are one folk, and the Senali, the Khazár, the Talimari, the Grukar, the dragons and others are folk of their own. Some lineages are written up beside the folk, such as the Pelwar, whose migrations gave rise to many human peoples of Ankaris. A **people** is a culture: the Vedyari, the Nordheimn and the Khelathi are peoples, each with its own beliefs, its own mores and its own idea of what a person owes. Nearly every named person in the setting is of a folk and of a people.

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

Every folk and every lineage written up beside them, with what sets it apart. The Named people column counts the people of the setting who are of that folk.

```sql
SELECT f.address.slug AS _ref,
       f.name.full    AS "Folk or lineage",
       f.description  AS "What sets it apart",
       count(b.address.canonical) AS "Named people"
FROM notes f
LEFT JOIN notes b
  ON b.type = 'being'
 AND b.subType <> 'creature'
 AND b.data.species = f.address.canonical
WHERE f.type = 'lore'
  AND f.subType = 'folk'
GROUP BY f.address.slug, f.name.full, f.description, f.nameSort
ORDER BY f.nameSort COLLATE NOACCENT.NOCASE
```

## The peoples, continent by continent {#peoples}

Every people, under each continent where a place states it as that place's people. A people found on two continents is listed under both. The Lands column names the lands those places lie in, and the Named people column counts the people of the setting who belong to it; [[doc-being|Beings]] lists them by name, people by people.

```sql {section-level=3}
WITH RECURSIVE edges(child, parent) AS (
  SELECT c.address.canonical, unnest(c.data.parents)
  FROM notes c
  WHERE c.type = 'place'
),
up(start, addr) AS (
  SELECT p.address.canonical, p.address.canonical
  FROM notes p
  WHERE p.type = 'place'
  UNION
  SELECT up.start, edges.parent
  FROM up
  JOIN edges ON edges.child = up.addr
),
lands(addr, land, continent) AS (
  SELECT r.address.canonical, r.name.full, c.name.full
  FROM notes r
  JOIN edges ON edges.child = r.address.canonical
  JOIN notes c ON c.address.canonical = edges.parent
  WHERE r.type = 'place'
    AND r.subType = 'region'
    AND c.type = 'place'
    AND list_contains(c.tags, 'continent')
),
placed(culture, land, continent) AS (
  SELECT DISTINCT pl.data.culture, lands.land, lands.continent
  FROM notes pl
  JOIN up ON up.start = pl.address.canonical
  JOIN lands ON lands.addr = up.addr
  WHERE pl.type = 'place'
    AND pl.data.culture IS NOT NULL
),
members(culture, n) AS (
  SELECT b.data.culture, count(*)
  FROM notes b
  WHERE b.type = 'being'
    AND b.subType <> 'creature'
    AND b.data.culture IS NOT NULL
  GROUP BY b.data.culture
)
SELECT c.address.slug AS _ref,
       coalesce(placed.continent, 'No land stated') AS _section,
       c.name.full AS "People",
       array_to_string(list_sort(list_distinct(list(placed.land))), ', ') AS "Lands",
       c.description AS "Who they are",
       coalesce(any_value(members.n), 0) AS "Named people"
FROM notes c
LEFT JOIN placed ON placed.culture = c.address.canonical
LEFT JOIN members ON members.culture = c.address.canonical
WHERE c.type = 'lore'
  AND c.subType = 'culture'
GROUP BY c.address.slug, placed.continent, c.name.full, c.description, c.nameSort
ORDER BY placed.continent IS NULL, placed.continent, c.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-being|Beings]]: every named person, people by people, and every creature by kind.
- [[doc-polities|Polities]]: the realms, tribes and city-states, land by land, each with its people.
- [[doc-lnggsthlrn|Languages of Thalorna]]: the languages each people speaks and the polities that speak them.
- [[doc-titlelexcn|Title Lexicon]]: the ranks and offices of each people, set side by side.
- [[doc-lore|Lore]]: the setting's myths, histories, customs and laws.
