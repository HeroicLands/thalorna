---
shortcode: weapongear
name: {full: Weapons}
type: doc
subType: reference
description: "Every weapon in Thalorna, grouped by kind of arm, from swords and axes to bows, thrown weapons and siege engines."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Weapons are the arms used in combat. Each weapon is a note of its own, from swords such as the Wakizashi to thrown weapons such as the Bolas, Boomerang and Chakram. The tables below group them by kind of arm: the blades, the hafted and polearm weapons, the bows and crossbows, the thrown and flung weapons, and the shields and siege engines that the same catalog files with them.

A few weapons belong to one place or one story, and they sit in their kind's table like any other. The [[weapongear-reefspear|Reef Spear]] is the common weapon of the island's reef villages and a fishing tool first. The [[weapongear-wardensstaff|Warden's Staff]] is the mark of office of the Wardens of the Approaches. The [[weapongear-gashangmaul|Maul of Gashang]] and [[weapongear-spearishuar|the Spear of Ishuara]] are single named arms, each with a history of its own.

## What the figures mean {#figures}

The base value is what the weapon is worth in the reference Ardin, the Vilérian coin; it is a yardstick, and the price in a place is worked out from it. [[lore-valuewrks|How Value Works]] sets out how, and [[lore-vylrncrncy|Vilérian Currency]] describes the coins.

## Every weapon {#every-weapon}

```sql {section-level=3}
SELECT data.category          AS _section,
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'weapongear' AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY data.category COLLATE NOCASE, name.full COLLATE NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-projectilegear|Projectiles]]: the arrows, bolts, bullets and darts that bows, crossbows, slings and blowguns loose.
- [[doc-armorgear|Armor]]: the protective gear and clothing a person wears.
- [[doc-containergear|Containers]]: quivers, sacks, chests and other carriers.
- [[doc-concoctiongear|Concoctions]]: potions, elixirs and simples, among them a gum for dart and arrow tips.
- [[doc-miscgear|Miscellaneous Gear]]: everyday equipment and sundry goods.
- [[doc-thlbestiary|Bestiary]]: the creatures of Thalorna.
- [[homepage-root|The front page]]: every section of the setting.
