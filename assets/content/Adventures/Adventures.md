---
shortcode: scenario
name: {full: Adventures}
type: doc
subType: reference
description: Playable adventures and modules.
tags: [draft]
data: {banner: null}
---

Playable adventures and modules.

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'scenario'
  AND subType = 'adventure'
ORDER BY name.full COLLATE NOCASE
```
