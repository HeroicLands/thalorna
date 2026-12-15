---
shortcode: lore
name: {full: Lore}
type: doc
subType: reference
description: Every lore note of Thalorna—histories, myths, deities, customs, laws, calendars, literature and the peoples—grouped by what each is about, with the guides to the setting's languages, sounds and titles.
tags: []
data: {banner: null}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Lore is what the people of Thalorna know, believe and tell: the histories of their realms, the gods they serve, the laws they live by, the calendars they count by, the songs and books they hand down, and the customs they keep.

## Where to begin {#where-to-begin}

[[doc-lnggsthlrn|Languages of Thalorna]]
: the languages spoken across the world, the polities that speak them and their linguistic heritage

[[doc-prnncthlrn|Pronouncing Thalorna]]
: how every word in every language is written in our letters and said aloud

[[doc-titlelexcn|Title Lexicon]]
: how the peoples name the same ranks and offices by different words

[[lore-commoncal|Vilérian Calendar]]
: the calendar kept from Midhalión to Eilwìth, the year every other reckoning is measured against

## Every lore note {#every-note}

Every lore note in the setting, under what it is about. A note kept for the Game Master alone is not listed here.

```sql {section-level=3}
SELECT address.slug AS _ref,
       CASE subType
         WHEN 'history' THEN 'History'
         WHEN 'deity' THEN 'Deities'
         WHEN 'theology' THEN 'Theology'
         WHEN 'cosmology' THEN 'Cosmology'
         WHEN 'spirit' THEN 'Spirits'
         WHEN 'arcana' THEN 'Arcana'
         WHEN 'culture' THEN 'Peoples'
         WHEN 'folk' THEN 'Folk and lineages'
         WHEN 'custom' THEN 'Customs'
         WHEN 'law' THEN 'Law'
         WHEN 'gathering' THEN 'Gatherings'
         WHEN 'economy' THEN 'Economy'
         WHEN 'material' THEN 'Materials'
         WHEN 'calendar' THEN 'Calendars'
         WHEN 'literature' THEN 'Literature'
         WHEN 'bestiary' THEN 'Creatures'
         ELSE 'Other lore'
       END AS _section,
       name.full    AS "Name",
       description  AS "What it holds"
FROM notes
WHERE type = 'lore' AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY _section = 'Other lore', _section COLLATE NOACCENT.NOCASE, nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-peoples|Peoples]]: the folk and the peoples, with the lands they live in.
- [[doc-affiliation|Affiliations]]: the faiths, orders and traditions whose gods and teachings the lore describes.
- [[doc-polities|Polities]]: the realms whose histories the lore records.
- [[doc-being|Beings]]: every named person in the setting, people by people.
