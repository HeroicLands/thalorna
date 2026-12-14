---
shortcode: thlbestiary
name: {full: Thalorna Bestiary}
type: doc
subType: reference
description: "A categorized catalog of the creatures inhabiting the world of Thalorna, from mundane animals to spirits, elementals, and mythic beasts."
tags: []
---

## Animals

Natural creatures of [[place-worldthlrn|Thalorna]].

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'animal'
```

## Constructs

See [[lore-golemcrtr|Constructs]].

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'construct'
```

## Khezmelu

See [[lore-dreadspawncrtr|Khezmelu]].

## Elementals

See [[lore-elemcrtr|Elementals]].

## Grukar

See [[lore-grukarfolk|Grukar]].

## Talimari

See [[lore-flktalimari|Talimari Folk]]. The giant beasts kin to the Talimari are listed with the animals.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'talimari'
```

## Goblins

See [[lore-goblinfolk|Goblins]].

## Household Folk {#folk}

Small peoples of their own that live beside a household.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'folk'
```

## Undead

See [[lore-undead|Undead]].

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'helspawn'
```

## Mythic Creatures {#mythic}

Rare but fantastic creatures whose existence relies on arcane forces.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'mythic'
```

## Spirit Creatures {#spirit}

Spirits of the spirit realm that have taken on a physical form in the world.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'spirit'
```
