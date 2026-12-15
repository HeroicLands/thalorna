---
shortcode: goblinfolk
name: {full: Goblins, en: [The Cunning Tricksters]}
type: lore
subType: folk
description: "Small, cunning and fiercely individualistic followers of a trickster god, who thrive on chaos and rarely cooperate even with each other."
tags: []
data: {english: {demonym: "Goblin", reading: "GOB-lin"}}
---

## Overview

Goblins are small, mischievous creatures known for cunning, stealth and guile. They follow their trickster god and thrive on chaos and deception. They live in many kinds of country, from deep caves to dense, shadowy forest, and their pointed features, sharp claws and skin tones blend into their surroundings.

Goblins are fiercely individualistic and rarely cooperate, even when met in groups: each one uses the chaos and confusion around it for its own gain. They lie and deceive with ease, set traps, and ambush unwary prey. Their weapons are often simple, and often poisoned. Lurking in the underbrush or hiding in the shadows, unpredictable and treacherous, goblins are a constant nuisance and danger to adventurers.

```sql
SELECT address.slug                   AS _ref,
       name.full                      AS "Name",
       shortcode                      AS "Shortcode",
       sohl.system.body.weight.base   AS "Weight",
       sohl.system.body.bodyScaleBase AS "BodyScale",
       description                    AS "Description"
FROM notes
WHERE type = 'being'
  AND data.category = 'goblin'
  AND NOT list_contains(coalesce(tags, []), 'gm')
```
