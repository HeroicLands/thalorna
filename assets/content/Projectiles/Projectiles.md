---
shortcode: projectilegear
name: {full: Projectiles}
type: doc
subType: reference
description: "Projectiles - arrows, stones, bolts, etc."
---

Projectiles - arrows, stones, bolts, etc.

```sql
SELECT address.slug           AS _ref,
       name.full              AS "Name",
       data.value  AS "Value",
       data.weight AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'projectilegear'
ORDER BY name.full COLLATE NOCASE
```
