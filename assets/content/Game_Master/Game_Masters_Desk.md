---
shortcode: thlgmdesk
name: {full: The Game Master's Desk}
type: doc
subType: reference
description: The Game Master's landing page for Thalorna, with the adventures, the readings of the world's mysteries and every note written for the Game Master alone, then the section pages players read.
tags: [gm]
---

<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

**[[doc-thalorna|What your players see]]**: the front page of Thalorna, which opens the setting to players.

This page is for the Game Master. Its first half gathers what is written for you alone: the adventures and campaign frames, the readings of the world's unresolved mysteries, and every other note tagged as Game Master material. Its second half lists the section pages your players read, so you can move between the two.

## For the Game Master {#for-the-gm}

### What Game Master material is {#gm-material}

- **A note written for the Game Master alone** carries the `gm` tag. The site shows such a note with a banner that says it is Game Master material. In Foundry VTT its documents sit in the ordinary journals, actors and items compendiums, beside every other note's.
- **An adventure is Game Master material as a whole.** Its truth is stated plainly, with no secret sections. A plain quotation in an adventure is text to read or paraphrase to the players, and its tips and warnings speak to you.
- **Every note without the `gm` tag separates the player's view from yours.** What would spoil play sits in secret sections and secret blocks. Foundry shows them to the Game Master alone. On the site a secret is a spoiler that stays hidden until the reader chooses to show it.

### Where to start {#where-to-start}

[[doc-scenario|Adventures]]
: every adventure and campaign frame, gathered by the land it is set in, opening with five adventures that run without a campaign frame, each in a different land

[[doc-mysteriesgm|Running Thalorna's Mysteries (GM)]]
: evidence and optional campaign readings for the world's unresolved mysteries, offered as tools for a campaign and not as answers established for Thalorna

### Every Game Master note {#every-gm-note}

How many notes of each kind are written for the Game Master alone.

```sql
SELECT type     AS "Type",
       subType  AS "Kind",
       count(*) AS "Notes"
FROM notes
WHERE list_contains(coalesce(tags, []), 'gm')
  AND documents IS NULL
GROUP BY type, subType
ORDER BY CASE type WHEN 'scenario' THEN 1 WHEN 'doc' THEN 2 WHEN 'being' THEN 3
                   WHEN 'affiliation' THEN 4 WHEN 'lore' THEN 5 WHEN 'place' THEN 6
                   ELSE 7 END,
         type, subType NULLS FIRST
```

Every note written for the Game Master alone, grouped by type. The heading of each group gives its count.

```sql {section-level=4}
WITH gm AS (
  SELECT *,
         CASE type
           WHEN 'scenario' THEN 'Adventures and campaign frames'
           WHEN 'doc' THEN 'Game Master pages'
           WHEN 'being' THEN 'People and creatures'
           WHEN 'affiliation' THEN 'Affiliations'
           WHEN 'lore' THEN 'Lore'
           WHEN 'place' THEN 'Places'
           ELSE upper(type[1]) || type[2:]
         END AS label,
         CASE type WHEN 'scenario' THEN 1 WHEN 'doc' THEN 2 WHEN 'being' THEN 3
                   WHEN 'affiliation' THEN 4 WHEN 'lore' THEN 5 WHEN 'place' THEN 6
                   ELSE 7 END AS ord
  FROM notes
  WHERE list_contains(coalesce(tags, []), 'gm')
    AND documents IS NULL
)
SELECT label || ' (' || count(*) OVER (PARTITION BY type) || ')' AS _section,
       address.slug AS _ref,
       name.full    AS "Name",
       subType      AS "Kind",
       description  AS "About"
FROM gm
ORDER BY ord, type, subType NULLS FIRST, nameSort COLLATE NOACCENT.NOCASE
```

---

## What your players see {#players}

The section pages for players, one line each.

<!-- Mirror of the Every section list on Welcome to Thalorna, without its For Game Masters section, which points here: update both. -->

### Guides

- [[doc-adventurersguides|Adventurer's Guides]]: an introduction to each land and people

### The world

- [[place-ankrscntnnt|Ankaris]]: the largest continent, from Viléria and the Nordlands to Tantsou and Jenchai
- [[place-xerathia|Zerathia]]: the southern continent, from the fertile crescent to the savannahs
- [[place-kiichchik|Kì'ìch'chik]]: the western continent of the five northern nations and the southern wastes
- [[place-klhrcntnnt|Kalihara]]: the tropical island of one ancient civilization in the western ocean
- [[place-isrncntnnt|Iseron]]: the frozen southernmost continent
- [[place-arnscntnnt|Aurionis]]: a distant southern continent, little known
- [[doc-continents|Continents]], [[doc-regions|Regions]], [[doc-setlements|Settlements]] and [[doc-locations|Locations]]: every place of each kind

### Peoples and powers

- [[doc-peoples|Peoples]]: peoples, races and lineages
- [[doc-being|Beings]]: every person and creature of the setting
- [[doc-heroesknvs|Heroes and Knaves]]: characters from many cultures and occupations
- [[doc-thlbestiary|Thalorna Bestiary]]: the creatures of the world, from animals to spirits and mythic beasts
- [[doc-affiliation|Affiliations]]: faiths, schools of magic, spirit traditions and orders
- [[doc-polities|Polities]]: states, kingdoms and empires
- [[doc-companies|Companies]]: warbands, mercenary companies, hunting bands and crews

### Lore

- [[doc-lore|Lore]]: myths, legends and background
- [[doc-lnggsthlrn|Languages of Thalorna]] and [[doc-prnncthlrn|Pronouncing Thalorna]]: the tongues and how to say them
- [[doc-titlelexcn|Title Lexicon]]: ranks, offices and forms of address
- [[doc-thlmysteries|Mysteries]]: the birthsigns of the Iltheron and every other mystery of the setting
- [[doc-thlspirits|Spirits of Thalorna]]: the spirits the peoples deal with, by tradition, with their lore, skills, traditions and abilities

### Gear

- [[doc-weapongear|Weapons]] and [[doc-projectilegear|Projectiles]]
- [[doc-armorgear|Armor]]
- [[doc-concoctiongear|Concoctions]]: infusions, potions, elixirs and poultices
- [[doc-containergear|Containers]]: sacks, packs and pouches
- [[doc-miscgear|Miscellaneous Gear]]: everyday equipment and sundry goods
- [[doc-thlvehicles|Vehicles]]: every hull in the setting, by the people whose yards build it

### Magic and affliction

- [[doc-mysticalability|Mystical Abilities]]: magical and supernatural powers, by tradition
- [[doc-affliction|Afflictions]]: diseases, curses, poisons and other ailments

### Skills and trauma

- [[doc-thlskills|Skills]]: the fighting arts, scripts and lore, the rituals of each faith, and the spirit powers
- [[doc-thltrauma|Trauma]]: fatigue and privation, fears, quirks and psychoses, grouped by kind

### Reference

- [[doc-reference|References]]: reference material for the setting
- [[doc-ntsrfrnc|Units Reference]]: the setting's units of measure and their conversions
- [[doc-wrldppltnthlrn|World Population of Thalorna]]: the people of each continent and region
- [[doc-coreconcepts|Core Vocabulary]]: the concepts every human language of Thalorna can express
- [[doc-thleverything|Everything Else]]: every compendium folder, and every note of a kind no other section page lists
