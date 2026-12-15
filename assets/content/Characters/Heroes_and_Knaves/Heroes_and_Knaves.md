---
shortcode: heroesknvs
name: {full: Heroes and Knaves}
type: doc
subType: reference
description: "The ready-made people of the setting, from several cultures and occupations, listed continent by continent with their land, their people and their work."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The Heroes and Knaves are the ready-made people of the setting: a variety of characters from several cultures and occupations. They are gathered here by the continent they live on, and each row names the land, the people and the work of the character.

```sql {section-level=2}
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
homes(being, home) AS (
  SELECT b.address.canonical, unnest(b.data.homes)
  FROM notes b
  WHERE b.type = 'being'
    AND list_contains(b.tags, 'heroes-and-knaves')
),
placed(being, land, continent) AS (
  SELECT DISTINCT homes.being, lands.land, lands.continent
  FROM homes
  JOIN up ON up.start = homes.home
  JOIN lands ON lands.addr = up.addr
)
SELECT b.address.slug AS _ref,
       coalesce(placed.continent, 'No home stated') AS _section,
       b.name.full AS "Name",
       placed.land AS "Land",
       c.name.full AS "People",
       b.data.occupation AS "Occupation",
       b.description AS "Who they are"
FROM notes b
LEFT JOIN placed ON placed.being = b.address.canonical
LEFT JOIN notes c ON c.address.canonical = b.data.culture
WHERE b.type = 'being'
  AND list_contains(b.tags, 'heroes-and-knaves')
ORDER BY placed.continent IS NULL, placed.continent, placed.land, b.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-being|Beings]]: every named person in the setting, people by people.
- [[doc-heroessgrd|Heroes of Asguard]]: the heroes of the Nordlands songs and sagas.
- [[doc-peoples|Peoples]]: the folk and the peoples these characters belong to.
- [[doc-affiliation|Affiliations]]: the faiths, orders, guilds and other bodies a character can belong to.
