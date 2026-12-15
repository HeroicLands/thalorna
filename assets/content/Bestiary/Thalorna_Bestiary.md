---
shortcode: thlbestiary
name: {full: Thalorna Bestiary}
type: doc
subType: reference
description: "A categorized catalog of the creatures inhabiting the world of Thalorna, from mundane animals to spirits, elementals, and mythic beasts."
tags: []
---

## Animals

Natural creatures of [[place-worldthlrn|Thalorna]] only. Nothing made, raised or mythic is listed here.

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

Things a mage has made to move, of clay, stone, iron or dead flesh, with no will of their own. See [[lore-golemcrtr|Constructs]].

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

See [[lore-dreadspawncrtr|Khezmelu]]. The made drakes are listed here and with the mythic creatures.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND list_contains(tags, 'dreadspawn')
```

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

## Talimari Animals

The animals the Talimari keep to tow, carry, ride, guard and hunt, and the pests and predators of their grounds. See [[lore-tlmrgrnds|Talimari Tended Grounds]] and [[lore-tlmrrounds|Talimari Rounds and Transport]].

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'talimari-animal'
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

The dead bound back into motion by necrotic force. See [[lore-undead|Undead]].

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

Rare creatures of legendary scale or kind, such as the dragons and the drakes, set apart from the ordinary animals. A drake that was made is also a khezmel and is listed both here and under Khezmelu.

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

## Shadow-spawn {#shadowspawn}

The creatures that those who hold the account of the Shadow count as its work. See [[lore-shadowspawn|Shadow-spawn]], which also gathers four creatures listed under Spirit Creatures below.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'shadowspawn'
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
