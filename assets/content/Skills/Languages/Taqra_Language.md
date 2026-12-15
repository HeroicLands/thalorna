---
shortcode: taqralng
name: {full: Taqra Language, en: [Wyrmhand Speech], taqr: [taqra]}
type: skill
subType: language
description: "The spoken tongue of the Wyrmhands, who hold the dragons' households: short words of a, i and u, closed on k, q, n, r or w, with no hiss in it, and no script of its own."
tags: []
data:
  roman: "achiklmnpqrtuwy0123456789-"
  abbreviation: Taq.
  icon: icon-speaking
  templatePriority: null
  parent: sohl-note-skill-lang
  packFolder: language
  names:
    pattern: ["{given}", "{given} of {house}"]
    given:
      female: ["murtaki", "yuntali", "wiltaka", "pakriya", "lunqawi"]
      male: ["kiltaru", "arqitu", "tulwari", "chirwan", "quriyan"]
    house: ["qintarumqa", "chilwankuy"]
  fields:
    - {name: The house, holds: "The dragon's household, its offices, its eggs and its dead."}
    - name: The body
      holds: "The Wyrmhand body: the hands, the great arms, the wings and the voice."
    - {name: Speech and the cut, holds: "Speech, names and the claw-script."}
    - name: The world outside
      holds: "What lies beyond the dragon's ground, and the things of every day."
    - {name: Common words, holds: "Verbs, qualities and calls used in every kind of talk."}
  words:
    - {form: ruqi, class: n, field: The house, gloss: a dragon}
    - {form: ruqima, class: n, field: The house, gloss: "the dragon of one's own house"}
    - {form: ankuy, class: n, field: The house, gloss: "a dragon's household; a named house"}
    - {form: ankuyni, class: n, field: The house, gloss: "one of a house"}
    - form: chaiwi
      class: n
      field: The house
      gloss: "the seneschal of a house, who holds the dragon's affairs"
    - {form: alwi, class: n, field: The house, gloss: "an elder of a house"}
    - {form: tiwu, class: n, field: The house, gloss: "a hatchling; a child"}
    - {form: tilqa, class: n, field: The house, gloss: "a messenger between dragons"}
    - form: tilqari
      class: n
      field: The house
      gloss: "an interpreter, who speaks for a dragon to the world"
    - {form: tukaw, class: n, field: The house, gloss: an egg}
    - {form: tukawri, class: n, field: The house, gloss: an egg-keeper}
    - {form: qalqa, class: n, field: The house, gloss: a dying place}
    - {form: qalqari, class: n, field: The house, gloss: a death-guard}
    - {form: kipra, class: n, field: The house, gloss: a death-store}
    - form: puytu
      class: n
      field: The house
      gloss: "a house's treasury; the wealth at a dragon's door"
    - {form: wanta, class: n, field: The house, gloss: "a debt; a thing owed"}
    - {form: yirpa, class: n, field: The house, gloss: "standing; one's place in a house"}
    - {form: wairu, class: n, field: The house, gloss: the dead}
    - {form: takwa, class: n, field: The body, gloss: "a fine hand; the small arm"}
    - {form: rawqa, class: n, field: The body, gloss: "a great arm"}
    - {form: chirak, class: n, field: The body, gloss: "the scythe-claw of a great arm"}
    - {form: piyuk, class: n, field: The body, gloss: a wing}
    - {form: kaltu, class: n, field: The body, gloss: "the tail and the hind body"}
    - {form: hunqa, class: n, field: The body, gloss: "the throat sac; the low voice"}
    - {form: parqi, class: n, field: The body, gloss: hide}
    - form: taqra
      class: n
      field: Speech and the cut
      gloss: "speech; the tongue itself, as its speakers name it"
    - form: hunqataqra
      class: n
      field: Speech and the cut
      gloss: "throat-speech: the speech of dragons"
      built: [hunqa, taqra]
    - form: qirwa
      class: n
      field: Speech and the cut
      gloss: "a cut; one sign of the claw-script"
    - form: qirwana
      class: n
      field: Speech and the cut
      gloss: "the claw-script; a stone cut with it"
    - {form: yaltu, class: n, field: Speech and the cut, gloss: a name}
    - {form: lunqa, class: n, field: The world outside, gloss: "a human; one of the short-lived"}
    - {form: rituk, class: n, field: The world outside, gloss: a mage}
    - {form: lurqa, class: n, field: The world outside, gloss: "stone; rock"}
    - {form: tirka, class: n, field: The world outside, gloss: fire}
    - {form: chilwa, class: n, field: The world outside, gloss: "cold; ice"}
    - {form: yawi, class: n, field: The world outside, gloss: water}
    - {form: qinta, class: n, field: The world outside, gloss: a road}
    - {form: tupqa, class: n, field: The world outside, gloss: "food; a meal"}
    - {form: patuk, class: n, field: The world outside, gloss: meat}
    - {form: kuyta, class: call, field: Common words, gloss: "welcome; be kept"}
    - {form: ilwa, class: adj, field: Common words, gloss: "warm; kept at its right heat or cold"}
    - {form: rumqa, class: adj, field: Common words, gloss: long}
    - {form: tiqra, class: adj, field: Common words, gloss: young}
    - {form: ruykai, class: v, field: Common words, gloss: "to keep; to tend"}
    - {form: tilqai, class: v, field: Common words, gloss: "to carry words"}
    - {form: tarkai, class: v, field: Common words, gloss: to climb}
    - {form: piyukai, class: v, field: Common words, gloss: to glide}
    - {form: tupqai, class: v, field: Common words, gloss: to eat}
  sounds:
    edges:
      - {edge: openCluster, sounds: []}
      - {edge: closeConsonant, sounds: [k, q, n, r, w]}
      - {edge: closeCluster, sounds: []}
    clusters: {max: 2}
  scope:
    cultures: [wyrmhandclt]
    addresses: [skill-taqralng, lore-flkwyrmhand, lore-wyrmhandclt, doc-wyrmhandadvguide]
  tongues:
    - {tag: taqra, meaning: a Taqra name, language: skill-taqralng}
    - {tag: translation, meaning: a name given in the language of these pages}
  register:
    - {name: taqra, tongue: taqra, gloss: "the speaking: the tongue's own name for itself"}
    - {name: Taqra Language, tongue: translation}
    - {name: Wyrmhand Speech, tongue: translation}
    - {name: Wyrmhands, tongue: translation}
    - {name: Wyrmhand Folk, tongue: translation}
    - {name: Wyrmhand Adventurer's Guide, tongue: translation}
    - {name: The Unsayable Name, tongue: translation}
    - name: qintarumqa
      tongue: taqra
      kind: body
      gloss: "the long road: the house of Ch'umel Sh'aqal"
    - {name: The Long Road, tongue: translation}
    - name: chilwankuy
      tongue: taqra
      kind: body
      gloss: "the cold house: the house of the Listener"
    - {name: The Cold House, tongue: translation}
    - {name: murtaki, tongue: taqra, kind: given}
    - {name: yuntali, tongue: taqra, kind: given}
    - {name: wiltaka, tongue: taqra, kind: given}
    - {name: pakriya, tongue: taqra, kind: given}
    - {name: lunqawi, tongue: taqra, kind: given}
    - {name: kiltaru, tongue: taqra, kind: given}
    - {name: arqitu, tongue: taqra, kind: given}
    - {name: tulwari, tongue: taqra, kind: given}
    - {name: chirwan, tongue: taqra, kind: given}
    - {name: quriyan, tongue: taqra, kind: given}
sohl:
  system:
    skillBaseFormula: "@elo, @rea"
    masteryLevelBase: 0
    improveFlag: false
    combatCategory: none
    initSkillMult: 0
  flags: {"thalorna": {lang_family: Taqra}}
---

The Taqra Language is the spoken tongue of the [[lore-flkwyrmhand|Wyrmhands]], the folk who hold the dragons' households. Its speakers call it _taqra_, the speaking. Fluency measures the range of what a speaker can say in it, from a trader's few words of price and welcome at the edge of a dragon's ground to the speech of a seneschal settling a house's debts. As with all specific languages, this skill inherits its mechanics from the general [[sohl-none-docskill-lang|Language]] skill.

## Overview

Every household speaks Taqra, and every household speaks it a little differently: a house that has served a line of fire dragons in one waste for centuries has words of its own for ash, vents and the colors of heat, and a house of the ice has its own for crevasse and rime. Two houses understand each other at once, and the messengers who carry words between dragons smooth the differences as they go.

Taqra is the Wyrmhands' own speech among themselves. It is not the speech of dragons. A dragon speaks [[skill-dragonlng|Dragon Speech]], in a low voice that a Wyrmhand hears and can partly answer through the throat sac, and a Wyrmhand interpreter carries what a dragon says into Taqra or into a human tongue. Most Wyrmhands who deal with humans speak the tongue of the country round their dragon's ground as well, and speak it well.

Taqra has no script of its own. The household's records are kept in the claw-script of Dragon Speech, read aloud in Taqra, and in the human hands of the country round. The spellings on this page are the setting's one roman transcription of it.

## How Taqra sounds

Taqra is a tongue of short words and open vowels, made in a throat that also carries the low voice: _ruqi_ is a dragon, _ankuy_ a house, _chaiwi_ the seneschal.

**The vowels.** There are three: _a_, which leads, then _u_, then _i_. Each has its plain value from the spelling guide. Two pairs from the guide join them: _ai_, as in _eye_, in _chaiwi_, the seneschal, and _uy_ at the end of a syllable, in _ankuy_, a house. A _y_ before a vowel is the consonant of _yes_.

**The consonants.** _k_, _q_, _t_, _p_, _ch_, _r_, _l_, _w_, _y_, _m_, _n_ and _h_. _q_ is a _k_ made further back in the throat, and a plain _k_ is always an acceptable way to say it. _r_ and _q_ are the commonest after _k_.

**Clusters.** A word opens on a vowel or on one consonant, never on two. Two consonants may meet inside a word, as in _qalqa_, a dying place; three never do.

**Shapes and endings.** Most words have two or three syllables and end on a vowel; the rest close on _k_, _q_, _n_, _r_ or _w_, or on the pair _uy_: _tukaw_, an egg, _chirak_, the scythe-claw, _ankuy_, a house.

**What Taqra leaves out.** It has no _e_ and no _o_, no _s_, _sh_, _z_, _f_, _v_, _b_, _d_ or _g_, and no catch. A Wyrmhand speaking a human tongue learns those sounds; a Wyrmhand who learned late leaves a hiss short and a _d_ soft.

## Stress

A word of two syllables is stressed on the first, and a longer word on the second-to-last, by the rule of [[doc-prnncthlrn|Pronouncing Thalorna]]: _ankuy_ is AN-kuy, _chaiwi_ is CHAI-wi, and _qalqari_ is qal-QA-ri. No word needs an accent.

## How a Sentence Goes

Taqra is spoken subject first, then what the verb acts on, then the verb, and a word that describes a thing follows it: _ankuy ilwa_, the house is warm; _ruqi tukaw ruykai_, the dragon keeps the egg. A noun does not change for number, and a verb does not change with the person or the time; a speaker says how many and when with a word. A word ending in _-ri_ names the one who does the thing: _tukaw_, an egg, gives _tukawri_, an egg-keeper. The tongue states no other grammar.

## Greetings {#greetings}

A household greets a guest at the edge of its ground with _kuyta. ankuy ilwa._: welcome, and the house is warm, which is to say that the guest is under the dragon's protection while the guest keeps the house's terms. A guest answers _ankuy ilwa_ and gives a name. A Wyrmhand greets another of its own house with the house's name alone.

## Naming Traditions {#names}

A Wyrmhand has two names. The first is said in the low voice of Dragon Speech, given by its dragon, and no human throat can say it. The second is a Taqra name, given by the household's elders when the hatchling first climbs out of the lair, and it is the name humans use. A Taqra name has two or three syllables and closes on a vowel or on _n_; it carries no meaning of its own, and the elders choose it for its sound. Among strangers a Wyrmhand gives its Taqra name and its house: [Murtaki]{.name data-type="being/npc"} of [Qintarumqa]{.name data-type="affiliation"}.

A house is named in Taqra from two words joined. Where the second opens on a vowel it takes the place of the first word's last vowel, and otherwise the two are set side by side: _qinta_, a road, and _rumqa_, long, give Qintarumqa, the Long Road, and _chilwa_, cold, and _ankuy_, a house, give Chilwankuy, the Cold House.

The folk's own name for itself is said in the low voice and cut in claw-script, and it has no Taqra form. These pages call it the Unsayable Name. Wyrmhands is the human name for them, and they take it as a description of the work and not of themselves.

### Name Lists

**Women's names:** Murtaki, Yuntali, Wiltaka, Pakriya, Lunqawi

**Men's names:** Kiltaru, Arqitu, Tulwari, Chirwan, Quriyan

**Houses:** Qintarumqa (the Long Road), Chilwankuy (the Cold House)

The tongue has no capital letters, so its lists stand in lowercase; the prose of these pages capitalizes a name as it does any other.

## Words

### The house

_ruqi_ (a dragon), _ruqima_ (the dragon of one's own house), _ankuy_ (a house), _ankuyni_ (one of a house), _chaiwi_ (the seneschal), _alwi_ (an elder), _tiwu_ (a hatchling), _tilqa_ (a messenger between dragons), _tilqari_ (an interpreter), _tukaw_ (an egg), _tukawri_ (an egg-keeper), _qalqa_ (a dying place), _qalqari_ (a death-guard), _kipra_ (a death-store), _puytu_ (a house's treasury), _wanta_ (a debt), _yirpa_ (standing), _wairu_ (the dead)

### The body

_takwa_ (a fine hand), _rawqa_ (a great arm), _chirak_ (the scythe-claw), _piyuk_ (a wing), _kaltu_ (the tail and hind body), _hunqa_ (the throat sac, the low voice), _parqi_ (hide)

### Speech and the cut

_taqra_ (the speaking, the tongue's own name), _hunqataqra_ (throat-speech, the speech of dragons), _qirwa_ (a cut, one sign of the claw-script), _qirwana_ (the claw-script), _yaltu_ (a name)

### The world outside

_lunqa_ (a human, one of the short-lived), _rituk_ (a mage), _lurqa_ (stone), _tirka_ (fire), _chilwa_ (cold, ice), _yawi_ (water), _qinta_ (a road), _tupqa_ (food), _patuk_ (meat)

### Common words

_kuyta_ (welcome), _ilwa_ (warm, kept at its right heat or cold), _rumqa_ (long), _tiqra_ (young), _ruykai_ (to keep), _tilqai_ (to carry words), _tarkai_ (to climb), _piyukai_ (to glide), _tupqai_ (to eat)

## Scope {#scope}

The register below holds every name of the Wyrmhand notes. A note is in the register when one of these values names it:

```sql
SELECT CASE kind WHEN 'cultures' THEN 'culture' WHEN 'addresses' THEN 'address' END AS "Kind",
       string_agg('`' || CASE WHEN kind IN ('addresses', 'skip') THEN regexp_replace(value, '^thalorna-note-', '') WHEN kind IN ('paths', 'types') THEN value ELSE regexp_replace(value, '^thalorna-(?:note-[a-z]+-|none-folder-)', '') END || '`', ' ') AS "Value"
FROM scope WHERE language = 'thalorna-note-skill-taqralng'
GROUP BY kind ORDER BY CASE kind WHEN 'cultures' THEN 0 WHEN 'addresses' THEN 1 END
```

## Attested names {#attested-names}

Every name the setting gives the Wyrmhands, their houses and their speech, with the note where it is met. A name in the reader's tongue is tagged as such.

### Tongues

```sql
SELECT '`' || tag || '`' AS "Tongue", meaning || coalesce(CASE tag WHEN 'taqra' THEN ', [[' || tongue_language || '|Taqra]]' END, '') AS "Meaning"
FROM tongues WHERE language = 'thalorna-note-skill-taqralng' ORDER BY position
```

### Names

```sql
SELECT '**' || name || '**' AS "Name",
       coalesce(nullif(array_to_string(list_transform(list_sort(list_distinct(list_transform(list_filter(notes, a -> NOT list_contains(gm.addrs, split_part(a, '#', 1))), n -> split_part(n, '#', 1)))), n -> '[[' || n || '|' || name || ']]'), ', '), ''), '—') AS "Notes",
       '`' || tongue || '`' AS "Tongue"
FROM register, (SELECT coalesce(list(g.address.canonical), []) AS addrs FROM entries g WHERE list_contains(coalesce(g.tags, []), 'gm')) AS gm WHERE language = 'thalorna-note-skill-taqralng' ORDER BY position
```

## See Also {#see-also}

[[lore-flkwyrmhand|Wyrmhand Folk]]
: the people who speak it

[[lore-wyrmhandclt|Wyrmhands]]
: the households, their offices and what a Wyrmhand owes

[[skill-dragonlng|Dragon Speech]]
: the low voice, the display and the claw-script that Taqra interprets
