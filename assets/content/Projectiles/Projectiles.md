---
shortcode: projectilegear
name: {full: Projectiles}
type: doc
subType: reference
description: "Every arrow, bolt, bullet and dart in Thalorna, grouped by kind."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Projectiles are what a ranged weapon looses: arrows, bolts, stones, bullets and darts. Each is a note of its own, named for its weight and its head, such as the Heavy Broad Arrow with its wide flanged barbs, the Light Bodkin Bolt that pierces light mail, or the Siege Stone, a dressed round shot for an engine. The tables below group them by kind.

The bows, crossbows, slings, blowguns and siege engines that loose them are on [[doc-weapongear|Weapons]]. A projectile's base value is its worth in the reference Ardin; [[lore-valuewrks|How Value Works]] sets out how a price in a place comes from it.

## Every projectile {#every-projectile}

```sql {section-level=3}
SELECT CASE subType
         WHEN 'arrow'  THEN 'Arrows'
         WHEN 'bolt'   THEN 'Bolts'
         WHEN 'bullet' THEN 'Bullets'
         WHEN 'dart'   THEN 'Darts'
         ELSE 'Other projectiles'
       END                    AS _section,
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'projectilegear' AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY _section, name.full COLLATE NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-weapongear|Weapons]]: the arms that loose them, from bows and crossbows to siege engines.
- [[doc-containergear|Containers]]: quivers and arrow bags to carry them in.
- [[doc-concoctiongear|Concoctions]]: among them a gum for dart and arrow tips.
- [[doc-armorgear|Armor]]: the protective gear worn against them.
- [[doc-miscgear|Miscellaneous Gear]]: everyday equipment and sundry goods.
- [[homepage-root|The front page]]: every section of the setting.
