---
shortcode: being
name: {full: Beings}
type: doc
subType: reference
description: Every being of Thalorna, the named people gathered by the people they belong to with their work, and the creatures by kind.
tags: []
data: {banner: characterbnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Every being across [[place-worldthlrn|the lands of Thalorna]] and beyond: the people whose choices shape the world's ongoing history, and the beasts, spirits, and monsters that share it with them. Each person is listed under the people they belong to, with the work they do. A being whose note is kept for the Game Master alone is not listed here.

## Where to begin {#where-to-begin}

[[doc-heroesknvs|Heroes and Knaves]]
: the ready-made people of the setting, listed land by land

[[doc-heroessgrd|Heroes of Asguard]]
: the heroes of the Nordlands songs and sagas

[[doc-peoples|Peoples]]
: every folk and every people, with the lands they live in

[[doc-thlbestiary|Thalorna Bestiary]]
: the creatures of the world in their categories, from mundane animals to spirits, elementals and mythic beasts

## People, by the people they belong to {#people}

Every named person, under the people their note gives them.

```sql {section-level=3}
SELECT b.address.slug AS _ref,
       coalesce(c.name.full, 'No people stated') AS _section,
       b.name.full AS "Name",
       b.data.occupation AS "Occupation",
       b.description AS "Who they are"
FROM notes b
LEFT JOIN notes c ON c.address.canonical = b.data.culture AND NOT list_contains(coalesce(c.tags, []), 'gm')
WHERE b.type = 'being'
  AND b.subType <> 'creature'
  AND NOT list_contains(coalesce(b.tags, []), 'gm')
ORDER BY c.nameSort IS NULL, c.nameSort COLLATE NOACCENT.NOCASE, b.nameSort COLLATE NOACCENT.NOCASE
```

## Creatures, by kind {#creatures}

Every creature, under the kind its note gives it. The [[doc-thlbestiary|Thalorna Bestiary]] sets out the same creatures with their weight and size.

```sql {section-level=3}
SELECT address.slug AS _ref,
       CASE data.category
         WHEN 'animal' THEN 'Animals'
         WHEN 'construct' THEN 'Constructs'
         WHEN 'dreadspawn' THEN 'Khezmelu'
         WHEN 'elemental' THEN 'Elementals'
         WHEN 'folk' THEN 'Folk'
         WHEN 'goblin' THEN 'Goblins'
         WHEN 'grukar' THEN 'Grukar'
         WHEN 'helspawn' THEN 'Helspawn'
         WHEN 'mythic' THEN 'Mythic creatures'
         WHEN 'shadowspawn' THEN 'Shadowspawn'
         WHEN 'spirit' THEN 'Spirits'
         WHEN 'talimari' THEN 'Talimari'
         WHEN 'talimari-animal' THEN 'Beasts kin to the Talimari'
         ELSE 'Other creatures'
       END AS _section,
       name.full AS "Name",
       description AS "What it is"
FROM notes
WHERE type = 'being'
  AND subType = 'creature'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY _section = 'Other creatures', _section COLLATE NOACCENT.NOCASE, nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-peoples|Peoples]]: the folk and the peoples these beings belong to.
- [[doc-affiliation|Affiliations]]: the faiths, orders, guilds and other bodies people belong to.
- [[doc-polities|Polities]]: the realms, tribes and city-states, land by land.
- [[doc-companies|Companies]]: bands, crews and companies of named people.
- [[doc-titlelexcn|Title Lexicon]]: what a person's rank or office is called among each people.
