---
shortcode: adventurersguides
name: {full: "Adventurer's Guides"}
type: doc
subType: reference
description: Find a people or place to play, choose a character and learn the customs a newcomer needs on the first day.
tags: []
data: {packFolder: adventurersguides}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Each Adventurer's Guide introduces a land or a people of Thalorna. Start with the story, then choose someone who grew up there or someone arriving for the first time. **Before You Go** covers practical questions such as how to greet a host and what to offer in trade. Follow the links in **Read On** for more, or go straight to the index to find a village or a guild.

Where a character creation companion is available, look for it beside the first character choices. Game Masters can follow the marked link at the end of **Read On** to a separate companion or the [[doc-thlgmdesk|Game Master Portal]].

## Where to begin {#where-to-begin}

[[doc-thlrnpllrs|What Makes Thalorna Different]] sets out nine things that set the world apart. Each of these six guides opens one of them to a party that arrives there.

[[doc-vylariaadvguide|Viléria Adventurer's Guide]]
: the year 640, in an empire living on borrowed money and borrowed silence

[[doc-kaliharaadvguide|Kalihara Adventurer's Guide]]
: the failing works, met at the boundary between the open port and the closed interior

[[doc-khelathuadvguide|Au'Khelathu Adventurer's Guide]]
: the dead and their accounts, in a river empire that keeps two ledgers

[[doc-kiichchikadvguide|Kì'ìch'chik Adventurer's Guide]]
: magic by the day and the count of the ages, where a priesthood owns the calendar

[[doc-khazrynadvguide|Khazrin Desert Adventurer's Guide]]
: where peoples meet, on the camel road the tribes sell a stretch at a time

[[doc-aelwythadvguide|Eilwìth Adventurer's Guide]]
: the peoples of the four realms and the Grukar who crossed about 20 BF and live in the island's old forest

## Every guide {#every-guide}

Every guide in the setting, by name, with what it opens.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Guide",
       description  AS "What it opens"
FROM notes
WHERE type = 'doc'
  AND subType = 'settingguide'
  AND state = 'full'
  AND documents IS NULL
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-peoples|Peoples]]: the peoples, races and lineages of the world.
- [[place-worldthlrn|The World of Thalorna]]: the shape of the world, its continents and its seas.
