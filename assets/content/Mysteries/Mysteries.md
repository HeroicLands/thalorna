---
shortcode: thlmysteries
name: {full: Mysteries of Thalorna}
type: doc
subType: reference
description: "The birthsigns of the Iltheron, the Star Circle under which every child of the Vilérian lands is born, each with what it gives and what it withholds, and every other mystery of the setting."
tags: []
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

The mystery notes of Thalorna are chiefly its birthsigns, the wheel of signs of the [[affiliation-astrokyklos|Iltheron]]. Each sign pairs a gift with a lack: the Ox lends steadiness of hand and patience of mind, and the deeper mysteries come to its children only with labor. A sign's note ends in a table of the six elements, naming the skills each element claims and the adjustment to effective mastery level (EML) the sign gives.

## Where to begin {#where-to-begin}

[[affiliation-astrokyklos|The Iltheron]]
: the Star Circle, the Vilérian wheel of twelve signs under which every child is born, and the temple-licensed star-readers who cast a nativity from the hour and place of birth

[[sohl-note-doc-brthsgn|Birthsign]]
: the rule for the wheel of signs and for what the six elements each claim

## Every mystery {#every-mystery}

Every mystery note, the birthsigns first. A birthsign's description names the creature or thing it is named for and the gift and the lack it brings.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Mystery",
       description  AS "What it is",
       CASE subType
         WHEN 'birthsign' THEN 'Birthsigns'
         ELSE 'Other mysteries'
       END AS _section
FROM notes
WHERE type = 'mystery' AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY CASE subType WHEN 'birthsign' THEN 1 ELSE 2 END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Running mysteries at the table {#for-the-gm}

:::secret
The [[doc-thlgmdesk|Thalorna Game Master Portal]] is the Game Master's page. It leads to evidence and optional campaign readings for the world's unresolved mysteries.
:::

## Elsewhere in Thalorna {#elsewhere}

- [[doc-thlskills|Skills of Thalorna]]: the skills a birthsign raises and lowers.
- [[doc-thltrauma|Trauma of Thalorna]] and [[doc-thlvehicles|Vessels of Thalorna]]: the other notes written for play.
- [[doc-mysticalability|Mystical abilities]]: magical and supernatural powers.
- [[doc-lore|Lore]]: myths, legends and background.
