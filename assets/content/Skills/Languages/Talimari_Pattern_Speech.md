---
shortcode: talimarilng
name: {full: Talimari Pattern-Speech, en: [Pattern-Speech, Movement-Speech]}
type: skill
subType: language
description: "How the Talimari converse: by color and pattern moving on the skin together with the movement of the arms and body, with no voice, no words and no script."
tags: []
data:
  roman: ""
  abbreviation: Tali.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  scope: {addresses: [skill-talimarilng, lore-flktalimari, lore-talimariclt, doc-talimariadvguide]}
  tongues:
    - {tag: exonym, meaning: "a name another people gives, its tongue not stated"}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - {name: Talimari, tongue: exonym}
    - {name: Fureleni, tongue: exonym}
    - {name: Talimari Folk, tongue: translation}
    - {name: The Sea's Crew, tongue: translation}
    - {name: Talimari Pattern-Speech, tongue: translation}
    - {name: Pattern-Speech, tongue: translation}
    - {name: Movement-Speech, tongue: translation}
    - {name: Talimari Adventurer's Guide, tongue: translation}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Talimari}}
---

Pattern-speech is the way the [[lore-flktalimari|Talimari]] converse: by color and pattern moving across the skin of the mantle and the arms, together with the movement of the arms and the body. It has no voice, no words in the sense a lexicon holds them, and no script. A human can learn to read it, and can learn to answer in its reduced form, the movement-speech, but no human skin can make the colors. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

A Talimari speaking in full shows its meaning in bands, spots, ripples and flushes of color that run down the mantle and out along the arms, and moves the arms and the body in time with the color. The color carries the fine matter and the movement carries the frame: who is meant, where, how many and how urgent. By night and in murky water the skin shows the same patterns in a faint light of its own, so a band speaks in the dark as well as by day.

To a human who cannot read it, a Talimari in conversation looks like weed in a current with the light changing on it. What passes between two of them in that time is a conversation, and a quick one: a practiced reader of the [Long Quay]{.name data-type="place/feature"} at [[place-aelissium|Elissara]] says a band settles in a breath what a human bargain takes a cup of wine to settle.

Its empty `data.roman` inventory states that this language has no written words; a tagged roman passage cannot supply vocabulary for its patterns.

## Movement-speech {#movement-speech}

The movement alone carries a reduced speech, enough for plain messages: come, stop, wait, danger, how many, which way, yes and no. A Talimari uses it whenever the color is not free, above all while it hides, because the skin that speaks is the skin that matches the stone, weed or mud behind it. A hidden band coordinates an ambush in movement alone, and in a reed-bed at dusk the reeds move against the wind.

Movement-speech is the part of the language a human can answer in. The arms become a hand and a forearm, the body becomes the shoulders, and a human who learns the signs can bargain over eels, warn of a shoal or call a pilot. Every helmsman of a port that hires Talimari pilots learns the signs for the helm, because a pilot swimming ahead of the bow gives its directions in no other way. Out on the open sea the steersmen of the [[lore-seloweclt|Selowe]] learn the same signs to answer the ocean bands from the outrigger.

## Dialects

Each band speaks its own dialect. Two bands that meet seldom agree in plain matters and misread each other in fine ones, and the misreadings start feuds. A band's dialect is also its privacy: the best human readers know one band's plain speech well and its fine matter poorly, and a band speaks before a reader as it chooses.

## Greetings {#greetings}

A band greets a guest with the welcome of the water, which most bands of the Vilérian Sea give in the same shape: a slow wash of one color from the top of the mantle down to the tips of all ten arms, ending in two quick flickers of white at the ends of the long arms. It says that the water is shared while the guest is in it, which is the guest-right between bands. The color of the wash differs from band to band, and the flickers do not. A human answers it in movement-speech by laying one hand flat on the water and keeping it there until the greeting ends, and a reader then gives the band's words in plain speech and names both parties.

## Readers and Slates

Humans meet the language through readers, humans who have learned the patterns of one band or a few, and through the slates of the fishing villages, where a village and its band scratch a shared stock of marks for numbers, goods, days and the common warnings. Most readers learned as children on a river mouth, and a port that trades with many bands keeps several and pays them well.

## No Script

The Talimari write no words. They mark hide, shell, wood and stone with their own ink in patterns that last for years, and they keep counts and debts in knotted cord and boundaries in cut shell and carved stone. A mark of ink is a pattern laid down to be seen again, a band's sign, a count or a boundary, and it records no sound. Humans who find the marks take them for stains.

## Names {#names}

A band names itself with a pattern that no other band uses, and a Talimari names itself with a shorter one inside it. No such name can be said aloud. On the quays a Talimari who deals with humans takes a trade name in [[skill-valtarlng|Valtari]], built from a word of the quay and a name ending. The name Talimari is itself Valtari, the sea's crew, and the Talimari have no name for themselves as a whole.

## Scope {#scope}

The register below holds every name of the Talimari notes. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-talimarilng'
GROUP BY kind ORDER BY CASE kind WHEN 'addresses' THEN 0 END
```

## Attested names {#attested-names}

Every name the setting gives the Talimari and their speech, with the note where it is met. All of them are names other peoples give, or names in the reader's tongue, because no Talimari name can be said aloud.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-talimarilng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-talimarilng' ORDER BY position
```

## See Also {#see-also}

[[lore-flktalimari|Talimari Folk]]
: the people who speak it

[[lore-talimariclt|Talimari]]
: the bands, the gathering and the courtesies of the waterline

[[skill-valtarlng|Valtari Language]]
: the dock-talk that names them and gives their trade names
