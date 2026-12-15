---
shortcode: mysticalability
name: {full: Mystical Abilities}
type: doc
subType: reference
description: Magical and supernatural powers.
tags: []
data: {banner: packagebuild-none-image-mysticalabilitybnr}
---

## Arcane Incantation

Arcane incantations are divided by tradition.

- [[lore-chumtsena|Ch'um Ts'ena]]
- [[lore-khelunulekha|Khelunu Lekhau]]
- [[lore-wanduo|Wandwo]]
- [[affiliation-zemorhodhis|Zemor Hodhis]]

### Standard Petitions

A request beyond the standard petitions is a [[mysticalability-bespokepetition|Bespoke Petition]], drafted for one particular case.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'petition'
  AND shortcode <> 'bespokepetition'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Khelunu Lekhau

The Khelathi forms are spoken or set down with [[skill-lekhau|Lekhau]], and the House of the [[lore-khelunulekha|Khelunu Lekhau]] a lekhau belongs to decides which of them are lawfully theirs to set. A form written for one case is [[mysticalability-composedform|A Composed Form]].

#### Standing Forms

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'lekhau'
  AND shortcode <> 'composedform'
  AND NOT list_contains(tags, 'lekhau-restricted')
  AND data.assocAffiliation <> 'thalorna-note-affiliation-garzelgut'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

#### Restricted Forms

A restricted form is held by the Khel-Gebu, and setting one lawfully needs the named assent of a Wer Khel-Gebu, recorded at [[place-khelunu|Khelunu]]. Plague of the Red Land is taught and never lawfully worked, and no named assent makes a setting of it lawful. Rot of the Seventh Day is a form of [[lore-zelgut|Zelgút]] with a lawful use, and it is listed here.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'lekhau'
  AND list_contains(tags, 'lekhau-restricted')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

#### Forms of Zelgút

The forms of [[lore-zelgut|Zelgút]] listed here are taught so that the realm can ward against them, and working any of them is a capital matter.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'lekhau'
  AND data.assocAffiliation = 'thalorna-note-affiliation-garzelgut'
  AND NOT list_contains(tags, 'lekhau-restricted')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

### Incantation Hidalis

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'hidalis'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Incantation Kentra

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'kentra'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Incantation Neumenos

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'neumenos'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Incantation Fisera

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'fisera'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Incantation Pirethos

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'pirethos'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Incantation Sideris

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'sideris'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

### Incantation Zefaris

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'zefaris'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Arcane Talent

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM entries
WHERE type = 'mysticalability'
  AND subType = 'arcanetalent'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Shamanic Rite

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'shamanicrite'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Itsani Day-Table Workings

The set forms listed here are spoken with [[skill-speaking|Speaking]], each where and when its form allows, and the branch a priest serves decides which of them he is taught. Each branch's ritual skill is its worship of its god. A working at a city's scale is described under [[mysticalability-itsgreatworkings|Great Workings]].

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND documents IS NULL
  AND list_contains(tags, 'itsani-day-working')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Ritual Action

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'ritualaction'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Spirit Action

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'spiritaction'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Spirit Power

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'spiritpower'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Benediction

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'benediction'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Divine Devotion

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'divinedevotion'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Spirit Talent

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'spirittalent'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Alchemy

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'alchemy'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```

## Divination

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'divination'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```
