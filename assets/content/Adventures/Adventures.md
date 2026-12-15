---
shortcode: scenario
name: {full: Adventures}
type: doc
subType: reference
description: The hub for Thalorna's playable adventures and campaign frames, grouped by land, with a start-here five.
tags: [draft, gm]
data: {banner: null}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Every playable adventure and campaign frame in the setting, gathered by the land it is set in. An **adventure** is one scenario a party can play in a few sessions. A **campaign frame** is a season or a standing trouble within which several adventures run. Adventures are Game Master material, and each is a spoiler as a whole.

## Start here {#start-here}

Five adventures that run without a campaign frame, each set in a different land.

| Adventure                                                      | Land        | Summary                                                                                                                                                                                                                     |
| -------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [[scenario-tlldskfrd\|The Toll You Will Not Miss]]             | Élavendre   | A ford rises only for the length of a dusk, and its keeper asks each traveler for something they will not miss until they reach the far bank.                                                                               |
| [[scenario-vrshhllcnnthr\|The Verse the Hall Cannot Hear]]     | Nordlands   | A master skald is killed on the road to Rilthheim, and his apprentice means to recite his whole saga at the Skaldating, though the standing repertoire has a gap where one verse belongs and a jarl wants it left that way. |
| [[scenario-kptdeadsorhupur\|A Lamp Offered by Dry Hands]]      | Vedyara     | A causeway of steady lamps runs into a forest city at dusk, and the courteous dead who tend them hold out a flame to every traveler.                                                                                        |
| [[scenario-hshcrclslnt\|The Hush at the Heart of the Wood]]    | Zerathia    | Deep in the forest lies a circle where nothing grows and no bird calls, and at dusk the forest's dead walk out of its silence.                                                                                              |
| [[scenario-waterunderthethrice\|Water Under the Thrice-Built]] | Kì'ìch'chik | A rescue beneath Lishep'ikum's sweating platform, where the party chooses between opening a buried drain, bracing a trapped mason's refuge and clearing the eastern plazas.                                                 |

Each of these five is listed again under its own land below.

## The lands {#lands}

The lands these adventures are set in, each linked to the note that describes it. An adventure is filed under every land its places lie in, so one that crosses a border appears under both.

<!-- The `declared` values list copies the `lands:` map of utils/outline-registry.yaml. The three SQL tables on this page each carry a copy, and all three must match the registry. -->

```sql
WITH RECURSIVE edges(child, parent) AS (
  SELECT c.address.canonical, unnest(c.data.parents)
  FROM notes c
  WHERE c.type = 'place'
),
up(start, addr, depth) AS (
  SELECT p.address.canonical, p.address.canonical, 0
  FROM notes p
  WHERE p.type = 'place'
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
located(location, land, label, ord, link, continent) AS (
  SELECT up.start, m.land, m.label, m.ord, m.link, m.continent
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place'
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth) = 1
),
settings(scenario, location) AS (
  SELECT s.address.canonical, unnest(s.data.locations)
  FROM notes s
  WHERE s.type = 'scenario'
),
placed(scenario, land, label, ord, link, continent) AS (
  SELECT DISTINCT settings.scenario, located.land, located.label, located.ord, located.link, located.continent
  FROM settings
  JOIN located ON located.location = settings.location
)
SELECT _ref, "Land", "Continent", "About the land"
FROM (
  SELECT DISTINCT 'place-' || placed.link AS _ref,
         placed.label AS "Land",
         c.name.full AS "Continent",
         l.description AS "About the land",
         placed.ord AS ord
  FROM placed
  JOIN notes l ON l.type = 'place' AND l.shortcode = placed.link
  JOIN notes c ON c.type = 'place' AND c.shortcode = placed.continent
)
ORDER BY ord, "Land" COLLATE NOACCENT.NOCASE
```

## Campaign frames {#campaign-frames}

A campaign frame sets a season of trouble in one land or across several, and the adventures that run within it name it in their Frame column below.

<!-- The `declared` values list copies the `lands:` map of utils/outline-registry.yaml. The three SQL tables on this page each carry a copy, and all three must match the registry. -->

```sql
WITH RECURSIVE edges(child, parent) AS (
  SELECT c.address.canonical, unnest(c.data.parents)
  FROM notes c
  WHERE c.type = 'place'
),
up(start, addr, depth) AS (
  SELECT p.address.canonical, p.address.canonical, 0
  FROM notes p
  WHERE p.type = 'place'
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
located(location, land, label, ord, link, continent) AS (
  SELECT up.start, m.land, m.label, m.ord, m.link, m.continent
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place'
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth) = 1
),
settings(scenario, location) AS (
  SELECT s.address.canonical, unnest(s.data.locations)
  FROM notes s
  WHERE s.type = 'scenario'
),
placed(scenario, land, label, ord, link, continent) AS (
  SELECT DISTINCT settings.scenario, located.land, located.label, located.ord, located.link, located.continent
  FROM settings
  JOIN located ON located.location = settings.location
)
SELECT s.address.slug AS _ref,
       s.name.full AS "Campaign frame",
       array_to_string(list_sort(list_distinct(list(placed.label))), ', ') AS "Lands",
       s.description AS "Summary"
FROM notes s
LEFT JOIN placed ON placed.scenario = s.address.canonical
WHERE s.type = 'scenario'
  AND s.subType = 'campaign'
GROUP BY s.address.slug, s.name.full, s.description, s.nameSort
ORDER BY min(placed.ord), "Lands", s.nameSort COLLATE NOACCENT.NOCASE
```

## Adventures by land {#by-land}

The Frame column names the campaign frame an adventure runs within, and the After column the adventure it continues from.

<!-- The `declared` values list copies the `lands:` map of utils/outline-registry.yaml. The three SQL tables on this page each carry a copy, and all three must match the registry. -->

```sql {section-level=3}
WITH RECURSIVE edges(child, parent) AS (
  SELECT c.address.canonical, unnest(c.data.parents)
  FROM notes c
  WHERE c.type = 'place'
),
up(start, addr, depth) AS (
  SELECT p.address.canonical, p.address.canonical, 0
  FROM notes p
  WHERE p.type = 'place'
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
located(location, land, label, ord, link, continent) AS (
  SELECT up.start, m.land, m.label, m.ord, m.link, m.continent
  FROM up
  JOIN notes r ON r.address.canonical = up.addr AND r.type = 'place'
  JOIN members m ON m.region = r.shortcode
  QUALIFY row_number() OVER (PARTITION BY up.start ORDER BY up.depth) = 1
),
settings(scenario, location) AS (
  SELECT s.address.canonical, unnest(s.data.locations)
  FROM notes s
  WHERE s.type = 'scenario'
),
placed(scenario, land, label, ord, link, continent) AS (
  SELECT DISTINCT settings.scenario, located.land, located.label, located.ord, located.link, located.continent
  FROM settings
  JOIN located ON located.location = settings.location
),
frames(scenario, frame) AS (
  SELECT s.address.canonical, string_agg(f.name.full, ', ' ORDER BY f.name.full)
  FROM notes s
  JOIN notes f ON list_contains(s.data.parents, f.address.canonical)
  WHERE s.type = 'scenario'
    AND f.type = 'scenario'
  GROUP BY s.address.canonical
),
afters(scenario, after) AS (
  SELECT s.address.canonical, string_agg(a.name.full, ', ' ORDER BY a.name.full)
  FROM notes s
  JOIN notes a ON list_contains(s.data.follows, a.address.canonical)
  WHERE s.type = 'scenario'
    AND a.type = 'scenario'
  GROUP BY s.address.canonical
)
SELECT coalesce(placed.label, 'Other Places') AS _section,
       s.address.slug AS _ref,
       s.name.full AS "Adventure",
       frames.frame AS "Frame",
       afters.after AS "After",
       s.description AS "Summary"
FROM notes s
LEFT JOIN placed ON placed.scenario = s.address.canonical
LEFT JOIN frames ON frames.scenario = s.address.canonical
LEFT JOIN afters ON afters.scenario = s.address.canonical
WHERE s.type = 'scenario'
  AND s.subType = 'adventure'
ORDER BY placed.ord NULLS LAST, _section, s.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-adventurersguides|Adventurer's Guides]]: a player and GM introduction to each land and people, ending with the ways a campaign begins there.
- [[doc-thlrnpllrs|What Makes Thalorna Different]]: nine things that set the world apart, each with a hook a party can follow.
- [[doc-regions|Regions]]: the lands these adventures are set in.
