---
shortcode: concoctiongear
name: {full: Concoctions}
type: doc
subType: reference
description: "Every simple, potion and elixir in Thalorna, grouped by kind and strength, with the remedies, poisons and workings they answer to."
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Concoctions are the prepared draughts and brews that a character can carry and use. They fall into three kinds: simples, potions and elixirs. Simples include washes, plasters, poultices and poisons, such as the Coral-Cut Wash, the Hive-Pitch Plaster and the Moonbacked Root Poultice. Potions come in three strengths, mild, strong and great. Elixirs are the named draughts, such as [[concoctiongear-elxmgt|Heart-of-the-Oak]], [[concoctiongear-elxego|the Silent Scribe]], [[concoctiongear-elxerp|Pirethos's Wrath]], [[concoctiongear-elxsht|the Shattering Cry]] and [[concoctiongear-elxphy|the Dispelling Draft]].

Many concoction notes say how the concoction is made, what it does and where it is lawful.

## Poisons and the afflictions they cause {#afflictions}

Some concoctions are poisons, and the note names the affliction that follows. [[concoctiongear-bitterbellbait|Bitterbell Bait]], [[concoctiongear-bitterkerneloil|Bitter Kernel Oil]] and [[concoctiongear-canopydartgum|Canopy-Dart Gum]] point to [[affliction-nrotxn|Neurotoxin]], and [[concoctiongear-aditgreenpwd|Adit Green Powder]] points to [[affliction-cytotxn|Cytotoxin]]. A remedy can point the other way: the [[concoctiongear-greilevelsague|Greilevels Ague Draught]] eases the shaking fits of [[affliction-malaria|Malaria]]. [[doc-affliction|Afflictions]] lists every disease, curse, poison and toxin.

The [[concoctiongear-feverbarkdraught|Fever-bark Draught]] points to the mystical ability [[mysticalability-hearingstone|Hearing the Stone]]. [[doc-mysticalability|Mystical Abilities]] lists them all.

## Simples {#simples}

```sql {allow-empty=true}
SELECT
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'concoctiongear'
  AND data.kind = 'simples'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOACCENT.NOCASE
```

## Potions {#potions}

Potions are filed by strength.

```sql {allow-empty=true section-level=3}
SELECT CASE data.packFolder
         WHEN 'thalorna-none-folder-mild'   THEN 'Mild potions'
         WHEN 'thalorna-none-folder-strong' THEN 'Strong potions'
         WHEN 'thalorna-none-folder-great'  THEN 'Great potions'
         ELSE 'Other potions'
       END                    AS _section,
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'concoctiongear'
  AND documents IS NULL
  AND data.kind IS DISTINCT FROM 'simples'
  AND data.kind IS DISTINCT FROM 'elixir'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE data.packFolder
           WHEN 'thalorna-none-folder-mild'   THEN 1
           WHEN 'thalorna-none-folder-strong' THEN 2
           WHEN 'thalorna-none-folder-great'  THEN 3
           ELSE 4
         END,
         name.full COLLATE NOACCENT.NOCASE
```

## Elixirs {#elixirs}

```sql {allow-empty=true}
SELECT
       address.slug           AS _ref,
       name.full              AS "Name",
       data.value             AS "Base value",
       data.weight            AS "Weight",
       description            AS "Description"
FROM notes
WHERE type = 'concoctiongear'
  AND data.kind = 'elixir'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY name.full COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-affliction|Afflictions]]: diseases, curses, poisons and other ailments.
- [[doc-mysticalability|Mystical Abilities]]: magical and supernatural powers.
- [[doc-containergear|Containers]]: the vials, flasks and jars that keep them.
- [[doc-weapongear|Weapons]] and [[doc-projectilegear|Projectiles]]: the arms of the setting.
- [[doc-armorgear|Armor]]: protective gear and clothing.
- [[doc-miscgear|Miscellaneous Gear]]: everyday equipment and sundry goods.
- [[homepage-root|The front page]]: every section of the setting.
