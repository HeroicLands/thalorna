---
shortcode: polities
name: {full: Polities}
type: doc
subType: reference
description: Every state, kingdom, empire, tribe and other political body of Thalorna, land by land, with the people of each.
tags: []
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

Each polity is listed under every land where its seat, its range or a place it governs lies, so one that crosses a border appears under both. A polity placed in none of these lands comes last under Other places. The People column names the people the polity's note states, or else the one its parent bodies or the places it rules share. A polity whose note is kept for the Game Master alone is not listed here.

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
grounds(polity, place) AS (
  SELECT p.address.canonical, p.data.seat
  FROM notes p
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
  UNION
  SELECT p.address.canonical, unnest(p.data.range)
  FROM notes p
  WHERE p.type = 'affiliation'
    AND p.subType = 'polity'
    AND NOT list_contains(coalesce(p.tags, []), 'gm')
  UNION
  SELECT g.data.government, g.address.canonical
  FROM notes g
  WHERE g.type = 'place'
    AND g.data.government IS NOT NULL
    AND NOT list_contains(coalesce(g.tags, []), 'gm')
),
placed(polity, label, ord) AS (
  SELECT DISTINCT grounds.polity, located.label, located.ord
  FROM grounds
  JOIN located ON located.place = grounds.place
)
SELECT p.address.slug AS _ref,
       coalesce(placed.label, 'Other places') AS _section,
       p.name.full AS "Polity",
       c.name.full AS "People",
       p.description AS "What it is"
FROM notes p
LEFT JOIN placed ON placed.polity = p.address.canonical
LEFT JOIN notes c ON c.address.canonical = p.data.culture AND NOT list_contains(coalesce(c.tags, []), 'gm')
WHERE p.type = 'affiliation'
  AND p.subType = 'polity'
  AND NOT list_contains(coalesce(p.tags, []), 'gm')
ORDER BY placed.ord NULLS LAST, p.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-peoples|Peoples]]: the peoples who live under these polities, with the lands they live in.
- [[doc-affiliation|Affiliations]]: the faiths, orders, guilds and other bodies that work within and across the polities.
- [[doc-companies|Companies]]: the warbands, mercenary companies, hunting bands and crews of note.
- [[doc-lnggsthlrn|Languages of Thalorna]]: the languages each polity speaks.
- [[doc-titlelexcn|Title Lexicon]]: the ranks and offices of each polity's ladder.
