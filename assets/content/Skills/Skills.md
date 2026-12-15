---
shortcode: thlskills
name: {full: Skills of Thalorna}
type: doc
subType: reference
description: "Every skill written for the setting: the fighting arts, scripts and lore, the rituals of each faith, and the spirit powers, with the languages listed on their own page."
tags: []
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The skill notes of Thalorna fall into five families: combat skills with their techniques, scripts, lore skills, mystical skills, and languages. Mystical skills are the ritual of each faith, the incantations of the arcane ways, and the standing a person holds with a spirit. Languages are many enough to have a page of their own, [[doc-lnggsthlrn|Languages of Thalorna]], and are left out of the tables below.

## Where to begin {#where-to-begin}

[[doc-lnggsthlrn|Languages of Thalorna]]
: the languages spoken across Thalorna, the polities that speak them and their linguistic heritage

[[doc-mysticalability|Mystical Abilities]]
: magical and supernatural powers

[[doc-prnncthlrn|Pronouncing Thalorna]]
: how to say the names and words of Thalorna's tongues using ordinary letters

[[doc-thlmysteries|Mysteries of Thalorna]]
: the birthsigns, each of which raises some skills and lowers others

## Fighting arts, scripts and lore {#arts}

Combat skills with their techniques, the scripts people write in, the lore skills that keep a people's memory, and any skill of another kind that is not mystical or a language.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Skill",
       description  AS "What it is",
       CASE subType
         WHEN 'combat'          THEN 'Combat skills'
         WHEN 'combattechnique' THEN 'Combat techniques'
         WHEN 'lore'            THEN 'Lore skills'
         WHEN 'script'          THEN 'Scripts'
         ELSE 'Other skills'
       END AS _section
FROM notes
WHERE type = 'skill'
  AND documents IS NULL
  AND subType IS DISTINCT FROM 'mystical'
  AND subType IS DISTINCT FROM 'language'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE subType
           WHEN 'combat'          THEN 1
           WHEN 'combattechnique' THEN 2
           WHEN 'lore'            THEN 3
           WHEN 'script'          THEN 4
           ELSE 5
         END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Spirit powers {#spirit-powers}

A spirit power is the standing a person holds with one spirit. Each is named for its spirit, and the spirits themselves are told in [[doc-lore|Lore]].

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Spirit power",
       description  AS "What it is",
       CASE
         WHEN list_contains(tags, 'first-gods') THEN 'Áelendan'
         WHEN list_contains(tags, 'nyaluba')    THEN 'Nyáluba'
         WHEN list_contains(tags, 'nkaruthar')  THEN 'Okharik'
         ELSE 'Other peoples'
       END AS _section
FROM notes
WHERE type = 'skill'
  AND subType = 'mystical'
  AND list_contains(tags, 'spirit-power')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY _section COLLATE NOACCENT.NOCASE,
         nameSort COLLATE NOACCENT.NOCASE
```

## Rituals and incantations {#rituals}

The ritual skill of each faith and the incantation skills of the arcane ways, grouped by the pantheon or tradition that teaches them and named for the affiliation that carries it. A mystical skill that carries no tradition tag falls under Other mystical skills.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Skill",
       description  AS "What it is",
       CASE
         WHEN list_contains(tags, 'asguardian')         THEN 'Asguardian Pantheon'
         WHEN list_contains(tags, 'ashalan')            THEN 'The Twelve of the Flame'
         WHEN list_contains(tags, 'aureldian')          THEN 'Aureldian Pantheon'
         WHEN list_contains(tags, 'itsani')             THEN 'Itsani Pantheon'
         WHEN list_contains(tags, 'gethunu-lekhau')     THEN 'Khelunu Lekhau'
         WHEN list_contains(tags, 'khelathi')           THEN 'Khelathi Pantheon'
         WHEN list_contains(tags, 'nkaruthar')          THEN 'The Eternal Flame'
         WHEN list_contains(tags, 'celestial-pantheon')
           OR list_contains(tags, 'tengwou')            THEN 'Celestial Order'
         WHEN list_contains(tags, 'tharivaan')          THEN 'The Living Whole'
         WHEN list_contains(tags, 'varnuka')            THEN 'Varnuka Pantheon'
         WHEN list_contains(tags, 'zemor-hodhis')       THEN 'The Six Ways'
         ELSE 'Other mystical skills'
       END AS _section
FROM notes
WHERE type = 'skill'
  AND subType = 'mystical'
  AND NOT list_contains(tags, 'spirit-power')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE WHEN _section = 'Other mystical skills' THEN 1 ELSE 0 END,
         _section COLLATE NOACCENT.NOCASE,
         nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-lnggsthlrn|Languages of Thalorna]]: the languages, which this page leaves to their own index.
- [[doc-affiliation|Affiliations]]: the pantheons, orders and houses that teach these skills.
- [[doc-peoples|Peoples]]: the peoples whose arts and speech these are.
- [[doc-thlvehicles|Vessels of Thalorna]], [[doc-thltrauma|Trauma of Thalorna]] and [[doc-thlmysteries|Mysteries of Thalorna]]: the other notes written for play.
