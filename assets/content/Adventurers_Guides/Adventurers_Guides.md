---
shortcode: adventurersguides
name: {full: "Adventurer's Guides"}
type: doc
subType: reference
description: Every Adventurer's Guide, the player and GM introductions that each open one land or people of Thalorna and end with the ways a campaign begins there.
tags: []
data: {packFolder: adventurersguides}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

An Adventurer's Guide is a travel guide for play: a player and GM introduction to one culture, whether a realm, a stretch of desert or one of the peoples older than humankind. Each guide speaks to you as a newcomer, shows what makes its country its own, and ends with the ways a campaign begins there. A guide offers a way in, and the notes it links hold the detail.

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
: the peoples, on an island where the Grukar who crossed about 20 BF live in the empty third

## Every guide {#every-guide}

Every guide in the setting, by name, with what it opens.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Guide",
       description  AS "What it opens"
FROM notes
WHERE type = 'doc'
  AND subType = 'settingguide'
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-scenario|Adventures]]: campaign frames and adventures to run, gathered by the land they are set in.
- [[doc-peoples|Peoples]]: the peoples, races and lineages of the world.
- [[place-worldthlrn|The World of Thalorna]]: the shape of the world, its continents and its seas.
