---
shortcode: thleverything
name: {full: Everything Else}
type: doc
subType: reference
description: Every compendium folder of Thalorna, grouped under the folder it sits in, and every note of a kind that no section page lists.
tags: []
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

This page gathers what the section pages leave out. The first part lists the folders of the Thalorna compendiums. Each folder has a page on the site that describes what it gathers. The second part lists every note of a kind that no section page lists.

## Every folder {#every-folder}

Every folder, under the top-level folder it sits in, with the folder that holds it. The Notes column counts the notes filed directly in the folder, without those in the folders beneath it.

```sql {section-level=3}
WITH RECURSIVE folders AS (
  SELECT address.canonical AS folder,
         name.full AS name,
         nameSort,
         CASE WHEN json_type(to_json(data.parent)) = 'OBJECT'
              THEN to_json(data.parent) ->> 'default'
              ELSE to_json(data.parent) ->> '$'
         END AS parent
  FROM notes
  WHERE type = 'folder'
    AND NOT list_contains(coalesce(tags, []), 'gm')
),
linked AS (
  SELECT f.folder, f.name, f.nameSort, p.folder AS parent, p.name AS parent_name
  FROM folders f
  LEFT JOIN folders p ON p.folder = f.parent
),
tops(folder, top) AS (
  SELECT folder, folder FROM linked WHERE parent IS NULL
  UNION ALL
  SELECT l.folder, t.top FROM linked l JOIN tops t ON l.parent = t.folder
),
filed AS (
  SELECT data.packFolder AS folder, count(*) AS n
  FROM notes
  WHERE documents IS NULL
    AND asset IS NULL
    AND NOT list_contains(coalesce(tags, []), 'gm')
    AND data.packFolder IS NOT NULL
  GROUP BY 1
)
SELECT top_folder.name AS _section,
       address.slug AS _ref,
       l.name AS "Folder",
       l.parent_name AS "Within",
       coalesce(filed.n, 0) AS "Notes"
FROM linked l
JOIN tops t ON t.folder = l.folder
JOIN linked top_folder ON top_folder.folder = t.top
JOIN notes ON notes.address.canonical = l.folder
LEFT JOIN filed ON filed.folder = l.folder
ORDER BY top_folder.nameSort COLLATE NOACCENT.NOCASE,
         l.parent IS NOT NULL,
         l.nameSort COLLATE NOACCENT.NOCASE
```

## Notes of other kinds {#other-kinds}

Every note of a kind that no section page lists, under its type and subtype. A new kind of note appears here until a section page lists it.

<!-- Coverage manifest: the covered (type, subType) list below names every kind a section page lists. When a new section index page is added, add the kinds it lists here; a kind left off appears in this table. -->

```sql {section-level=3 allow-empty=true}
WITH covered(type, subType) AS (
  VALUES ('affiliation', 'arcanetradition'), ('affiliation', 'criminal'),
         ('affiliation', 'faithtradition'), ('affiliation', 'fellowship'),
         ('affiliation', 'governmental'), ('affiliation', 'guild'),
         ('affiliation', 'lineage'), ('affiliation', 'order'),
         ('affiliation', 'polity'), ('affiliation', 'spirittradition'),
         ('affiliation', 'venture'),
         ('affliction', 'disease'), ('affliction', 'poisontoxin'),
         ('armorgear', NULL),
         ('being', 'character'), ('being', 'creature'), ('being', 'npc'),
         ('concoctiongear', 'elixir'), ('concoctiongear', 'exotic'),
         ('concoctiongear', 'mundane'),
         ('containergear', NULL),
         ('doc', 'reference'), ('doc', 'settingguide'),
         ('lore', 'arcana'), ('lore', 'bestiary'), ('lore', 'calendar'),
         ('lore', 'cosmology'), ('lore', 'culture'), ('lore', 'custom'),
         ('lore', 'deity'), ('lore', 'economy'), ('lore', 'folk'),
         ('lore', 'gathering'), ('lore', 'history'), ('lore', 'law'),
         ('lore', 'literature'), ('lore', 'material'), ('lore', 'spirit'),
         ('lore', 'theology'),
         ('miscgear', NULL),
         ('mystery', 'birthsign'),
         ('mysticalability', 'alchemy'), ('mysticalability', 'arcaneincantation'),
         ('mysticalability', 'arcanetalent'), ('mysticalability', 'divination'),
         ('mysticalability', 'spiritaction'),
         ('place', 'district'), ('place', 'feature'), ('place', 'region'),
         ('place', 'route'), ('place', 'settlement'), ('place', 'site'),
         ('place', 'structure'), ('place', 'world'),
         ('projectilegear', 'arrow'), ('projectilegear', 'bolt'),
         ('projectilegear', 'bullet'), ('projectilegear', 'dart'),
         ('scenario', 'adventure'), ('scenario', 'campaign'),
         ('skill', 'combat'), ('skill', 'combattechnique'), ('skill', 'language'),
         ('skill', 'lore'), ('skill', 'mystical'), ('skill', 'script'),
         ('trauma', 'fatigue'), ('trauma', 'fear'), ('trauma', 'physcond'),
         ('trauma', 'psycond'),
         ('vehicle', NULL),
         ('weapongear', NULL)
)
SELECT upper(n.type[1]) || n.type[2:] || coalesce(': ' || n.subType, '') AS _section,
       n.address.slug AS _ref,
       n.name.full AS "Name",
       n.description AS "About"
FROM notes n
ANTI JOIN covered c
  ON c.type = n.type AND c.subType IS NOT DISTINCT FROM n.subType
WHERE n.type NOT IN ('folder', 'homepage')
  AND n.documents IS NULL
  AND n.asset IS NULL
  AND NOT list_contains(coalesce(n.tags, []), 'gm')
ORDER BY n.type, n.subType NULLS FIRST, n.nameSort COLLATE NOACCENT.NOCASE
```

## Elsewhere in Thalorna {#elsewhere}

- [[doc-reference|References]]: reference material for the setting.
- [[doc-lore|Lore]]: myths, legends and background.
- [[doc-adventurersguides|Adventurer's Guides]]: an introduction to each land and people.
