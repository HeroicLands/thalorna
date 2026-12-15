---
shortcode: thlspirits
name: {full: Spirits of Thalorna}
type: doc
subType: reference
description: "The spirits the peoples of Thalorna deal with, told by tradition: the lore of each spirit, the skill of standing with it, the traditions that keep faith with spirits, the abilities that work through them and the beings of spirit."
tags: []
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

Three peoples' notes treat their spirits as presences they deal with directly. The Áelendan keep the Kindred, the animal and place spirits who serve the Two Powers. The Nyáluba keep guides that are not gods and are not worshipped: each is venerated, appeased or warded against. The Okharik keep the zohira, emissaries of the Eternal Flame, who are dealt with at cairns rather than in temples. Each spirit is told in a lore note, and each spirit of these three peoples has a spirit-power skill, the standing a person holds with it. The tables below set the lore, the skills, the traditions, the abilities and the beings of spirit side by side, and a note added to any of them appears here by itself.

## Where to begin {#where-to-begin}

[[lore-thekindred|The Kindred]]
: the animal and place spirits who serve the Two Powers, venerated, appeased, or warded against by the Áelendan tribes, and the substance of daily religious practice

[[lore-nyalbsprts|Nyáluba Spirits]]
: the spirit guides of the Nyáluba, from totem and land to ancestor and hearth, and the three postures by which each is met

[[lore-zohira|The Intermediary Spirits]]
: the intermediary spirits of the Okharik world, tied to fertility, storms, rivers, death and the hunt

[[lore-ancstrwrshp|Ancestor Worship]]
: the dead of Tantsou posted as advocates in heaven, the household shrine and the obligations owed in both directions

## The spirits {#lore}

Every lore note about a spirit or a body of spirits, by the people it belongs to. The overview of each people's spirits comes first in its section.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Spirit",
       description  AS "What the note tells",
       CASE
         WHEN data.culture = 'thalorna-note-lore-aelendanclt'
           OR list_contains(tags, 'first-gods')  THEN 'Áelendan'
         WHEN data.culture = 'thalorna-note-lore-nyalubaclt'
           OR list_contains(tags, 'nyaluba')     THEN 'Nyáluba'
         WHEN data.culture = 'thalorna-note-lore-okharinclt'
           OR list_contains(tags, 'nkaruthar')   THEN 'Okharik'
         WHEN data.culture = 'thalorna-note-lore-nordheimnclt' THEN 'Nordheimn'
         ELSE 'Other peoples'
       END AS _section
FROM notes
WHERE type = 'lore'
  AND subType = 'spirit'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE WHEN _section = 'Other peoples' THEN 1 ELSE 0 END,
         _section COLLATE NOACCENT.NOCASE,
         CASE WHEN list_contains(tags, 'religion') THEN 0 ELSE 1 END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Standing with a spirit {#spirit-powers}

A spirit-power skill is the standing a person holds with one spirit, and each is named for its spirit.

```sql {allow-empty=true section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Spirit power",
       description  AS "What it is",
       CASE
         WHEN list_contains(tags, 'first-gods') THEN 'Áelendan'
         WHEN list_contains(tags, 'nyaluba')    THEN 'Nyáluba'
         WHEN list_contains(tags, 'nkaruthar')  THEN 'Okharik'
         ELSE 'Other peoples'
       END AS _section
FROM notes
WHERE type = 'skill'
  AND subType = 'mystical'
  AND list_contains(tags, 'spirit-power')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE WHEN _section = 'Other peoples' THEN 1 ELSE 0 END,
         _section COLLATE NOACCENT.NOCASE,
         nameSort COLLATE NOACCENT.NOCASE
```

## Traditions that keep faith with spirits {#traditions}

The spirit traditions run from the shamanic and totemic faiths of the Áelendan, Nyáluba and Okharik to the old folk faiths of Tarvénia, and include the star-reading of Iltheron and the Owl of the Serpent, a single fallen spirit. Faiths of the gods whose notes name a host of spirits are listed after them.

```sql {section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Tradition",
       description  AS "What it is",
       CASE
         WHEN subType IS DISTINCT FROM 'spirittradition'  THEN 'Faiths with a host of spirits'
         WHEN list_contains(tags, 'nyaluba')               THEN 'Nyáluba'
         WHEN data.culture = 'thalorna-note-lore-okharinclt'
           OR list_contains(tags, 'nkaruthar')             THEN 'Okharik'
         WHEN data.culture = 'thalorna-note-lore-aelendanclt'
           OR list_contains(data.parents, 'thalorna-note-affiliation-firstgods') THEN 'Áelendan'
         WHEN data.culture = 'thalorna-note-lore-tarvenanclt' THEN 'Tarvénia'
         WHEN data.culture = 'thalorna-note-lore-vylarianclt' THEN 'Vilérian'
         WHEN list_contains(tags, 'itsani')                THEN 'Itsani'
         ELSE 'Other traditions'
       END AS _section
FROM notes
WHERE type = 'affiliation'
  AND documents IS NULL
  AND (subType = 'spirittradition'
       OR (list_contains(tags, 'spirits') AND list_contains(tags, 'deity')))
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE _section
           WHEN 'Faiths with a host of spirits' THEN 2
           WHEN 'Other traditions'              THEN 1
           WHEN 'Vilérian'                        THEN 1
           WHEN 'Itsani'                           THEN 1
           ELSE 0
         END,
         _section COLLATE NOACCENT.NOCASE,
         nameSort COLLATE NOACCENT.NOCASE
```

## Working through spirits {#abilities}

The mystical abilities that act through a spirit, by kind: spirit actions done through an allied or bound spirit, spirit rites that petition the spirit world, powers a spirit confers, and innate affinities for the spirit world.

```sql {allow-empty=true section-level=3}
SELECT address.slug AS _ref,
       name.full    AS "Ability",
       description  AS "What it is",
       CASE subType
         WHEN 'spiritaction' THEN 'Spirit actions'
         WHEN 'spiritrite'   THEN 'Spirit rites'
         WHEN 'spiritpower'  THEN 'Spirit powers'
         WHEN 'spirittalent' THEN 'Spirit talents'
       END AS _section
FROM notes
WHERE type = 'mysticalability'
  AND subType IN ('spiritaction', 'spiritrite', 'spiritpower', 'spirittalent')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE subType
           WHEN 'spiritaction' THEN 1
           WHEN 'spiritrite'   THEN 2
           WHEN 'spiritpower'  THEN 3
           ELSE 4
         END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Beings of spirit {#beings}

The creatures of the Bestiary that are spirits.

```sql {allow-empty=true}
SELECT address.slug AS _ref,
       name.full    AS "Being",
       description  AS "What it is"
FROM notes
WHERE type = 'being'
  AND subType = 'creature'
  AND list_contains(tags, 'spirit')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-lore|Lore]]: every lore note, the spirits among them.
- [[doc-thlskills|Skills of Thalorna]]: the skills of every kind, the spirit powers among them.
- [[doc-mysticalability|Mystical Abilities]]: every mystical ability, by kind.
- [[doc-affiliation|Affiliations]]: the faiths, schools of magic, spirit traditions and secular bodies.
- [[doc-thlbestiary|Thalorna Bestiary]]: the creatures of Thalorna, spirits among them.
