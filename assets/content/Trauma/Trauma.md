---
shortcode: thltrauma
name: {full: Trauma of Thalorna}
type: doc
subType: reference
description: "Every trauma written for the setting, from fatigue and privation to fears, quirks and psychoses, grouped by kind."
tags: []
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

A trauma is a state the body or mind is left in, graded rather than contracted. The trauma notes of Thalorna cover the weariness of a long march, the want of food or water, the fear of heights, the habits of a mind, and the lasting marks of a body. Fatigue and privation notes set out their symptoms, their progression and their treatment. The notes on fears, behaviors and psychoses describe a condition at its degrees, such as a quirk, an impulse and a disorder, and what it does to the body, the thoughts and the feelings of the person who has it.

## Where to begin {#where-to-begin}

[[doc-affliction|Afflictions]]
: diseases, curses, poisons and other ailments, with catalogs of trauma beside them

[[sohl-note-doc-traumaintro|Trauma Introduction]]
: the rules for trauma

[[sohl-note-doc-fatigue|Fatigue]], [[sohl-note-doc-physclcn|Physical Condition]], [[sohl-note-doc-fear|Fear]] and [[sohl-note-doc-psychlgc|Psychological Condition]]
: the rules for each family the tables below list

## Fatigue and privation {#fatigue-and-privation}

The weariness that builds from exertion, strain and sickness; the want of food, water and air; and the harm of heat and cold.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "What it is",
       CASE data.category
         WHEN 'fatigue'       THEN 'Fatigue'
         WHEN 'physprivations' THEN 'Privations'
       END AS _section
FROM notes
WHERE type = 'trauma'
  AND subType IN ('fatigue', 'physcond')
  AND data.category IN ('fatigue', 'physprivations')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE data.category WHEN 'fatigue' THEN 1 ELSE 2 END,
         nameSort COLLATE NOACCENT.NOCASE
```

## The body {#the-body}

The disabilities and the physical features a body carries.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "What it is",
       CASE data.category
         WHEN 'physdisability' THEN 'Physical disabilities'
         WHEN 'physfeature'    THEN 'Physical features'
       END AS _section
FROM notes
WHERE type = 'trauma'
  AND subType = 'physcond'
  AND data.category IN ('physdisability', 'physfeature')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE data.category WHEN 'physdisability' THEN 1 ELSE 2 END,
         nameSort COLLATE NOACCENT.NOCASE
```

## The mind {#the-mind}

Fears, the habits and quirks a person lives with, and the psychoses.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "What it is",
       CASE data.category
         WHEN 'phobias'      THEN 'Fears'
         WHEN 'psybehavior'  THEN 'Behaviors'
         WHEN 'psypsychosis' THEN 'Psychoses'
       END AS _section
FROM notes
WHERE type = 'trauma'
  AND subType IN ('fear', 'psycond')
  AND data.category IN ('phobias', 'psybehavior', 'psypsychosis')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE data.category WHEN 'phobias' THEN 1 WHEN 'psybehavior' THEN 2 ELSE 3 END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Other trauma {#other-trauma}

Any trauma note of a kind the tables above do not list appears here, so none is missed.

```sql {allow-empty=true section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "What it is",
       coalesce(data.category, subType, 'Other') AS _section
FROM notes
WHERE type = 'trauma'
  AND documents IS NULL
  AND ( (subType IN ('fatigue', 'physcond') AND data.category IN ('fatigue', 'physprivations'))
     OR (subType = 'physcond' AND data.category IN ('physdisability', 'physfeature'))
     OR (subType IN ('fear', 'psycond') AND data.category IN ('phobias', 'psybehavior', 'psypsychosis')) ) IS NOT TRUE
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY _section COLLATE NOACCENT.NOCASE,
         nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-affliction|Afflictions]]: diseases, curses, poisons and other ailments.
- [[doc-thlskills|Skills of Thalorna]]: every skill written for the setting.
- [[doc-thlmysteries|Mysteries of Thalorna]] and [[doc-thlvehicles|Vessels of Thalorna]]: the other notes written for play.
- [[doc-being|Beings]]: the people and creatures who carry them.
