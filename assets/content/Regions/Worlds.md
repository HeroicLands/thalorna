---
shortcode: worlds
name: {full: Worlds}
type: doc
subType: reference
description: The worlds of the Heroic Lands multiverse.
tags: [draft]
data: {banner: null}
---

The worlds of the Heroic Lands multiverse.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'place'
  AND subType = 'world'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOCASE
```
