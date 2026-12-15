---
shortcode: zmrhdhsncnttns
name: {full: Zemor Hodhis Incantations}
type: lore
subType: arcana
description: "A catalog of the incantations of the Six Ways, grouped by the six currents of the arcane and the central mastery of Kentra, with their levels and effects."
tags: [lore, arcane, zemor-hodhis]
data: {packFolder: affiliationszemorhodhis, culture: vylarianclt}
---

The incantations of [[affiliation-zemorhodhis|The Six Ways]], the Zemor Hodhis, are grouped below by the six currents of the arcane. [[affiliation-kentra|Kentra]] stands at the center of their seal: mastery of all six, rather than a seventh current. Each list gives the incantations in order of level, with a brief account of their effects.

## Pirethos (Fire)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'pirethos'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## Zefaris (Air)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'zefaris'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## Fisera (Earth)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'fisera'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## Hidalis (Water)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'hidalis'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## Sideris (Metal)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'sideris'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## Neumenos (Spirit)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'neumenos'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## Kentra (The Center)

```sql
SELECT address.slug          AS _ref,
       name.full             AS "Name",
       sohl.system.levelBase AS "Level",
       description           AS "Description"
FROM notes
WHERE type = 'mysticalability'
  AND subType = 'arcaneincantation'
  AND sohl.system.assocSkillCode = 'kentra'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY sohl.system.levelBase, name.full COLLATE NOCASE
```

## See Also {#see-also}

[[affiliation-zemorhodhis|Zemor Hodhis]]
: the six currents and the Thizaron

[[affiliation-kentra|Kentra]]
: the mastery of all six currents
