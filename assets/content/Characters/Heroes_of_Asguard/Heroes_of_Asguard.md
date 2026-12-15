---
shortcode: heroessgrd
name: {full: Heroes of Asguard}
type: doc
subType: reference
description: "The heroes of the Nordlands songs and sagas set in the Age of Halls, with the sagas that tell of them."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The Heroes of Asguard are the heroes of the songs and sagas of the [[place-nrdlndsrgn|Nordlands]], set in the Age of Halls. They are priests, skalds, champions, thieves and necromancers, and the places of the north still count them as their own: a hall, a court and a temple each name one of them.

## Where to begin {#where-to-begin}

[[being-rlthrvrnskld|Rilthorv Runaskald]]
: the wandering skald who lifted a blight from Flurnheim, whom the [[affiliation-skldshllfrlt|Skalds' Hall of Rilthheim]] counts the best it ever had

[[being-brldsldsnsblsng|Brildselda Sun-Blessed]]
: the healer whom the temple at [[place-frodfjall|Frodfjall]] counts the most gifted it ever trained

[[being-vrldrvonhnd|Vraldorv One-Hand]]
: the itinerant judge whose standing at the [[affiliation-crtfjstctlgt|Court of Justice at Logthul]] passes to the judges who ride for it now

## The heroes {#heroes}

```sql
SELECT address.slug    AS _ref,
       name.full       AS "Name",
       data.occupation AS "Occupation",
       description     AS "What the songs tell"
FROM notes
WHERE type = 'being'
  AND documents IS NULL
  AND list_contains(tags, 'heroes-of-asguard')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## The sagas {#sagas}

The written sagas of the heroes.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Saga",
       description  AS "What it tells"
FROM notes
WHERE type <> 'being'
  AND list_contains(tags, 'heroes-of-asguard')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[affiliation-asguardian|Asguardian Pantheon]]: the northern faith that honors ten gods.
- [[lore-nordheimnclt|Nordheimn]]: the people the heroes belong to.
- [[doc-heroesknvs|Heroes and Knaves]]: the ready-made people of the setting.
- [[doc-being|Beings]]: every named person in the setting, people by people.
