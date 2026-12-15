---
shortcode: containergear
name: {full: Containers}
type: doc
subType: reference
description: "Every sack, pack, pouch, chest, jar and vial in Thalorna, listed by name."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Containers are sacks, packs, pouches and the other things that carry or hold. Each is a note of its own, named for the kind of vessel and then its material and size: a canvas sack sized for a porter's load, a belt pouch, a leather quiver worn across the back, a wide-mouthed ceramic jar for an apothecary's balms, a thumb-sized glass vial for a single dose. Chests, trunks and lockboxes keep goods in one place; alembics, aludels, beakers and crucibles are the vessels of the still and the workshop.

Names lead with the kind of container, so the table runs in alphabetical order and each kind sits together. A container's base value is its worth in the reference Ardin, the Vilérian coin; [[lore-valuewrks|How Value Works]] sets out how a price in a place comes from it.

## Every container {#every-container}

```sql
SELECT address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'containergear' AND NOT list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
ORDER BY name.full COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-projectilegear|Projectiles]]: the arrows and bolts that quivers and arrow bags hold.
- [[doc-concoctiongear|Concoctions]]: the potions, elixirs and simples that vials, flasks and jars keep.
- [[doc-miscgear|Miscellaneous Gear]]: lamps, cooking gear, expedition kit and other everyday equipment.
- [[doc-weapongear|Weapons]]: the arms of the setting.
- [[doc-armorgear|Armor]]: protective gear and clothing.
- [[homepage-root|The front page]]: every section of the setting.
