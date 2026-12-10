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

## Campaign Frames

Campaign frames, each a season or a standing trouble within which several
adventures run.

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'scenario'
  AND subType = 'campaign'
ORDER BY name.full COLLATE NOCASE
```

## Adventures

Single adventures. An adventure that a campaign frame names shows that frame in
its infobox.

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'scenario'
  AND subType = 'adventure'
ORDER BY name.full COLLATE NOCASE
```
