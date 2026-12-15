---
shortcode: miscgear
name: {full: Miscellaneous Gear}
type: doc
subType: reference
description: "Everyday equipment and sundry goods in Thalorna, grouped by kind of gear, followed by the named pieces that belong to one land or people."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Miscellaneous gear is everything a person owns that is not a weapon, a piece of armor, a projectile, a container or a concoction. The notes shelve it by kind of equipment: cooking gear, lighting, food, tack, instruments, scribe's tools, religious items and jewelry, with cloth and dye, furniture, stone and natural goods besides. The spirits shelf holds ale, beer, cider, mead, wine and brandy. Each item is a note of its own.

The first part of this page lists the ordinary goods by kind. The second lists named pieces that belong to one land or people, the relics and regalia that a story is built around, grouped by the land they come from.

## Money and value {#value}

The cash shelf holds the coins that circulate as cash, among them the coins of the Vilérian Empire and the counted money of Kì'ìch'chik, which strikes no coin: the cacao bean, the jade bead and the shell strand. [[lore-vylrncrncy|Vilérian Currency]] describes the three Vilérian coins. An item's base value is its worth in the reference Ardin, the Vilérian coin, and [[lore-valuewrks|How Value Works]] sets out how a price in a place comes from it.

## Gear by kind {#by-kind}

```sql {section-level=3}
SELECT upper(left(data.category, 1)) || substr(data.category, 2)
                              AS _section,
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'miscgear'
  AND data.category IS NOT NULL
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY _section COLLATE NOACCENT.NOCASE, name.full COLLATE NOACCENT.NOCASE
```

## Named pieces of one land or people {#by-land}

```sql {allow-empty=true section-level=3}
SELECT CASE replace(data.packFolder, 'thalorna-none-folder-', '')
         WHEN 'bethua'        THEN 'Bethua'
         WHEN 'citystates'    THEN 'The city-states of Okharis'
         WHEN 'dunharadesert' THEN 'Dunhara Desert'
         WHEN 'elavendre'     THEN 'Élavendre'
         WHEN 'jenchai'       THEN 'Jenchai'
         WHEN 'khazryndesert' THEN 'Khazrin Desert'
         WHEN 'nordlands'     THEN 'Nordlands'
         WHEN 'provenzia'     THEN 'Provénzia'
         WHEN 'taruzel'       THEN 'Taruzel'
         WHEN 'tarvenia'      THEN 'Tarvénia'
         WHEN 'vylaria'       THEN 'Viléria'
         ELSE 'Other named gear'
       END
                              AS _section,
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'miscgear'
  AND documents IS NULL
  AND data.category IS NULL
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY _section = 'Other named gear', _section COLLATE NOACCENT.NOCASE,
         name.full COLLATE NOACCENT.NOCASE
```

## Gear and the mystical abilities {#abilities}

[[miscgear-tallycord|A Pilot's Tally-cord]] points to the mystical ability [[mysticalability-hearingstone|Hearing the Stone]], the answering that picks the pilots. [[doc-mysticalability|Mystical Abilities]] lists every ability, and [[doc-concoctiongear|Concoctions]] holds the draughts that point to abilities and afflictions.

## Elsewhere in Thalorna {#elsewhere}

- [[doc-weapongear|Weapons]], [[doc-projectilegear|Projectiles]] and [[doc-armorgear|Armor]]: the arms and protective gear.
- [[doc-containergear|Containers]]: sacks, packs, chests and jars.
- [[doc-concoctiongear|Concoctions]]: simples, potions and elixirs.
- [[doc-mysticalability|Mystical Abilities]]: magical and supernatural powers.
- [[doc-affliction|Afflictions]]: diseases, curses, poisons and other ailments.
- [[homepage-root|The front page]]: every section of the setting.
