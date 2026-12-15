---
shortcode: polities
name: {full: Polities}
type: doc
subType: reference
description: Every state, kingdom, empire, tribe and other political body of Thalorna, land by land, with its people and its seat.
tags: [draft]
data: {banner: null}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

A polity is a body that rules: an empire, a kingdom, a city-state, a league of cities, a temple-republic, a confederation of tribes. Its note says who governs it and how, who lives under it and how it stands with its neighbors. A polity is separate from the land it rules, and the land's own note describes the country itself.

## Where to begin {#where-to-begin}

[[affiliation-vylarinmpr|Vilérian Empire]]
: the declining empire of the Vilérian peninsula, four provinces under an Orzas, a Senate and the Thordimalon

[[affiliation-kngdmprvnz|Kingdom of Provénzia]]
: the chartered kingdom of Aureldia's southwest, whose king reigns under the Charter of Rights

[[affiliation-byzarianlg|Bizarian League]]
: five city-states at the crossroads of east and west, bound by a commercial pact

[[affiliation-janpdsvdyr|Janpodas of Vedyara]]
: the loose confederation of Vedyara's village-cluster temple-republics

[[affiliation-nylbtrblntn|Nyáluba Tribal Nation]]
: five clan-nations of the Southern Savannahs, bound by the ancient Long Pact

## Polities, land by land {#by-land}

Each polity is listed under every land where its seat, its range or a place it governs lies, so one that crosses a border appears under both. The lands come continent by continent. The People column names the people the polity's note gives it. A polity whose note is kept for the Game Master alone is not listed here.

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
grounds(polity, place) AS (
  SELECT p.address.canonical, p.data.seat
  FROM notes p
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
  UNION
  SELECT p.address.canonical, unnest(p.data.range)
  FROM notes p
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
  UNION
  SELECT g.data.government, g.address.canonical
  FROM notes g
  WHERE g.type = 'place'
    AND g.data.government IS NOT NULL
),
placed(polity, land, continent) AS (
  SELECT DISTINCT grounds.polity, lands.land, lands.continent
  FROM grounds
  JOIN up ON up.start = grounds.place
  JOIN lands ON lands.addr = up.addr
)
SELECT p.address.slug AS _ref,
       coalesce(placed.land, 'No land stated') AS _section,
       p.name.full AS "Polity",
       c.name.full AS "People",
       s.name.full AS "Seat",
       p.description AS "What it is"
FROM notes p
LEFT JOIN placed ON placed.polity = p.address.canonical
LEFT JOIN notes c ON c.address.canonical = p.data.culture
LEFT JOIN notes s ON s.address.canonical = p.data.seat
WHERE p.type = 'affiliation'
  AND p.subType = 'polity'
ORDER BY placed.continent IS NULL, placed.continent, placed.land, p.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-peoples|Peoples]]: the peoples who live under these polities, with the lands they live in.
- [[doc-affiliation|Affiliations]]: the faiths, orders, guilds and other bodies that work within and across the polities.
- [[doc-companies|Companies]]: the warbands, mercenary companies, hunting bands and crews of note.
- [[doc-lnggsthlrn|Languages of Thalorna]]: the languages each polity speaks.
- [[doc-titlelexcn|Title Lexicon]]: the ranks and offices of each polity's ladder.
