---
shortcode: selowelng
name: {full: Selowe Language, selw: [selowe]}
type: skill
subType: language
description: "The unwritten tongue of the Selowe, the sea-road people of the low islands beyond the Surta-samedra: open, light words full of l, a greeting that says a star brought you, and sea-roads kept in memory by the schools of navigators."
tags: []
data:
  roman: "aefiklmnoprstuwy0123456789-"
  abbreviation: Sel.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  fields:
    - name: "Sea and sky"
      holds: "The sea, its swells and currents, the reefs and lagoons, the islands, the stars and the birds."
    - name: "Canoe and road"
      holds: "The canoe and its sail, the canoe-house, the sea-roads, the navigators and their schools."
    - name: "Kin and island"
      holds: "The lines that hold land, reef and canoes, and the standing of a person on an island."
    - {name: "Everyday speech", holds: "The greeting and the farewell."}
  affixes:
    - form: "-ou"
      gloss: "one who keeps it"
      attaches: "replaces a closing vowel"
      replaces: vowel
      attachesTo: [n]
      examples: ["selo > selou, a navigator", "lemo > lemou, a name: keeps the swell"]
    - form: "-mon"
      gloss: "the house of it"
      attaches: "added"
      attachesTo: [n]
      examples: ["kelu > kelumon, a canoe-house", "yelu > yelumon, a school of navigators"]
    - form: "-we"
      gloss: "the people of it: a people, or the navigators of one school"
      attaches: "added"
      attachesTo: [n]
      examples: ["selo > selowe, the Selowe", "lemo > lemowe, the school of the swell"]
    - form: "-eli"
      gloss: "sees it; in a name"
      attaches: "replaces a closing vowel"
      replaces: vowel
      attachesTo: [n]
      examples: ["yelu > yeleli, a name: sees the stars"]
    - form: "-sa"
      gloss: "brings it; in a name or a greeting"
      attaches: "added"
      attachesTo: [n]
      examples:
        - "yelu > yelusa, the greeting: a star brought you"
        - "neki > nekisa, a canoe's name: the bird brings"
    - form: "-fe"
      gloss: "sails it; in a name or a farewell"
      attaches: "added"
      attachesTo: [n]
      examples:
        - "selo > selofe, the farewell: sail the road"
        - "tirau > tiraufe, a name: sails the current"
  words:
    - form: "selo"
      class: n
      field: "Sea and sky"
      gloss: "a sea-road: a known passage from one island to another, with its stars, swells and sea marks"
      source: {kind: coined}
    - form: "yelu"
      class: n
      field: "Sea and sky"
      gloss: "a star; a guide star that rises or sets on a point of the star ring"
      source: {kind: coined}
    - form: "lemo"
      class: n
      field: "Sea and sky"
      gloss: "a swell: the long wave raised by a far wind, which a navigator reads through the hull"
      source: {kind: coined}
    - {form: "tirau", class: n, field: "Sea and sky", gloss: "a current", source: {kind: coined}}
    - {form: "toli", class: n, field: "Sea and sky", gloss: "a reef", source: {kind: coined}}
    - {form: "esemo", class: n, field: "Sea and sky", gloss: "a lagoon", source: {kind: coined}}
    - {form: "arel", class: n, field: "Sea and sky", gloss: "an island", source: {kind: coined}}
    - {form: "neki", class: n, field: "Sea and sky", gloss: "a seabird", source: {kind: coined}}
    - form: "owa"
      class: adj
      field: "Kin and island"
      gloss: "high; standing above the sea"
      source: {kind: coined}
    - form: "kelu"
      class: n
      field: "Canoe and road"
      gloss: "a canoe: the outrigger hull that a line owns and names"
      source: {kind: coined}
    - form: "laufe"
      class: n
      field: "Canoe and road"
      gloss: "a sail of plaited leaf"
      source: {kind: coined}
    - form: "selou"
      class: n
      field: "Canoe and road"
      gloss: "a navigator: one who keeps sea-roads, opened by a school"
      built: ["selo", "-ou"]
      source: {kind: coined}
    - form: "kelumon"
      class: n
      field: "Canoe and road"
      gloss: "a canoe-house: the long house where a line keeps its canoes, builds them and feeds their crews"
      built: ["kelu", "-mon"]
      source: {kind: coined}
    - form: "yelumon"
      class: n
      field: "Canoe and road"
      gloss: "a school of navigators, and the house where it teaches"
      built: ["yelu", "-mon"]
      source: {kind: coined}
    - form: "foru"
      class: n
      field: "Canoe and road"
      gloss: "a navigator's ban: a thing a navigator may not do while keeping a road"
      source: {kind: coined}
    - form: "uteli"
      class: n
      field: "Kin and island"
      gloss: "a line: the kin descended through mothers, which holds land, reef and canoes"
      source: {kind: coined}
    - form: "yelusa"
      class: call
      field: "Everyday speech"
      gloss: "the greeting to one who has come over the sea: a star brought you"
      built: ["yelu", "-sa"]
      source: {kind: coined}
    - form: "selofe"
      class: call
      field: "Everyday speech"
      gloss: "the farewell to one going to sea: sail the road"
      built: ["selo", "-fe"]
      source: {kind: coined}
  names:
    pattern: ["{given}", "{given} of the {line}"]
    given:
      - "yeleli"
      - "lemou"
      - "tiraufe"
      - "arelsa"
      - "toleli"
      - "kelufe"
      - "lemeli"
      - "tirausa"
      - "yelufe"
      - "esemou"
      - "arelou"
      - "owasa"
    line: ["inamo", "kesolu", "wesira", "sapolu", "temalu"]
  elements:
    - {form: selo, position: opening, sense: a sea-road, examples: [selowe, selou]}
    - {form: yelu, position: opening, sense: a star, examples: [yeleli, yelufe, yeluwe]}
    - {form: lemo, position: opening, sense: a swell, examples: [lemou, lemeli, lemowe]}
    - {form: tirau, position: opening, sense: a current, examples: [tiraufe, tirausa]}
    - {form: toli, position: opening, sense: a reef, examples: [toleli, tolarel]}
    - {form: esemo, position: either, sense: a lagoon, examples: [esemou, esemo]}
    - form: arel
      position: either
      sense: an island
      examples: [arelsa, arelou, owarel, tolarel, nekarel]
    - {form: neki, position: opening, sense: a seabird, examples: [nekarel, nekisa]}
    - {form: owa, position: opening, sense: high, examples: [owarel, owasa]}
    - {form: kelu, position: opening, sense: a canoe, examples: [kelufe]}
    - {form: -eli, position: closing, sense: sees, examples: [yeleli, toleli, lemeli]}
    - {form: -ou, position: closing, sense: keeps, examples: [lemou, esemou, arelou]}
    - {form: -sa, position: closing, sense: brings, examples: [arelsa, tirausa, owasa, nekisa]}
    - {form: -fe, position: closing, sense: sails, examples: [tiraufe, kelufe, yelufe]}
    - form: -we
      position: closing
      sense: "the people of it: a people, or a school"
      examples: [selowe, lemowe, yeluwe]
  sounds:
    edges: [{edge: openCluster, sounds: []}, {edge: closeConsonant, sounds: [l, n]}]
    clusters: {max: 2}
  scope:
    cultures: [seloweclt]
    parents: [seloweislnds]
    addresses:
      - lore-seloweclt
      - skill-selowelng
      - place-seloweislnds
      - affiliation-selowe
      - place-owarel
      - being-yeleli
      - doc-seloweadvguide
  tongues:
    - {tag: selowe, meaning: a Selowe name, language: skill-selowelng}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - name: selowe
      tongue: selowe
      kind: people
      built: [selo, -we]
      gloss: the people of the sea-roads
    - {name: Sea-Road People, tongue: translation}
    - {name: Selowe Language, tongue: translation}
    - {name: The Selowe Islands, tongue: translation}
    - {name: Selowe Adventurer's Guide, tongue: translation}
    - {name: owarel, tongue: selowe, kind: place, built: [owa, arel], gloss: the high island}
    - {name: tolarel, tongue: selowe, kind: place, built: [toli, arel], gloss: the reef island}
    - {name: esemo, tongue: selowe, kind: place, gloss: the lagoon}
    - {name: nekarel, tongue: selowe, kind: place, built: [neki, arel], gloss: the bird island}
    - name: lemowe
      tongue: selowe
      kind: body
      built: [lemo, -we]
      gloss: the people of the swell
    - name: yeluwe
      tongue: selowe
      kind: body
      built: [yelu, -we]
      gloss: the people of the stars
    - {name: inamo, tongue: selowe, kind: body}
    - {name: kesolu, tongue: selowe, kind: body}
    - {name: wesira, tongue: selowe, kind: body}
    - {name: sapolu, tongue: selowe, kind: body}
    - {name: temalu, tongue: selowe, kind: body}
    - {name: nekisa, tongue: selowe, built: [neki, -sa], gloss: the bird brings}
    - {name: The Turning, tongue: translation}
    - {name: The Bringing Home, tongue: translation}
    - {name: yeleli, tongue: selowe, kind: given, built: [yelu, -eli], gloss: sees the stars}
    - {name: lemou, tongue: selowe, kind: given, built: [lemo, -ou], gloss: keeps the swell}
    - {name: tiraufe, tongue: selowe, kind: given, built: [tirau, -fe], gloss: sails the current}
    - {name: arelsa, tongue: selowe, kind: given, built: [arel, -sa], gloss: brings the island}
    - {name: toleli, tongue: selowe, kind: given, built: [toli, -eli], gloss: sees the reef}
    - {name: kelufe, tongue: selowe, kind: given, built: [kelu, -fe]}
    - {name: lemeli, tongue: selowe, kind: given, built: [lemo, -eli]}
    - {name: tirausa, tongue: selowe, kind: given, built: [tirau, -sa]}
    - {name: yelufe, tongue: selowe, kind: given, built: [yelu, -fe]}
    - {name: esemou, tongue: selowe, kind: given, built: [esemo, -ou]}
    - {name: arelou, tongue: selowe, kind: given, built: [arel, -ou]}
    - {name: owasa, tongue: selowe, kind: given, built: [owa, -sa]}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Selowe (isolate)}}

# terran_analog: "The Chuukic tongues of the central Carolines, with Woleaian as the guide for syllable weight: its open syllables, its two- and three-syllable words, its leading a and e, its light consonants with l the commonest, and its words that close on a vowel or on l or n. Its labialized consonants, its doubled consonants, its long vowels and its ch are left out, its final consonant clusters are left out to keep the words readable, and none of its words, names or places is taken."
---

The Selowe Language is the tongue of the [[lore-seloweclt|Selowe]], the sea-road people of [[place-seloweislnds|the Selowe Islands]]. Fluency measures the range of what a speaker can say in it, from a colony trader's greeting, numbers and the names of goods to the speech of someone raised in a canoe-house and taught a school's roads. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

Every island of the Selowe speaks the same tongue, and every island speaks it a little differently. The people of [[place-owarel|Owarel]], the one high island, say their words slowly and fully. The atoll people clip the last vowel of a word when they are hurried, and the eastern atolls have words for reef fish and lagoon work that Owarel has never needed. A speaker from one end of the islands understands one from the other end at once.

The tongue is related to nothing spoken on the [[place-surtaislnds|Surta-samedra Islands]] or the mainland. The Selowe who sail to the island kings' ports trade in a few dozen words of the port speech and of the colonies' [[skill-vedyarlng|Vedyari]], and a colony factor who wants more than that hires a Selowe who grew up at his quay.

The schools of navigators speak the same tongue as everyone else, and they keep their roads in it. A road is taught as a long recitation of stars, swells, currents and sea marks in order, and a pupil learns it word for word. The words of a road are ordinary words. What a school keeps secret is which words, in which order, make which road.

## How the Selowe Language sounds

The Selowe Language is light and open, full of _l_, with words that end on a vowel or on a soft _l_ or _n_: _arel_ is an island, _esemo_ a lagoon, and _yelusa_ the greeting, a star brought you.

**The vowels.** There are five, _a_, _e_, _i_, _o_ and _u_, each with its plain value from the spelling guide. _a_ and _e_ lead, then _o_, then _i_ and _u_. Two vowels side by side are each said apart, except in the glides _au_ and _ou_: _tirau_, a current, is two syllables, and _lemou_, the name Keeps the Swell, is two.

**The consonants.** _f_, _k_, _l_, _m_, _n_, _p_, _r_, _s_, _t_, _w_ and _y_. _l_ is the commonest by far, then _s_, _k_, _m_ and _n_.

**Clusters.** Two consonants meet only inside a name, where one part ending on a consonant meets another beginning on one, as in _arelsa_. Three never stand together, and no word opens on two.

**Shapes and endings.** A word opens on a vowel or on one consonant. Most words have two or three syllables and names run to three or four. Most words end on a vowel, and the rest close on _l_ or _n_.

**What the Selowe Language leaves out.** It has no _b_, _d_, _g_, _h_, _j_, _v_ or _z_, none of the letter pairs _ch_, _sh_, _th_ or _ng_, no catch, no doubled consonant, no held vowel and no mark. The Vedyari of the colonies, with its breathy stops and its long words, sounds nothing like it.

## Stress

A word of two syllables is stressed on the first, and a longer word on the second-to-last, by the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: _arel_ is A-rel, _selowe_ is se-LO-we, _owarel_ is o-WA-rel, and _esemo_ is e-SE-mo. No word needs an accent.

## Script and Literacy

The Selowe Language has no script. A line keeps its counts of fish, mats and debts on knotted cords of coconut fiber, a canoe-house keeps the count of a canoe's voyages in notches cut along a beam, and a school teaches the star ring with a ring of coral stones laid on the floor of its house. None of these writes a word. The schools refuse to let a road be written in any script, and a navigator who lets one be drawn on a colony chart has sold it.

## Greetings {#greetings}

A Selowe greets anyone who has come over the sea with _yelusa_, a star brought you, and the guest answers with the name of the island or port the canoe sailed from. Someone who arrives by an unknown road is asked which star. A navigator answers any question about a road with a lie, as courtesy allows, and nobody presses. A Selowe sees a canoe off with _selofe_, sail the road.

## Naming Traditions {#names}

A child is named by its mother's line at the first new moon after its birth, from the sea or the sky and something done with it. A name is two parts set together: _Yeleli_ is _yelu_, a star, and _-eli_, sees: Sees the Stars. _Lemou_ is _lemo_, a swell, and _-ou_, keeps: Keeps the Swell. Where the first part ends on a vowel and the second begins with one, the first vowel drops, so _toli_ and _-eli_ give _toleli_. Names are the same for men and women. A person is "of" the line of their mother for life, and a navigator is also named for the school that opened them: _Yeleli of the Inamo, of the Yeluwe_.

A line is named for an ancestress, and nobody now knows what most of the line names meant. A school is named with _-we_, the people of it, for the thing its navigators read first: the _Lemowe_ are the people of the swell and the _Yeluwe_ the people of the stars. The whole people are _selowe_, the people of the sea-roads, the same way.

An island is named by what it is: _Owarel_ is _owa_, high, and _arel_, an island, and _Tolarel_ is the reef island. A canoe takes a name of its own when its line launches it, built as a person's name is: _Nekisa_ is The Bird Brings.

### Name elements

**Openings:** the forms _selo_ (sea-road), _yelu_ (star), _lemo_ (swell), _tirau_ (current), _toli_ (reef), _esemo_ (lagoon), _arel_ (island), _neki_ (seabird), _owa_ (high), _kelu_ (canoe)

**Closings:** _-eli_ (sees), _-ou_ (keeps), _-sa_ (brings), _-fe_ (sails), and _-we_ (the people of it) for a people or a school

### Name Lists

**Given names:** Yeleli, Lemou, Tiraufe, Arelsa, Toleli, Kelufe, Lemeli, Tirausa, Yelufe, Esemou, Arelou, Owasa

**Lines:** Inamo, Kesolu, Wesira, Sapolu, Temalu

The Selowe Language is unwritten, and the spellings on this page are the setting's one roman transcription of it. The tongue has no capital letters, so its lists stand in lowercase in the data; the prose of these pages capitalizes a name as it does any other.

## Speaking with the Talimari {#talimari}

The [[lore-flktalimari|Talimari]] have no voice and the Selowe have no skin that speaks, so the two meet in the reduced speech of the arms and body that [[skill-talimarilng|Talimari Pattern-Speech]] calls movement-speech. Children of the Inamo line at Owarel learn its signs at the stream mouth where a few ocean bands brood, and a steersman of any island learns the signs for the helm. A canoe that meets a band at sea answers the welcome of the water by laying a paddle blade flat on the water until the color ends. Beyond plain matters the two peoples cannot talk, and no Selowe reads a band's fine speech.

## Scope {#scope}

The register below holds every name of every note of the Selowe. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'cultures' THEN 'culture' WHEN 'parents' THEN 'parent' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-selowelng'
GROUP BY kind ORDER BY CASE kind WHEN 'cultures' THEN 0 WHEN 'parents' THEN 1 WHEN 'addresses' THEN 2 END
```

## Attested names {#attested-names}

Every name the setting gives the Selowe, their islands, their lines and their schools, with the note where it is met. A name in the reader's tongue is tagged as such.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'selowe' THEN ', [[' || tongue_language || '|Selowe]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-selowelng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-selowelng' ORDER BY position
```

## See Also {#see-also}

[[lore-seloweclt|Selowe]]
: the people who speak it: their lines, their canoes and their schools

[[place-seloweislnds|The Selowe Islands]]
: the low islands where it is spoken

[[skill-talimarilng|Talimari Pattern-Speech]]
: the speech of the Talimari, whose movement-speech the Selowe learn
