---
shortcode: affiliation
name: {full: Affiliations}
type: doc
subType: reference
description: Every organized body of Thalorna—religions, schools of magic, spirit traditions, and secular orders—grouped by kind, with the faiths gathered under their pantheons.
tags: []
data: {banner: organizationbnr}
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

An affiliation is any organized body a character can belong to, and belonging to
one is a standing within it rather than a label on the character. What kind of
body it is comes from its subtype.

A religion is an affiliation and nothing more than an affiliation. The
organization is recorded here; the practices of its rites are a **skill**, and
the powers it grants are **mystical abilities**. Those three are separate, and a
character may hold any of them without the others.

The states and the other bodies that rule have a page of their own,
[[doc-polities|Polities]], and the warbands, mercenary companies and crews of
note are gathered on [[doc-companies|Companies]].

## Where to begin {#where-to-begin}

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: the western tradition of twelve deities, split by the Ústaran schism between sacred forge and black flame

[[affiliation-asguardian|Asguardian Pantheon]]
: the northern faith of ten gods who stand against the close of the present age

[[affiliation-tengwouronglei|Celestial Order]]
: the Tantsou celestial bureaucracy, where gods are appointed officials and magic is classified

[[affiliation-khelathpnthn|Khelathi Pantheon]]
: the ancient faith of Au'Khelathu, built on the Weighing of a life's two accounts

## Religions and Churches {#religions}

Deity-facing traditions—pantheons, the cults of individual deities, and the
orders sworn to them. A faith or an order whose note places it within a pantheon
or a greater faith is listed under that body's name; the pantheons and the faiths
that stand alone come first.

```sql {section-level=3}
SELECT a.address.slug AS _ref,
       CASE
         WHEN p.subType IN ('faithtradition', 'order') THEN p.name.full
         ELSE 'Pantheons and faiths'
       END AS _section,
       a.name.full AS "Name",
       CASE a.subType WHEN 'order' THEN 'Order' ELSE 'Faith' END AS "Kind",
       a.description AS "Description"
FROM notes a
LEFT JOIN notes p
  ON p.address.canonical = a.data.parents[1]
 AND p.type = 'affiliation'
 AND NOT list_contains(coalesce(p.tags, []), 'gm')
WHERE a.type = 'affiliation'
  AND a.subType IN ('faithtradition', 'order')
  AND NOT list_contains(coalesce(a.tags, []), 'gm')
ORDER BY p.subType IN ('faithtradition', 'order') NULLS FIRST,
         _section COLLATE NOACCENT.NOCASE,
         a.nameSort COLLATE NOACCENT.NOCASE
```

## Schools of Magic {#magic}

Arcane traditions, including alchemical schools.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'affiliation'
  AND subType = 'arcanetradition'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## Spirit Traditions {#spirits}

Shamanic and totemic traditions, ancestor cults, and the spirit courts.

```sql
SELECT address.slug AS _ref,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'affiliation'
  AND subType = 'spirittradition'
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY nameSort COLLATE NOACCENT.NOCASE
```

## Secular Bodies {#secular}

Guilds, banks, syndicates, noble houses, military units, and the other worldly
institutions, under the kind of body each is.

```sql {section-level=3}
SELECT address.slug AS _ref,
       CASE subType
         WHEN 'guild' THEN 'Guilds'
         WHEN 'venture' THEN 'Ventures'
         WHEN 'criminal' THEN 'Criminal bodies'
         WHEN 'governmental' THEN 'Offices and institutions of government'
         WHEN 'fellowship' THEN 'Fellowships'
         WHEN 'lineage' THEN 'Lineages and noble houses'
         ELSE 'Other bodies'
       END AS _section,
       name.full    AS "Name",
       description  AS "Description"
FROM notes
WHERE type = 'affiliation'
  AND documents IS NULL
  AND coalesce(subType, '') NOT IN ('faithtradition', 'order', 'arcanetradition', 'spirittradition', 'polity')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY CASE subType
           WHEN 'guild' THEN 1
           WHEN 'venture' THEN 2
           WHEN 'criminal' THEN 3
           WHEN 'governmental' THEN 4
           WHEN 'fellowship' THEN 5
           WHEN 'lineage' THEN 6
           ELSE 7
         END,
         nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-polities|Polities]]: the realms, tribes and city-states, land by land.
- [[doc-companies|Companies]]: the warbands, mercenary companies, hunting bands and crews of note.
- [[doc-peoples|Peoples]]: the folk and the peoples whose faiths and bodies these are.
- [[doc-titlelexcn|Title Lexicon]]: the ranks of the faiths and traditions, set side by side.
- [[doc-being|Beings]]: every named person in the setting, people by people.
