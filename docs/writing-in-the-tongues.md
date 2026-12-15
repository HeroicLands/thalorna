# Writing in the tongues of Thalorna

This guide states how to write words, names, passages and verse in the
invented languages of Thalorna, and how to draw them in the setting's scripts.
It is for human authors and for agents, and it is written so that a reader who
has only this guide, the language note of the tongue in question and the
repository's commands can produce a correctly marked passage that passes every
check.

It states rules. The mechanism behind the markup, the mapping notes and the
checks belongs to `@heroiclands/package-build`, and its guide, `docs/guides/writing-in-invented-scripts.md`
(installed under `node_modules/@heroiclands/package-build/docs/guides/`), is the
reference for how a mapped run is converted and which finding each fault
produces. This guide does not restate the mechanism. It states what Thalorna
decides, where each decision lives, and what to run.

## Contents

1. [The rules at a glance](#1-the-rules-at-a-glance)
2. [The standard roman spelling](#2-the-standard-roman-spelling)
3. [How a language note defines its language](#3-how-a-language-note-defines-its-language)
4. [Stress as data](#4-stress-as-data)
5. [Coining a word](#5-coining-a-word)
6. [The core vocabulary and the `core` report](#6-the-core-vocabulary-and-the-core-report)
7. [Registering a name](#7-registering-a-name)
8. [Scripts, fonts and mappings](#8-scripts-fonts-and-mappings)
9. [Marking text](#9-marking-text)
10. [What the build checks on a mapped run](#10-what-the-build-checks-on-a-mapped-run)
11. [Verse](#11-verse)
12. [Scripts written in columns, and the `scroll` fence](#12-scripts-written-in-columns-and-the-scroll-fence)
13. [Logographic writing: Zethu](#13-logographic-writing-zethu)
14. [Typing natively](#14-typing-natively)
15. [The workflow for writing a passage](#15-the-workflow-for-writing-a-passage)
16. [The guards an author runs](#16-the-guards-an-author-runs)
17. [Common mistakes](#17-common-mistakes)

## 1. The rules at a glance

Each rule has one home. A fact that a check or a generator reads is a declared
key in frontmatter, and prose is never parsed for it.

| Rule                                                                                                                          | Where it lives                                                    | What enforces it                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| One sound, one spelling, no silent letters in the common transcription, Aelwythi included                                     | `assets/content/Lore/Pronouncing_Thalorna.md`                     | The author, and `data.sounds` in each language note                                                                   |
| Each tongue has its own flavour: favoured sounds, endings and shapes, and what it leaves out                                  | The language note: `data.sounds` for data, its prose for the rest | The author; the owner's approval of every coinage                                                                     |
| A word that a tongue's model language writes whole is replaced                                                                | `SOURCES` in `utils/earth-words.mjs`                              | `npm run lint:earth-words`                                                                                            |
| A word a passage uses is in the language's lexicon first                                                                      | `data.words` in the language note                                 | `package-build lint`, on every mapped run                                                                             |
| A name a passage uses is in the language's register first                                                                     | `data.register` in the language note                              | `package-build lint`, on every mapped run                                                                             |
| A note lists its other names under the code of their language, and states or derives its language as `data.lang`              | `name` and `data.lang` in the note                                | `package-build lint`                                                                                                  |
| A text is marked by what it is: `lang=` its language, `font=` its face, `map=` the rewrite into a script                      | The attribute block of a span, a `:::` block or a fence           | `package-build lint`, the site, the Foundry compile and the book                                                      |
| A script has a common mapping note; Aelwythi also has its own orthographic mapping                                            | `assets/content/Lore/Scripts/`                                    | `package-build lint`                                                                                                  |
| A mark that changes nothing is left out                                                                                       | Every script and mapping                                          | The author                                                                                                            |
| Mood, questions and quotation are carried by words, not marks, unless a tongue's own note says its scribes use a mark         | The tongue's note                                                 | `package-build lint`: a source character outside the language inventory is an error, even if a mapping row accepts it |
| Nothing is required to be complete: gender, plurals and verb patterns exist only where a note states them                     | The language note                                                 | No check demands a form                                                                                               |
| The language system does not grow: before adding a rule, a key or a check about an invented language, ask if a player notices | This guide                                                        | The owner                                                                                                             |
| The owner approves every coinage                                                                                              | [Coining a word](#5-coining-a-word)                               | Review                                                                                                                |

**A script is not a language.** Several tongues share one script, as many
Earth languages share the Latin alphabet. A script's common mapping serves
the shared transcription; Aelwythi also has an orthographic mapping for its
own readable word spellings. Other differences
between the tongues written in a script belong to their dictionaries. A tongue
that borrows a script may give a glyph a different sound or meaning, and add a
few glyphs of its own where it needs them.

**Chance resemblance to an Earth script is no defect.** A glyph is never
redrawn or restricted because it resembles a letter or sign of Earth.

**Grukar has no spoken words.** The Grukar converse by body language and scent,
with grunts, growls and bellows for emphasis, and have no script. Their language
note states no `data.words`, and a passage never gives them words.

## 2. The standard roman spelling

Every tongue of the setting is written in roman letters by one guide,
`assets/content/Lore/Pronouncing_Thalorna.md`. The peoples write in their own
scripts, and the roman spelling is the transcription every reader learns once.

The common rules below have the language-specific departures the guide states.
Aelwythi follows the guide's spellings and readings, as described in
[Aelwythi word spelling](#aelwythi-word-spelling).

The common rules of the guide:

- **One sound, one spelling.** Each vowel letter has one sound, and a final _e_
  is never silent. Five pairs, _ai_, _au_, _ei_, _oi_ and _ou_, and the held
  _aa_, _ii_ and _uu_ are each said as one syllable. A
  closing _y_ joins the vowel before it only in _iy_ and _uy_, where no vowel
  follows. Any other run of adjacent vowels is read left to right, each vowel
  its own syllable, so _koa_ is _KOH-ah_ and _kao_ is _KAH-oh_.
- **A tongue may use less of the guide, never more.** A tongue uses some of the
  guide's sounds and spellings and leaves others aside. It reads no letter
  differently and writes no vowel pair the guide does not list, so any other
  run of adjacent vowels is read as separate syllables in every tongue. Aelwythi
  writes a held vowel as _aa_, _ii_ or _uu_. _bh_ is written only by a tongue
  whose own note says so.
- **Consonants have their usual values in the reader's language**, with the guide's points: _g_
  is always hard, _kh_ is the Scottish _loch_, _y_ is always a consonant
  apart from the closing _iy_ and _uy_, _ng_ may open a word. The letter _c_ appears
  only inside _ch_. The letter _x_ is never used.
- **No silent letters.** A word is written the way it sounds.
- **Stress** falls on the first syllable of a two-syllable word and on the
  second-to-last syllable of a longer word. A tone-marked syllable is stressed
  unless an acute marks another syllable. See [Stress as data](#4-stress-as-data).
- **Marks.** An acute marks a stressed syllable the rule would not choose, and a
  word carries at most one acute. A grave (_à_, _ì_, _ò_, _ù_) writes a short
  vowel, and a word may carry any number of graves. A
  diaeresis (_ä_, _ë_, _ï_, _ö_, _ü_) starts a new syllable at a vowel that
  would otherwise join the vowel before it, as in _kaü_, two syllables, against
  _kau_, one; a word may carry any number of diaereses, and none sits on a vowel
  that is already read apart. A mark that marks neither stress nor a changed
  sound is left out.
- **The apostrophe** marks a catch in the throat. It is not a mark, and a word
  carries at most two.
- **Length** is written only by a doubled vowel. A caron or circumflex on the
  first letter of a held vowel writes a rising or falling tone, and a word
  carries at most one. Nasal vowels are not written.

### Aelwythi word spelling

Aelwythi has no section of its own in the guide. Every word, including English-derived
vocabulary, takes its letters, vowel groups, marks and stress from the common
rules above, so a reader who knows only the guide can say it. The language note supplies
vocabulary, a register and a naming palette within the guide, and adds no spelling,
sound or mark the guide lacks.

Aelwythi uses the existing Semaron letters through its own orthographic
`aelwythi-semaron` map in
`assets/content/Lore/Scripts/Eilwithi_Semaron_Encoding.md`. The Aelwythi
language note selects it with `data.writtenIn`, so `[Hwìdhòr goest dhau.]{.nativefont lang=aelw}`
converts to Semaron. Without `.nativefont`, the same language tag keeps roman
spelling. All conversion rules are executable frontmatter rows;
they rewrite spelling, not pronunciation. A word whose script spelling needs
an exception states `native: [{map: aelwythi-semaron, text: "…"}]` in the
language's `data.words`; that native form takes precedence automatically.
Keep the roman word unchanged. For example, _exact_ uses its declared native
form rather than the rows' _ks_ spelling for _x_.

```console
$ npx package-build transliterate aelwythi-semaron --lang aelw --hex "Hwìdhòr goest dhau."
```

This language-specific mapping does not alter the shared `semaron` rows. It
retains vowel spellings and _y_, writes _c_, _x_ and _qu_ with existing
letters, uses the point for pauses and leaves apostrophes unmarked. A passing
glyph check proves that the font draws the output; the pronunciation guide
and lexical readings determine its sounds.

**The guide states its letters and marks as data.** The frontmatter of
`Pronouncing_Thalorna.md` holds `data.sounds` with `letters` and `marks`, the
same row shapes a language note uses. Each letter row gives the letters, a
`kind`, what the letters sound `like` and the sound in the International
Phonetic Alphabet as `ipa`. A row carries `tongue`, the Addresses of the
language notes that write the letters, only where some tongues write them and
others do not; a row without `tongue` holds for every tongue:

```yaml
data:
  sounds:
    letters:
      - { letters: [sh], kind: consonant, like: ship, ipa: ʃ }
      - {
          letters: [ea],
          kind: long vowel,
          like: "ee in see, with a more open quality near eː",
          ipa: iː,
          tongue: [skill-aelwthlng],
        }
      - {
          letters: [ui],
          kind: vowel pair,
          like: "oo-ee run into one syllable, as in gooey said quickly",
          ipa: ui,
          tongue: [skill-tantsoulng, skill-jurthatlng],
        }
    marks:
      - { mark: acute, letters: [á, é, í, ó, ú, ý], kind: stress, limit: one }
```

A row's `tongue` names language notes by their Addresses, and an Address that is
no language note is an error at the value. A language note states
`data.sounds.letters` for what is particular to the tongue, as Okharic does for
_kh_. The guide's prose and its data say the same thing, so a change to a
letter's sound changes both.

**Worked example.** The guide's own words: _Kelara_ is said ke-LA-ra, and
_Kelarán_ carries an acute because the rule would stress the middle syllable
and the word stresses the last. The Vylari word _kàralzon_ (the kept fire)
carries a catch, and the catch is a letter-sized part of the word, not punctuation.

### Readable beats correct

A name or word a player meets must be readable and pronounceable without a
grammar course. Real people read these at the table. Where a language rule
makes a word harder to read or say, the word stays readable and the rule gives
way.

- **Words look like familiar syllables**, with letters at their usual values in the reader's
  language. Frequent words are short.
- **Diacritics are rare and purposeful.** A mark appears only where it marks
  stress or changes how a letter sounds.
- **Mood, questions and quotation are carried by words and context** in every
  tongue's script, never by marks, unless that tongue's own note says its
  scribes use a mark. Do not add a question mark, quotation mark or mood marker
  to a script or a mapping unless the owner rules that a tongue uses it. The
  ruled exception: Pirzath has quotation marks, and the tongues written in it
  use them, and the Pirzath script note describes its sentence end and imperative
  mark. Vylari asks, commands and exclaims with an opening word, quotes with
  _vethor_ and emphasises with words; its only punctuation is the
  period. Its lexical catch is written with a grave vowel.
- **Preserve the meaning of punctuation when adapting a passage.** Read each
  pause, question, exclamation and stretch of dialogue against the English and
  the tongue's own usage. In Vylari, a comma, semicolon, colon, em dash or full
  stop indicating a pause is written as a period, including pauses within a
  sentence. Use its opening words for questions and exclamations and _vethor_
  for reported speech. Check that the construction is present before removing
  an English mark. Other tongues use their own documented signs and idioms.
  A valid character inventory alone does not establish a faithful translation.
- **Every language declares its roman characters.** Native and roman readings
  use the same explicit `data.roman` repertoire. Mapping rows never grant
  permission to use a character the language does not admit.
- **A tongue sounds like its model without copying it.** See [Coining a word](#5-coining-a-word).

## 3. How a language note defines its language

A language is a note of `type: skill` and `subType: language`, under
`assets/content/Skills/Languages/`. Everything a check or a generator reads is
frontmatter under `data`. The body is for a reader and is never mined for data.

A language is declared to the build in `package-build.config.yaml`, under
`languages`, by a short name (four letters by this repository's convention, with
`vyl` for Vylari the exception), a BCP 47 tag `art-x-<name>` and the address of
its note:

```yaml
languages:
  vyl: { tag: art-x-vyl, note: skill-vylarilng }
  khel: { tag: art-x-khel, note: skill-khelathlng }
```

`lang=vyl` on a run names the declared language. A language with no `note` is
only tagged: it has no dictionary and no lexicon check.

The keys below are those a language note states. Every key is optional, and a
note states only what it uses. The authoritative list, with every value's
shape, is the language table in
`node_modules/@heroiclands/package-build/docs/reference/format-details.md`
under "A language's words" and "A language's register, sounds and history". An
unknown key, a missing required key or a wrongly shaped key is an error at its
own line and column.

### Roman characters

Each configured language note declares `data.roman`: one literal string of the
exact Unicode characters its tagged roman text permits. The declaration lists
both cases, accented letters, numerals and punctuation explicitly. Spaces and
line breaks belong to layout. A language tag alone checks the source, as does a
native presentation: a mapping or a dictionary spelling cannot hide an invalid
source character. Use NFC spelling. Senali's optional performance notation also
lists the combining accents needed on vowels without a precomposed spelling.

This is a character repertoire, not a phonotactic rule. For example, a language
that writes `ch` needs both `c` and `h`; the repertoire does not license a bare
`c` as a new sound. The pronunciation guide and language palette still govern
word formation. Established registered names and documented older forms remain
readable: Élavendri's Jeldor keeps `J`, Khelathi's Gar-Medjatozo keeps `j`, and
older Tellumi names such as Mernagord keep `o`. Dunhari and Okharik keep the
catch in their registered names; older Tellumi names also keep their recorded
`z`, catch and acute spellings. Bethuan keeps the `v` of Kervanion, Helonic
keeps the `j` of Jamiros, and Okharik keeps the `j` of Jákora. Provenzal retains
the formal greeting's `que`, while Taruzeli retains `f` and `o` in its
established vocabulary. These spellings do not change a palette for new words.

Every actual punctuation sign has a canonical roman source. Conversion rows
are not an alphabet, and several English marks are not interchangeable inputs
for one native pause. The declarations follow these author conventions:

| Languages                                                                                                   | Spelling authority                                                    | Roman punctuation and numeral convention                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Áelendi                                                                                                     | Its highland palette and phonology; the shared guide                  | No sentence punctuation in Veldikko. A hyphen joins word parts; the map does not turn it into a pause.                                                                                                                                                                                                                                                                                                                                                                                                     |
| Aelwythi                                                                                                    | English-derived words spelled by their sound under the guide          | Period is the sole pause. A hyphen in a name writes an invisible compound boundary, so its parts' meeting letters never form a group; it is not a pause alias. Direct speech takes no quotation marks.                                                                                                                                                                                                                                                                                                     |
| Atárzadi, Dunhari, Khelathi                                                                                 | Each note's sounds and registered names; Qalezu Spelling              | Period, comma and middle dot are three distinct signs. The middle dot closes a verse unit. Hyphens join parts; Khelathi also writes its lexical catch with a straight apostrophe.                                                                                                                                                                                                                                                                                                                          |
| Bethuan                                                                                                     | Its Helonic stock and desert loans; Bethuan Spelling                  | Period is the sentence dot. Commas and joining hyphens are unmarked in the script. `§` retains the language note's rare register-shift role.                                                                                                                                                                                                                                                                                                                                                               |
| Bizarian, Helonic, Valtari                                                                                  | Each note's phonology and Helónika spelling                           | Period is the sentence dot. Commas and joining hyphens are unmarked; colon and semicolon are not alternative sentence dots.                                                                                                                                                                                                                                                                                                                                                                                |
| Élavendri, Provenzal, Tarveni                                                                               | Their own palettes, the shared guide and registered names             | Period is the sole sentence pause in Semaron.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Varokhi                                                                                                     | Its forest palette, phonology and the shared guide                    | Period is the sentence pause; a joining hyphen retains its lexical role.                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Khazari                                                                                                     | Its consonant skeletons, stress rule and Pirzath Spelling             | Period, comma, imperative `!` and hyphen are distinct signs. Only `“` and `”` write the quote pair. `@ # $ % ^ &` are the established sources of the six higher numeral signs, not punctuation.                                                                                                                                                                                                                                                                                                            |
| Senali                                                                                                      | Its clean-consonant palette and optional performance notation         | No sentence punctuation. A hyphen joins parts. Editorial gaps and omissions are outside the Senali text.                                                                                                                                                                                                                                                                                                                                                                                                   |
| Vedyari                                                                                                     | Its two spoken registers and Vedyakshara Spelling                     | Comma is the short one-knot pause; period is the full two-knot stop. A straight apostrophe writes a lexical cut, and a hyphen joins parts. Questions and commands are carried by words.                                                                                                                                                                                                                                                                                                                    |
| Ekpelu, Hvarn, Jurthati, Kalihari, Ki'i'chek, Nyáluban, Okharik, Osket, Sovidur, Tantsou, Taruzeli, Tellumi | Each note's palette and phonology, and the shared pronunciation guide | Common transcription uses editorial period, comma, colon, semicolon, question and exclamation marks, curly double quotation marks, parentheses, dashes, ellipsis and joining hyphen. These are reader guidance and claim no native signs. A straight apostrophe is also admitted where the language documents a catch. Ki'i'chek additionally keeps its documented curly lexical catch `’` in established names, without giving it a quotation or pause role. Tone is not added to ordinary transcription. |
| Grukar, Nyáluban Drum-Speech                                                                                | Their notes explicitly describe no independent written words          | An empty inventory declares that lack of writing. Transcribe the drum register's spoken words under Nyáluban.                                                                                                                                                                                                                                                                                                                                                                                              |
| Vylari                                                                                                      | Its language note and grave-vowel spelling exception                  | Period alone is punctuation. `à` is a lexical catch, not quotation.                                                                                                                                                                                                                                                                                                                                                                                                                                        |

Digits `0` through `9` are explicit where a native numeral row or the common
transcription convention supplies them. The Veldikko inventories do not add a
numeral system. Acute stress and the separating `ë` follow the shared guide;
where a note forbids marks or leaves tones unwritten, its repertoire does not
fill them in. Osket and Sovidur retain their documented rounded `ö` and `ü`.

`npm run lint:roman` checks that every language selected by
`package-build.config.yaml` names a language note with an explicit inventory.
The configured content linter (`package-build lint`, also `npm run
lint:addresses`) checks tagged text against those inventories, including child
spans in English verse fences, inherited languages and reference labels.
Standalone Markdown formatting is not the language-character check. Keep
editorial gaps in a `lang=zxx` child span; do not add their symbols to a native
alphabet just to make a passage pass.

### 3.1 `data.sounds` and the flavour palette

`data.sounds` states the letters and the rules a word keeps. It is the data half
of the language's **flavour palette**: favoured sounds, endings and shapes. The
prose half is the note's "How the language sounds" section, which also states
what the language leaves out. The palette follows the tongue's model language,
its "leaves out" line included.

Vylari's, as its note states it:

```yaml
sounds:
  edges:
    - { edge: openCluster, sounds: [st, pr, pl, tr, kr, kl, br, bl, dr, gr, gl, fr, fl, thr] }
    - { edge: closeConsonant, sounds: [s, n, r, l] }
  clusters: { max: 3 }
  stress: { two: first, longer: penultimate, mark: acute }
  syllables: { vowelPairs: [ai, au, oi, aa, ii, uu] }
```

Read it as: a Vylari word may open on one of those clusters, may close on _s_,
_n_, _r_ or _l_, holds at most three consonants together, stresses by the
spelling guide's rule with an acute for an exception, and keeps the vowel pairs
listed. The prose of the note then says the rest: "Most words have two or three
syllables, and a word ends on a vowel or on _s_, _n_ or _r_", and, under "What
Vylari leaves out", that it has no _kh_, _gh_ or _dh_ and no _ei_ or _eu_.

The closed vocabulary of `data.sounds` is: `letters`, `edges` (`openConsonant`,
`openCluster`, `closeConsonant`, `closeCluster`, `innerCluster`, `vowelPair`,
`glide`, `syllabic`), `clusters`, `stress`, `finals`, `syllables`, `joining`,
`joins`, `marks`, `skeleton`, `frames`, `readPast` and `mutations`. A value
outside a closed list is an error at the value.

**Every coined or respelled word is checked against the palette**, as well as
against Earth words, so simplifying never flattens the tongues into one sound.
The check is a reading: compare the word with the `data.sounds` of the note and
with the prose palette, then with a few existing words of the same tongue.

### 3.2 `data.words`: the lexicon

Each word is one entry of `data.words`, and the language of a word is the note
it sits on. Vylari's `ulthas` and `zalvon`:

```yaml
- form: ulthas
  class: n
  field: The hallowed and the gods
  gloss: "a god; anything hallowed"
  source: { kind: inherited }
  built: ["ulth-", "-as"]
- form: zalvon
  class: n n
  plural: zalvar
  field: The hallowed and the gods
  gloss: "the worship of the state; the imperial cult"
  source: { kind: inherited, form: dhalwon }
```

| Key             | Meaning                                                                                                                                                                                                                                                               |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `form`          | The word as the setting writes it, in the roman spelling. A form may stand in several classes; two entries with the same form and class are an error unless each declares a distinct `sense`.                                                                         |
| `class`         | A base and its modifiers, separated by spaces: `n`, `v`, `adj`, `adv`, `pron`, `num`, `part`, `art`, `conj`, `dem`, `rel`, `call`, `name`, `stem`, `pref`. `n f` is a feminine noun, `n n` a neuter. A modifier must be declared in the note's `data.classModifiers`. |
| `field`         | One of the names in the note's `data.fields`. A field the note does not declare is an error.                                                                                                                                                                          |
| `gloss`         | What the word means: one sense as a string, or a list of senses.                                                                                                                                                                                                      |
| `sense`         | A lowercase slug naming this entry among the entries that share its form and class, such as `frost`. Needed only where the form and class repeat; a citation selects the entry with `[chen]{sense=frost}`.                                                            |
| `plural`        | Only where the noun's plural differs from the language's plural rule. `zalvon` is `n n` with the plural `zalvar`.                                                                                                                                                     |
| `built`         | The pieces the word is made of: lexicon words and affixes, written as the lexicon writes them (`ulth-`, `-as`). A piece that no word, affix or element of the lineage glosses is a warning.                                                                           |
| `source`        | `kind` is one of `borrowed` (with the `language`), `inherited`, `kept`, `worn`, `coined`, `substrate`, `island`. `inherited`, `kept` and `worn` give the older `form` where the note knows it.                                                                        |
| `variants`      | Other forms of the word, such as a short form beside a long one. A variant is a known word to the lexicon check.                                                                                                                                                      |
| `concept`       | The id of the core concept the word serves, or a list of ids. See [the core vocabulary](#6-the-core-vocabulary-and-the-core-report).                                                                                                                                  |
| `native`        | An exception to the script's sound rules: `{map, font?, text}`. See [Native forms](#83-native-forms-the-dictionarys-exceptions).                                                                                                                                      |
| `pronunciation` | A respelling, where the note gives one.                                                                                                                                                                                                                               |
| `note`          | What a source says of the word beyond its pieces.                                                                                                                                                                                                                     |

Gender and plural are written only where a language's notes use them:
**nothing is filled in for completeness**, and no lint checks them.

### 3.3 `data.grammar`

Grammar is optional, and only a stated key's shape is checked. A language may
state one plural rule, one regular verb pattern or that its verbs do not
change, that its adjectives and pronouns agree with nouns by taking the noun
endings for gender and number, and that its participles attach to the verb
root. The schema has no cases, declensions, tenses, moods or irregular-verb
tables, and no sound-change derivation.

Aelwythi has an expressly defined prose register in
`assets/content/Skills/Languages/Eilwithi_Language.md`: strict singular _dhau/dhii_,
plural _yii/yuu_, singular present endings and finite plural _-en_, with the
listed exceptional and modal forms. Follow its tables when writing a passage;
only the finite auxiliary inflects in _wii hàven kòm_. Its ordinary questions
use inversion and its negatives put _not_ after the finite verb. This is
author guidance with usable forms in `data.words` and `variants`; it adds no
grammar keys or automatic conjugator. It changes neither the pronunciation
guide nor the Semaron spelling map. Definitions and commentary remain modern.

Vylari states all four:

```yaml
grammar:
  plural:
    - { ending: alon, becomes: alar }
    - { ending: os, becomes: oi }
    - { ending: on, becomes: oi }
    - { ending: is, becomes: oi }
    - { ending: as, becomes: oi }
    - { ending: a, becomes: ai }
    - { ending: e, becomes: oi }
    - { ending: i, becomes: oi }
    - { ending: o, becomes: oi }
    - { ending: u, becomes: oi }
    - { ending: "", becomes: oi }
  verbs:
    replaces: then
    persons: { I: men, you: zen, heShe: zor, we: mar, youAll: zar, they: zoi }
  agreement: { classes: [adj, pron], endings: [os, a, on, as] }
  participles: { root: [athen, ethen], affixes: ["-andar", "-thos"] }
```

- **`plural`** is a list of `{ending, becomes}`; the first row that fits supplies
  the plural of a noun, and a noun's own `plural` wins. An empty `ending`
  appends; an empty `becomes` removes. An entry gives its plural only where it
  breaks the rule.
- **`verbs`** is `{invariant: true}` (Tantsou, Kalihari and Valtari state this)
  or the six present forms in order: I, you, he/she, we, you all, they. With
  `replaces`, the endings take the place of the citation form's closing letters:
  `lokathen` gives `lokamen`, `lokazor` and the rest.
- **`agreement`** names the classes that agree with a noun and the singular
  endings they agree by, one per gender. `alathos`, a pronoun, gives `alatha`
  and `alathon`, and the plural rule gives their plurals.
- **`participles`** names the verb-root endings and the suffixes that attach to
  the root. `lokathen` has the root `lok-`, which gives `lokandar` and
  `lokthos`.

The word check **recognises** these forms and never demands one. A noun stated
with its own plural and the plural the rule gives both pass.

### 3.4 `data.affixes`

An affix states how it joins a stem. The check reads only declared keys:

```yaml
- form: "-as"
  gloss: "a hallowed noun: a god, a founder, a hallowed thing"
  attaches: "replaces the final vowel"
  replaces: vowel
  examples: ["ulth- > ulthas"]
- form: "-thos"
  gloss: "done, suffered: the past participle"
  attaches: "added"
  examples: ["kelmar- > kelmarthos"]
```

- **`replaces`** is `vowel` for any closing vowel, or the letters it takes the
  place of (`replaces: andar`). An affix with no `replaces` is added to the
  whole stem.
- **`attachesTo`** limits a suffix to the word classes it lists:
  `attachesTo: [n]`.
- **`attaches`** is prose for a reader. The check never reads it. An affix whose
  `attaches` says it replaces, drops or takes the place of a closing sound but
  states no `replaces` is an error from `npm run lint:affix-replaces`.
- **`front`** gives the form after front vowels in a language with vowel harmony.

**Words win over affix rules.** When an affix rule and an established word
disagree, the affix changes: correct its `replaces`, `attachesTo` or `front`
until the word is one of its regular forms, and leave the established word
as it is. To see every form a language's rules give, each beside its word:

```console
$ package-build lexicon vyl --map semaron --derived | grep -P '\tulthathen$'
```

Vedyari's affix `-ija` states `replaces: vowel` and the example
`karmu > karmija`, and its station names `danhija`, `sentija` and `ritrija` are
lexicon words that name their pieces in `built`.

### 3.5 `data.register` and the tongue tags

The register lists every name the setting gives in the language's reach, each
with the tongue it is in. A name a mapped run uses must be in the register of
the run's own language. See [Registering a name](#7-registering-a-name).

`data.tongues` declares the tags a register row may use, each with its meaning:

```yaml
tongues:
  - { tag: vylari, meaning: a Vylari name, language: skill-vylarilng }
  - { tag: kept, meaning: "a loanword kept in its source tongue's spelling, by ruling" }
  - { tag: translation, meaning: a name given in the language of these pages }
  - { tag: exonym:<tongue>, meaning: "a name another people gives, in the tongue named" }
  - tag: other:<tongue>
    meaning: "a name in another tongue of the setting, as its speakers give it"
  - { tag: other, meaning: a name in no tongue these pages name }
  - { tag: ancient, meaning: "a letter of ancient Vylari" }
```

| Tag                | Meaning                                                                                               | Checked against another register |
| ------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------- |
| `<own>` (`vylari`) | A name in this language. Its `language` key links the tag to the language note.                       | No                               |
| `translation`      | A name given in the language of the pages, as a translation. It never counts as a word of the tongue. | No                               |
| `other:<tongue>`   | A name in another tongue of the setting, as its speakers give it.                                     | Yes                              |
| `exonym:<tongue>`  | A name another people gives, in the tongue named.                                                     | Yes                              |
| `kept`             | A loanword kept in its source tongue's spelling, by ruling.                                           | No                               |
| `other`            | A name in no tongue these pages name.                                                                 | No                               |
| `ancient`          | A letter of the ancient stage of the language, where a note declares it.                              | No                               |

`translation` is accepted everywhere without being declared. Every other tag a
row uses must be declared in `data.tongues`, and a declared family tag
(`other:<tongue>`) stands for every tongue after the colon.

### 3.6 The remaining keys

| Key                       | What it holds                                                                                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data.fields`             | The named fields that `field` on a word chooses from, each `{name, holds}`.                                                                                               |
| `data.classModifiers`     | The modifiers a word's `class` may carry in this language (`m`, `f`, `n`).                                                                                                |
| `data.family`             | The parent language note. A daughter reads the parent's words as its own, and the parent's parent's in turn. Grammar is not inherited. Provenzal and Tarveni name Vylari. |
| `data.core`               | `true` where the language must cover the core vocabulary. Not inherited.                                                                                                  |
| `data.emphasis`           | `rubric`, `overline` or `words`: how the language marks a stressed word. `words` refuses stars in the language's runs. Vylari states `words`.                             |
| `data.retired`            | Forms the setting does not write, each with `instead` and `why`. `{form: Murkas, instead: Pozerandi, why: a month named with an echo of an Earth god}`.                   |
| `data.cognates`           | The form one older word takes in each language of a set, on the eldest language.                                                                                          |
| `data.names`              | Name lists for generating names.                                                                                                                                          |
| `data.scope`              | The notes the register covers.                                                                                                                                            |
| `data.elements`, `roots`  | What the language's names or words are built from.                                                                                                                        |
| `data.older`              | Words and names older than the language's rules.                                                                                                                          |
| `data.soundChanges`       | Named sets of ordered changes between related languages.                                                                                                                  |
| `data.negation`, `naming` | How a verb is negated; the shapes, edges and sources of names.                                                                                                            |

### 3.7 Findings in a language note

Each finding is at the key at fault. These are real, from this repository's
build.

| Finding                                                                                                                                                                                                                       | Fix                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `` `zaron` stands twice in this language, first at `data.words[0]` ``                                                                                                                                                         | Delete the second entry, or give the second a different form.         |
| `` the field `Law` is not one of this language's `data.fields` ``                                                                                                                                                             | Use a field the note declares, or declare the field.                  |
| ``the class `noun`: `noun` is not a word class base``                                                                                                                                                                         | Write the base: `n`, `v`, `adj` and the rest.                         |
| `` "colour" is not a key of `data.words[2]`; it takes only `form`, `variants`, `name_sort`, `class`, `plural`, `field`, `gloss`, `concept`, `source`, `built`, `note`, `pronunciation`, `tones`, `root`, `frame`, `native` `` | Remove the key; the vocabulary is closed.                             |
| `` `smel-noun` is not a core concept; did you mean `smell-noun`? ``                                                                                                                                                           | Write the id the concept list declares.                               |
| `` the tongue `nordmal` is not declared in `data.tongues` ``                                                                                                                                                                  | Declare the tag, or use a declared one.                               |
| `` `Dunharra` is registered as `other:dunhari`, but the register of Dunhari Language (skill-dunharlng) lists no `dunhari` name `Dunharra`; … ``                                                                               | Correct the spelling, or register the name in its own language first. |
| `` `data.grammar.agreement.classes[0]` is `adjective`, which is not a word class; did you mean `adj`? ``                                                                                                                      | Write the class base.                                                 |
| `` `data.words[4].native[0]` states what the rows already give: … a native form is stated only where the rows spell the word differently ``                                                                                   | Delete the `native` entry.                                            |
| ``the piece `ulth-` of `ulthas` matches no word, affix or element of this language or its ancestors, so it prints with no gloss`` (a warning)                                                                                 | Add the stem as an element or word, or correct the piece.             |

## 4. Stress as data

A language's stress rule is a key, `data.sounds.stress`:

```yaml
stress: { two: first, longer: penultimate, mark: acute }
```

- **`two`** places the stress in a word of two syllables: `first` or `last`.
- **`longer`** places it in a word of three or more, counted from the end:
  `antepenultimate`, `penultimate` or `final`.
- **`mark`** is the diacritic that marks a stress the rule would not choose and
  moves the stress to the syllable it sits on: `acute`, `grave` or
  `circumflex`. The roman spelling uses the acute.

In the roman spelling the stressed syllable is the one with an acute; failing
that, the one with a tone mark (caron or circumflex); failing that, the one the
rule above chooses.

A language that stresses the first syllable of every word states it in full:

```yaml
stress: { two: first, longer: first }
```

`longer: first` places the stress on the first syllable of a word of three or
more, counted from the start rather than the end. Áelendi, Senali, Nordmal,
Hvarn and Nyaluban state it.

**Syllables are vowel groups.** A vowel is a letter whose base is _a_, _e_, _i_,
_o_ or _u_, and a pair that the language lists in
`data.sounds.syllables.vowelPairs` is one syllable. Vylari lists
`[ai, au, oi, aa, ii, uu]`, so _kaira_ has two syllables and is stressed on the
first.

**What reads it.** A `verse` fence with `scan=` counts beats by this rule (see
[Metre](#metre)). Prose in a note that gives an example of stress follows the
same rule: a word the rule stresses correctly carries no acute, and a word that
leaves the rule carries one, on the syllable that is stressed. A language that
states no `data.sounds.stress` cannot be scanned.

**Worked example.** By the spelling guide, _Kelara_ is ke-LA-ra and _Torin_ is
TO-rin. _Kelarán_ is ke-la-RAN, because the acute moves the stress to the last
syllable.

## 5. Coining a word

A coinage is a word the language's lexicon does not hold. **The owner approves
every coinage**, so the workflow is propose, approve, apply.

### 5.1 The rules a coinage meets

1. **It fits the palette.** Compare it with `data.sounds` and the note's prose
   palette, and with real words of the tongue. A word that uses a sound the
   tongue leaves out, or ends in a way the tongue never ends, is refused.
2. **It is not an Earth collision.** An Earth collision is a **whole word of the
   culture's own model language**. A Vylari word that is Latin, a Nordmal word
   that is Old Norse, a Vedyari word that is Sanskrit or Hindi is replaced. An
   overlap with any other Earth language is coincidence, and a stem or a root
   never counts, so a stem or affix written with a hyphen at either end is not
   compared. The model languages are in `SOURCES` in `utils/earth-words.mjs`.
   Khazari's model is Tolkien's Khuzdul, and like Tolkien it writes a two-root
   name as two dashed parts. Tolkien's words are his: a whole Khuzdul word is a
   collision for Khazari, and a whole Quenya or Sindarin word is one for Senali,
   whose Finnish model Quenya shares. `SOURCES` holds no list for Khazari, so
   no command catches a Khuzdul collision: compare by reading.

   A word's `variants` are compared as well as its `form`. The one exception is
   `RULED_KEPT` in `utils/earth-words.mjs`, which lists, by language note, the
   forms the owner has ruled to keep although they are whole Earth words, each
   with its reason. A spelling a protected work quotes is one such reason only
   where the owner has ruled that the work keeps it, and the entry names that
   work. Otherwise a colliding word is respelled everywhere it appears,
   protected works included. Nothing enters `RULED_KEPT` without the owner's
   ruling.

3. **A replacement keeps the tongue's length weighting.** Only a whole Earth word
   or name is replaced; an Earth-like root inside a compound is flavour. A
   replacement may be longer or shorter than the form it replaces, so long as
   the tongue's words and names, taken together, keep its model's
   syllable-count weighting.
4. **It is readable.** See [Readable beats correct](#readable-beats-correct).
5. **It is not a form the setting has retired.** `data.retired` in the language
   note lists the forms the setting does not write, each with what is written
   instead. `npm run lint:retired` sweeps prose for the names in its table.
6. **It enters `data.words` before it is used.** A passage never uses a word
   the lexicon does not hold.

### 5.2 The workflow

1. **Propose.** A question for the owner goes on the issue or pull request it
   concerns, with `@toastygm` and the `status/question` label. A proposal lists,
   for each coinage:

   | Field                     | Content                                                         |
   | ------------------------- | --------------------------------------------------------------- |
   | `form`                    | The roman spelling.                                             |
   | `class`, `field`, `gloss` | As the entry would state them.                                  |
   | `built`, `source`         | The pieces, and `coined` or the older form.                     |
   | `concept`                 | The core concept it serves, if any.                             |
   | Palette note              | Which sounds and endings of the tongue it uses.                 |
   | Earth check               | The result of `npm run lint:earth-words` where the lists exist. |
   | Reading                   | How a reader says it.                                           |

2. **The owner approves.** An agent stops here and writes no passage that uses
   the coinage. A proposal that the owner changes is changed, not defended.
3. **Apply.** Add the entry to `data.words` of the language note, in the field
   it belongs to, and use the word. Run `package-build lint` and
   `npm run lint:earth-words`.

**Earth-checking a candidate before it is in a note.** `lint:earth-words` reads
`data.words`, so a candidate is checked by a trial: in a scratch worktree
(`.claude/worktrees/<name>`, after `npm ci`), add the candidate as an entry of
the language note's `data.words`, run `npm run lint:earth-words`, and revert the
note with `git checkout -- <note>` before anything is committed.

A word that is only a new regular form of an existing word (a plural, a verb
form, an affixed form whose affix states `replaces`, an agreeing form or a
participle) is not a coinage and is not added: the word check recognises it.
`package-build lexicon vyl --map semaron --derived` lists the forms the
language's rules give. Aelwythi's prose paradigms are an explicit exception:
declare a needed inflected form in its existing word's `variants` when the
word check cannot derive it. Keep the same meaning and review it against the
language note; do not add a second headword for a regular inflection.

## 6. The core vocabulary and the `core` report

`assets/content/Reference/Core_Vocabulary.md` (a `doc` note) lists the concepts
every human language of Thalorna has a word for: the senses, the passions, the
loves, the parts of the body, the common needs, the common things of a
household, the numbers, the colours, kinship and the basic verbs. The tongues
of the other folk, and the drum register of Nyaluban, are outside it.

**Each human language covers every concept, and the owner approves every
coinage that covers one.** Three keys carry it:

| Key                    | On              | Meaning                                                           |
| ---------------------- | --------------- | ----------------------------------------------------------------- |
| `data.concepts`        | a `doc` note    | `{id, gloss, group}` entries, in the order the report lists them. |
| `data.core`            | a language note | `true` where the language must cover the list.                    |
| `data.words[].concept` | a word          | The id of the concept the word serves, or a list of ids.          |

An entry of `data.concepts`:

```yaml
- { id: smell-noun, gloss: "a smell; a scent", group: senses }
```

A word that serves a concept:

```yaml
- form: varelon
  class: n n
  field: The hallowed and the gods
  gloss: "faith; trust; the holding of a thing true"
  concept: faith
  source: { kind: coined }
```

A `concept` that names no id of the list is an error at the id, with the
nearest id offered: `` `smel-noun` is not a core concept; did you mean `smell-noun`? ``.

**The report** lists, for each language that states `core: true`, the concepts
it has no word for, grouped and counted:

```console
$ package-build core --language skill-vylarilng
$ package-build core --json
```

`--language` reports one language by name, shortcode or reference whether or
not it states `core`; `--json` serves an agent working through it. **A missing
concept is never a lint failure.** The report is the work list, and the exit
status stays 0. To fill a gap: choose the concept, propose a word under
[Coining a word](#5-coining-a-word), and after approval add it with `concept:`.
An existing word that already means the concept gets the `concept:` key and no
new word.

A daughter language reads the words of its `data.family` chain as its own, so a
parent's tagged word covers the daughter's concept. `data.core` is not
inherited.

## 7. Registering a name

A name used in a mapped run goes into the language note's `data.register`
before it is used, with its tongue:

```yaml
register:
  - { name: thordimalon, tongue: vylari }
  - { name: The Arcane Order, tongue: translation }
  - { name: brazemandi, tongue: vylari, built: [brazem-, -andi] }
  - { name: epistémion, tongue: other:helonic }
```

**A language with a one-case encoding writes its forms in lowercase.** Every
encoding of a language must spell every word, name-list entry and register name
in its note, and an encoding for a script without capitals accepts only
lowercase letters. Where any encoding of the language is one-case, its
`data.words`, its name lists and every register row but a `translation` row are
lowercase, even where its `data.roman` keeps capitals for another script.
Vilari is written in Semaron, which has capitals, and in Tharavarkon, which has
none, so its register holds `thordimalon` and `epistémion`. A `translation` row
is English and keeps its capitals, as `The Arcane Order` does. A capital in a
checked form is an `encoding.roman-spelling-invalid` error at that form.

- **A name in this language** takes the language's own tag, `vylari`, with
  `built` when the name is made of the language's words and affixes.
- **A foreign name used in this language's text** is listed as `other:<tongue>`
  (a name in another tongue as its speakers give it) or `exonym:<tongue>` (a
  name this people gives to another). **It must also be in its own language's
  register**: the build checks it. `epistémion` is listed in Vylari as
  `other:helonic`, and Helonic's register lists `Epistémion` as `helonic`; the
  check matches the two names whatever their case. The
  tag `helonic` is declared in Helonic's note with `language: skill-helonclng`,
  and that declaration is what links the tag to the note. A tongue that no
  declaration links to one language note, or that two declarations link, is an
  error at the row's `tongue`. A misspelt foreign name is an error at its name:

  > `` `Dunharra` is registered as `other:dunhari`, but the register of Dunhari Language (skill-dunharlng) lists no `dunhari` name `Dunharra`; correct the spelling, or register the name there first ``

- **Which register a name is checked against depends on the run.** A bare name
  in a `lang=vyl` run is checked against Vylari's register, so a Khelathi name
  there needs the row `other:khelathi` in Vylari, and the same name in
  Khelathi's register as `khelathi`. A name in a span of its own,
  `[Meqes]{lang=khel}`, is checked against Khelathi's register alone, and
  Vylari's needs no row for it.
- **`translation`** rows are renderings in the reader's language and never count as words of the
  tongue.
- **Bare `other`, `kept`, `ancient` and `translation`** rows are not checked
  against another register.
- **A multi-word name** is checked word by word.
- **A new name passes the invented-word rules** like a coinage: palette, Earth
  collisions and readability.
- **A name is not a word in prose.** A proper name in the setting's prose is
  marked and linked as described in `CONTRIBUTING.md`, "Names in prose".

**A row that is a proper name states its `kind`.** The allowed values are
`given`, `byname`, `place`, `body`, `deity`, `people` and `work`, and no
others: any other value is an error at the row's `kind`. The first three are a
person's names and a place's name; the other four sort the names that are
neither a person nor a place.

```yaml
register:
  - { name: pramiza thelvaris, tongue: vylari, kind: given }
  - { name: veldis, tongue: vylari, kind: byname, built: ["veld-", "-is"] }
  - { name: vindara, tongue: vylari, kind: place }
```

```yaml
register:
  - { name: kelwanuk, tongue: kelwanuk, kind: people, built: [kelwa, -anuk] }
  - { name: tsilkasanuk, tongue: kelwanuk, kind: body, built: [tsilkas, -anuk] }
  - { name: tsawa hemkis, tongue: kelwanuk, kind: deity, built: [tsawa, hemkis] }
```

- **`given`** is a person's given name, a name a person goes by alone, or a
  person's full name led by the given name.
- **`byname`** is a name a person bears with the given name: a family, house,
  clan, lineage or tribe name in its place in the person's full name, whether
  it follows the given name or, as a Jurthati or Tantsou house does, comes
  before it.
- **`place`** is the name of a settlement, site, region, feature, structure or
  world, and of a polity whose name is the name of its place note.
- **`body`** is the name of a body of people: a faith, an order, a guild, a
  polity named for no place, and a band, house, hearth or lineage named as a
  group.
- **`deity`** is the name of a deity or a spirit.
- **`people`** is the name of a people, a tongue or a script. A people's own
  name that is also the name of its tongue is one `people` row.
- **`work`** is the name of a work: a book, a song or a code of law.
- **A group's name is `body` or `byname` by how the notes use it.** Where the
  notes name the group itself, as in "the hearth of Ghelmun", "the Tsolang say"
  or "the _Tsilkasanuk_ are the Eagle House", the row is `body`. A person
  written as of a group, "Given of the Group" with English "of the" or the
  tongue's own word for "of", is named as a member of the group, and the group
  is still named as a group, so the row is `body`: _Hevrel, of the Klemverd
  hearth_ and _Kiroba of the Shókuma_ make Klemverd and Shókuma `body`. Where a
  person carries the name with a given name, as a house, tribe or family name
  in its place in the person's full name, the row is `byname`. A carried name
  is placed directly with the given name, after it or before it, or is joined
  to it by the tongue's linking word, such as Varokhi _ira_ or Nyáluban _nu_:
  _Vristulf ira Harvith_ makes Harvith `byname`. A group's name in a language
  note's name list, such as its list of bands or houses, is `body` unless the
  notes write it as a name a person carries in this way.
- **Choose the kind from the name's use**, not its spelling: from the notes it
  names and the prose that uses it. A place in a title such as _Heir of
  Brevavesh_ is still a `place`, not a family name.
- **A birth sign, a month or an event takes no `kind`**, though it is a
  proper name.
- **A word that is not a name never takes a `kind`**: a rank, an office, a
  plant or a practice, even where it is capitalized.
- **A row's `kind` declares what sort of name the row is.** A native row that
  states one is a name, not a word of the tongue, and needs no glossary entry
  to explain it.

### 7.1 A note's names by language

The register lists the names a language gives; a note lists its own names. A
note's `name.full` is the title English text uses: the Rómandon name of an
in-world subject, or the English name of an English-named subject. A note may
leave `full` out, and its title is then its single language form, or failing
that the form in the note's own language. Every other name it goes by is
listed under the code of its language, the code `package-build.config.yaml`
`languages:` maps to that language's note, or `en` for an English alternate:

```yaml
name:
  full: Stóraldstjori
  en: [Saga-Master]
  nord: { full: sogmadur }
```

- **A setting language takes a map** of `full`, the name as that language
  writes it; `demonym`, its word for one of the people, on a note that states a
  demonym; and `aliases`, its further forms. The list form
  (`vedy: [bharava-devabhona, devabhona]`, standard form first) is deprecated
  for every language but English and converts to the map.
- **`name.en` is a list of English alternates**, never the title. It never
  repeats `full` and takes no `full` or `demonym`.
- **Every language form and every demonym is Rómandon**, spelled by Pronouncing
  Thalorna with its marks. No name has an English respelling.
- **A caseless language's forms are lowercase**: Tenlaya, Khelathi, Nordmal and
  every other tongue whose `data.roman` holds no capital letter. A note's forms
  follow `data.roman`, not the register, so a note's Vilari form keeps its
  capital while Vilari's register writes the same name in lowercase.
- **A people** gives its own name under its own code, and another people's name
  for it, an exonym, under that people's code.
  A name a note carries this way needs no `exonym:<tongue>` or `translation`
  row in the register.
- **Names match whatever their case**, so `[tenlaya]{.name}` names the note whose
  forms hold _tenlaya_.

### 7.2 A note's language

Every note is in one language, its `data.lang`: a code from `languages:` or
`en`, never an address. A culture note states it, and every being, affiliation
and place of that culture takes it. A note that states none takes its culture's
language, then its `parents`' language, nearest first, then `en`. State
`data.lang` wherever that derivation gives the wrong tongue:

```yaml
data: { culture: tenlayaclt } # the note is in Tenlaya
data: { lang: kiichek } # a note in Ki'i'chek whatever its region speaks
```

## 8. Scripts, fonts and mappings

### 8.1 Which script, which font, which mapping

A script is a `type: skill`, `subType: script` note under
`assets/content/Skills/Scripts/`, whose `data.script` lists the faces it is
drawn in, and how it marks emphasis. A mapping is a `doc` note under
`assets/content/Lore/Scripts/`. The common mapping serves a script's shared
transcription; Aelwythi also has an orthographic Semaron mapping.

| Script         | Script note                                | Faces (`font=`)                  | Mapping (`map=`)              | Direction     |
| -------------- | ------------------------------------------ | -------------------------------- | ----------------------------- | ------------- |
| Semaron        | `Skills/Scripts/Semaron_Script.md`         | `semaron-kuriale`                | `semaron`, `aelwythi-semaron` | left to right |
| Pirzath        | `Skills/Scripts/Pirzath_Script.md`         | `pirzath-carved`, `pirzath-hand` | `pirzath`                     | left to right |
| Thuravark      | `Skills/Scripts/Thuravark_Runic_Script.md` | `thuravark-carved`               | `thuravark`                   | left to right |
| Qalezu         | `Skills/Scripts/Qalezu_Script.md`          | `qalezu-hand`                    | `qalezu`                      | right to left |
| Khelathi-zethu | `Skills/Scripts/Khelathi_zethu_Script.md`  | `khelathi-zethu-glyphs`          | none                          | right to left |

The other script notes state no `data.script`, so no face and no mapping draws
them. Every face is a face of `@heroiclands/fonts`; `font=` names it by its
class without `hl-` (`hl-semaron-kuriale` is `font=semaron-kuriale`), or one of
the generic families `mono`, `serif` and `sans`.

**A language names its script.** A language note's `data.writtenIn` states the
mapping and the face its text is usually written in:

```yaml
data:
  writtenIn: { map: semaron, font: semaron-kuriale }
```

A run opts into these defaults with `.nativefont` and an explicit `lang=` on
that same construct. Thus `{lang=vyl}` stays roman, while
`{.nativefont lang=vyl}` selects Semaron Kuriale and the Semaron mapping.
This applies to spans, `:::` blocks, verse fences and scroll fences. Explicit
`font=` and `map=` override the defaults independently; a missing default font
requires an explicit `font=`. A native face or map without `.nativefont` is an
error. The chosen face must support the chosen mapping.

| Language          | `writtenIn`                           | Another script a run may name                              |
| ----------------- | ------------------------------------- | ---------------------------------------------------------- |
| Aelwythi (`aelw`) | `aelwythi-semaron`, `semaron-kuriale` |                                                            |
| Vylari (`vyl`)    | `semaron`, `semaron-kuriale`          |                                                            |
| Provenzal         | `semaron`, `semaron-kuriale`          |                                                            |
| Tarveni           | `semaron`, `semaron-kuriale`          |                                                            |
| Élavendri         | `semaron`, `semaron-kuriale`          |                                                            |
| Valtari           | `semaron`, `semaron-kuriale`          |                                                            |
| Varokhi           | `semaron`, `semaron-kuriale`          |                                                            |
| Nordmal (`nord`)  | `thuravark`, `thuravark-carved`       |                                                            |
| Khazari (`khaz`)  | `pirzath`, `pirzath-hand`             | `pirzath-carved`                                           |
| Khelathi (`khel`) | `qalezu`, `qalezu-hand`               | `khelathi-zethu-glyphs` with `zethu`, the sacred hand      |
| Atárzadi          | `qalezu`, `qalezu-hand`               |                                                            |
| Dunhari           | `qalezu`, `qalezu-hand`               |                                                            |
| Nyáluban (`nyal`) | none; oral language                   | A foreign transcription may explicitly name its own script |
| Senali (`sina`)   | `veldikko`, `veldikko`                |                                                            |
| Áelendi (`aele`)  | `veldikko-aelendi`, `veldikko`        |                                                            |

Tantsou and Jurthati are written in Teng Chou. Tantsou has the encoding
`tanttengchouenc` and Jurthati has `jurttengchouenc`; each writes any encoded
passage, a verse included, from its own lexicon. Neither language states
`writtenIn`, so a run marked with `lang=tant` or `lang=jurt` alone is tagged, in
roman, in the page's font. Foreign names and anything the lexicon
does not hold go through the literal encoding `zxxtengchouenc`.

Nyáluban has no writing tradition of its own and no default `writtenIn`. Present
an oral work as a transcription tagged `lang=nyal`, without `.nativefont`,
beside its English translation. Do not add a duplicate Roman reading or imply a
written original. A foreigner's transcription in another script must be
identified as such and name its map and font explicitly.

Other tongues are written in these scripts by the same mappings: a tongue
borrowing Semaron for the common transcription uses `map=semaron` with its
own `lang=` and dictionary. Aelwythi uses `map=aelwythi-semaron`. A tongue
whose note states no `writtenIn` needs explicit native keys, including
`.nativefont` and `lang=`, whenever it is written in a script.

### 8.2 What a mapping row is

A mapping note's `data.map` holds the rewrite from roman spelling into a
script's code points:

```yaml
data:
  map:
    name: semaron
    vowels: "aeiouAEIOUáéíóúÁÉÍÓÚ"
    rows:
      - ["a", "\U000F0230"]
      - ["th", "\U000F0250"]
      - ["ch", "\U000F0241\U000F0240\U000F0236"]
      - ["aa", "\U000F0248"]
      - { from: "y", to: "\U000F0245", before: vowel }
      - [".", "\U000F0268"]
      - [",", "\U000F0268"]
    fonts: [{ font: semaron-kuriale }]
```

The rows above are an excerpt of `Lore/Scripts/Elavendri_Semaron_Encoding.md`. The file
stores the characters themselves, each row ending in a comment naming its code
points (`# U+F0230`), because formatting rewrites an escape into the character.
The escape is shown here so the excerpt reads in any viewer.

- **`name`** is what `map=` names: lowercase letters, digits and `-`, unique.
- **A row** is `[from, to]` or `{from, to, before?, at?}`. `from` is one or more
  characters, and `to` is any number of them, none included (a script that
  drops vowels writes `to: ""`). `before` is `vowel` or `consonant`. `at` is
  `start` or `end`.
- **The longest match wins.** `th` is one letter, and `t` and `h` are read only
  where `th` does not match. Among rows of one length, a row whose condition
  holds comes before one with none.
- **A row whose condition fails is skipped.** `y` before a vowel is the glide
  letter; elsewhere it takes its plain row.
- **Capitals and marks need rows of their own.** `L` and `l` are two rows, and
  a script with no capitals gives both the same code point. The full stop and
  the comma are characters too: a run that holds one needs a row for it.
- **A character no row matches passes through unchanged**, and the face-coverage
  check then reports it.
- **`fonts`** lists each face the mapping may be used with. A face may carry
  rows of its own, tried first.
- **The code points come from the face's own `fonts.json`.** Every row's `to`
  must be drawn by every face listed.

**A foreign letter a script lacks is written as its nearest letter,** with one
row for the letter, upper and lower case. The name keeps its roman spelling in
the note. Semaron has no _q_, so it carries `["q", …]` and `["Q", …]` with the
code points of its _k_, and _Meqes_ is written ⟨Mekes⟩ in Semaron:

```markdown
[Meqes]{.nativefont lang=khel font=semaron-kuriale map=semaron}
```

Each such row is the owner's to approve. A letter with no row passes through
unchanged and the face coverage check reports it, so a script's missing letter
is a finding until a row writes it.

The "From the Spelling Guide to Semaron" section of the mapping note states in
prose how each part of the spelling guide lands in the script (_ch_ is three
letters because the script has no _c_; a doubled _a_, _i_ or _u_ is the long
vowel; every pause is the one point). The rows are the data, and the prose is
for the reader.

### 8.3 Native forms: the dictionary's exceptions

The sound rules belong to the script, and the exceptions belong to the
language. With `lang=` naming a language that has a `note`, the build reads the
language's `data.words` before the rows. A word that states a `native` form for
the run's mapping is written by it whole:

```yaml
- form: zaron
  class: n
  field: Law
  gloss: an oath
  native:
    - { map: semaron, text: "\U000F0246\U000F0248\U000F023F\U000F023D\U000F023C" }
```

This entry is the sample in package-build's guide, not a thalorna entry; no
language of the repository states a `native` form, because the shared rows
spell every word.

- **A native form states only an exception.** A form equal to what the rows give
  is an error ("states what the rows already give"), which keeps a dictionary
  to its exceptions.
- **There are no stem-level exceptions.** The plural of an exception word is
  another word, and the rows spell it.
- **Capitals.** A capitalised word found only in lowercase takes its capital
  from the rows. When the native form does not begin the way the rows spell the
  first letter, the capitalised word is an error at its place, and the fix is
  the one the message names: state the capitalised word as a lexicon word of
  its own with its native form.

## 9. Marking text

Mark each word or name from a setting language with its language code, even
when it occurs alone in English prose: `[word]{lang="khel"}`. Add the code to
a name span, for example `[Azlet'Kutu]{.name ref=affiliation-azletkutu lang="khel"}`.
The `ref` identifies its note without making a link; an unwritten name uses
`data-type` instead. A name span supplies first-use bold styling, so do not
wrap the name alone in bold markers. An English name uses no setting-language
code. Authors mark the words they use; the build does not search prose for
missing language marks.

`lang=` identifies the language and retains roman spelling in the surrounding
font. Add `.nativefont` with an explicit `lang=` on the same construct to
request native script. `font=` and `map=` independently override its defaults.

| Written                                                                   | What it is                                           |
| ------------------------------------------------------------------------- | ---------------------------------------------------- |
| `[Daimela, helthos.]{lang=en}`                                            | The reader's language in the page's font.            |
| `[Zaron tholmeza]{lang=vyl}`                                              | Roman Vylari, checked against its dictionary.        |
| `[Zaron tholmeza]{.nativefont lang=vyl}`                                  | Native Vylari using its configured mapping and face. |
| `[Zaron tholmeza]{.nativefont lang=vyl font=semaron-kuriale map=semaron}` | The same, with both overrides stated.                |
| `[ad astra]{lang=la font=serif}`                                          | A real language's tag in the reader's serif.         |
| `::: {.nativefont lang=… font=… map=…}` … `:::`                           | Native presentation for a passage of paragraphs.     |
| A `verse` fence with `{.nativefont lang=… font=… map=…}`                  | The same native presentation for a poem.             |

### 9.1 The three cases

1. **Roman, tagged** (`{lang=en}` or `{lang=vyl}`). The language tag alone
   preserves spelling and the surrounding font. A declared language with a
   dictionary is checked in roman as well as in native presentation.
2. **Native code points typed directly** (`{.nativefont lang=… font=…}`).
   A configured or explicit map still applies; characters with no matching row
   pass through unchanged. Without a map, the typed code points reach the face
   unchanged. The language and face checks still apply. Use a keyboard layout
   or input method ([Typing natively](#14-typing-natively)).
3. **Roman mapped** (`{.nativefont lang=vyl}`, or with explicit `font=` and
   `map=` overrides). The dictionary and rows convert roman text, and the face
   coverage check applies to the resulting characters. The source stays
   readable and diffable.

**Native presentation examples.** An oath in High Vylari:

```markdown
::: {.nativefont lang=vyl}
Voza ulthoi okethen denon zaron, ul kalmetharoi.
:::
```

Khazari's default face is Pirzath Hand. Only the carved alternative needs a
font override:

```markdown
::: {.nativefont lang=khaz font=pirzath-carved}
Dalík bant, maríg bant.
:::

::: {.nativefont lang=khaz}
Dalík bant, maríg bant.
:::
```

A native Nordmal span:

```markdown
[hrend]{.nativefont lang=nord}
```

### 9.2 The keys

- **`lang=`** is read in this order: a short name declared in `languages`, then
  a BCP 47 tag for a real language (`la`, `grc`, `en-GB`), checked for its form
  alone. A declared name wins over a tag spelled the same way. A well-formed tag
  one edit from a declared name draws a warning that names the declared one.
- **`.nativefont`** requires an explicit `lang=` on the same construct. It
  selects native presentation using the language defaults and local overrides.
- **`font=`** is a face of `@heroiclands/fonts` or a generic family. An unknown
  name is an error that suggests the nearest face. A package that has not
  installed `@heroiclands/fonts` cannot name a face. Without `.nativefont`,
  only `mono`, `serif` and `sans` are allowed.
- **`map=`** is the `data.map.name` of a mapping note. A `font=` with `map=` is
  one of the faces the mapping lists. A `map=` requires `.nativefont`.

### 9.3 Inheritance

Unmarked text follows its passage. A marked child chooses its own
presentation: a language-only child stays roman, even inside a native passage.
A native child needs its own `.nativefont` and explicit `lang=`; it uses its
own language defaults and overrides, not the parent's font or map overrides.

```markdown
::: {.nativefont lang=vyl}
Voza olmathen thilandon, [Meqes]{lang=khel}, ul voza lorezathen.
[Meqes]{.nativefont lang=khel}
[an oath]{lang=en font=serif}
:::
```

The first _Meqes_ stays roman. The second uses Qalezu, which runs right to
left inside the left-to-right line without an authored `dir=`. An unmarked
span inherits the surrounding language for validation. The gloss retains its
reader-language serif presentation.

### 9.4 What a run may hold

- A language-marked prose span is **plain text**: no link, image, footnote,
  wikilink, code or HTML inside it. A verse reading may combine separate spans
  and language-marked links. Bold and italic markup is allowed only in `lang=en`.
- A marked div holds paragraphs and line breaks only: no heading, list, block
  quote, code fence, table or nested block.
- The text is read as written, so `[`, `]`, `"`, `<<`, `>>`, `!` and
  `@ # $ % ^ &` are characters. A bracket pair is markup only when `(` makes a
  link, `{` a span or a second `[` a wikilink. An unbalanced bracket takes a
  backslash, `\[`.
- A code fence is verbatim: `[…]{…}` inside it stays literal text.
- Text marked with a real language's tag alone keeps its Markdown.

### 9.5 Emphasis in a script

Bold and italic markup is allowed only in `lang=en`. In every other language,
remove the markup or escape it when a literal character is intended, and
express emphasis through the language's word choice and order. This applies
to roman and native text, including inherited language settings. A language
or script's scribal conventions do not permit bold or italic source markup
inside a non-reader-language span.

### 9.6 Where marked text is set

One pre-pass rewrites marked text at the head of every target: the site,
the Foundry compile, the book and the preview. It wraps the converted run in the
face's class, gives it the `lang` from the language's tag, and gives a block in a
right-to-left face `dir="rtl"`. It never writes `<bdo>`, `<bdi>` or a Unicode
direction control. A run converted for a right-to-left face is hidden from the
site's search index. Readers install nothing: the site, Foundry and the book
carry the faces a note uses.

## 10. What the build checks on a mapped run

A run whose declared language has a `note` is checked word by word in both
roman and native presentation. Native presentation also checks mappings and
face coverage. Every finding is `file:line:column: severity: message`, the path
relative to the working directory, at the character it concerns.

| Stage         | Reads                                | Reports                                    |
| ------------- | ------------------------------------ | ------------------------------------------ |
| Keys          | `lang=`, `font=`, `map=`             | An unknown language, font or map           |
| Dictionary    | The language's `data.words[].native` | A native form the rows cannot capitalise   |
| Rows          | The mapping's `data.map.rows`        | Nothing: a character with no row passes on |
| Lexicon check | The language's words and register    | A word the language does not hold          |
| Face coverage | The face's `fonts.json` code points  | A character the face does not draw         |

### 10.1 What the lexicon check accepts

A word passes when it is any of these. The comparison is case folded and NFC,
with `’` read as `'`.

1. **A lexicon word:** a `data.words[].form`, or a form listed in a word's
   `variants`. A multi-word or compound form contributes each of its parts.
2. **A word of a registered name:** a word of a `name` in the language's own
   `data.register`, under any tongue except `translation`. A name of several
   words is checked word by word.
3. **A regular form of a lexicon word,** made by one rule the language states:
   a noun's plural (its own `plural`, else the first `grammar.plural` row that
   fits); a verb with one ending of `grammar.verbs.persons`; a suffix of
   `data.affixes` that states `replaces`, or its `front` form; an agreeing form
   or a participle.

A compound that is not a word whole is split at its hyphens and en dashes, and
each part is checked. A word with no letter, such as a numeral, is skipped. A
prefix, and an affix that states no `replaces`, make no form.

Any other word is an error at its first character, reported once per run. The
fix is one of: **coin the word** ([Coining a word](#5-coining-a-word)),
**register the name** ([Registering a name](#7-registering-a-name)), or correct
the spelling.

### 10.2 Every finding, with its fix

Each message below is a real finding from this repository's build.

| Finding                                                                                                                                                                                          | Meaning                                                              | Fix                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `` `kelvothar` is not a word of the `vyl` lexicon, a registered name, or a regular form of one; coin it in the lexicon (or register the name) first ``                                           | The word is in no lexicon, register or regular form.                 | Coin it after approval, register the name, or correct the spelling.                                                                       |
| `` `semaron-kurial` is not a font: `font=` names an installed face, or `mono`, `serif` or `sans`; did you mean `semaron-kuriale`? ``                                                             | The face does not exist.                                             | Write the face the message suggests.                                                                                                      |
| `` `semron` is not a map: `map=` names the `data.map.name` of a mapping note; did you mean `semaron`? ``                                                                                         | The mapping does not exist.                                          | Write the name a mapping note declares.                                                                                                   |
| `` `q` is not a declared language (`languages` in package-build.config.yaml) or a BCP 47 tag ``                                                                                                  | The language is neither declared nor a valid tag.                    | Write a declared short name.                                                                                                              |
| `` `vly` is read as a BCP 47 tag; did you mean the declared language `vyl`? `` (a warning)                                                                                                       | A near miss of a declared name, which is also a valid tag.           | Write the declared name.                                                                                                                  |
| `` `?` (U+003F) is not drawn by the font `semaron-kuriale`, and the map `semaron` has no row for it ``                                                                                           | A mark the script does not have. Questions are carried by words.     | Write the question in words, and leave the mark out.                                                                                      |
| `` `x` (U+0078) is not drawn by the font `semaron-kuriale` ``                                                                                                                                    | Roman letters under `font=` with no `map=`.                          | Add `map=`, or type the face's own code points.                                                                                           |
| `` `X` (U+0058) is not drawn by the font `semaron-kuriale`, and the map `semaron` has no row for it ``                                                                                           | A letter the script lacks and no row writes (_c_ outside _ch_, _x_). | Respell with the guide's letters, or remove it.                                                                                           |
| `` `thuravark-carved` is not a font of the map `semaron`; it is for `semaron-kuriale` ``                                                                                                         | The face is not one the mapping lists.                               | Use a face the mapping lists. Further findings follow, one per mapped character, each naming the code point the other face does not draw. |
| `` `vyl` marks emphasis with a word, not a mark; write the word ``                                                                                                                               | Stars in a run of a `words` language.                                | Remove the stars and write the word the language stresses with.                                                                           |
| `` `Dunhara` is not a word of the `vyl` lexicon, a registered name, or a regular form of one; … ``                                                                                               | A foreign name not in this language's register.                      | Register it as `other:<tongue>` or `exonym:<tongue>`.                                                                                     |
| `` `ch` maps to U+F0299 in the map `semaron`, which the font `semaron-kuriale` does not draw ``                                                                                                  | A row writes a code point the face lacks.                            | Correct the row's `to` from `fonts.json`.                                                                                                 |
| `` `zaron` is written U+F0299 by the lexicon of `vyl` for the map `semaron`, which the font `semaron-kuriale` does not draw ``                                                                   | A native form holds a code point the face lacks.                     | Correct the word's `native` text.                                                                                                         |
| `` `Orlan` is capitalised, and the native form … does not begin as the rows spell its first letter, so the rows cannot capitalise it; state `Orlan` as a word of its own with its native form `` | A capitalised exception the rows cannot capitalise.                  | State the capitalised word as its own lexicon entry.                                                                                      |
| `` `data.words[0].native[0]` states what the rows already give … ``                                                                                                                              | A redundant exception.                                               | Delete the `native` entry.                                                                                                                |

## 11. Verse

### A poem in a `verse` fence

A poem is written in a `verse` fence, whose lines and stanzas the build
preserves. The keys go on the fence. Prettier leaves the contents of a fence
byte for byte, so indentation, line breaks and spans survive formatting.

````markdown
```verse {.nativefont lang=vyl font=semaron-kuriale map=semaron}
Voza olmathen thilandon,
.ul voza lorezathen.
```
````

**The fence word is `verse`.** A fence opened with `poetry` is not a verse: it
renders as a plain code listing, the build stays green and no finding is
reported by `package-build lint`. `npm run lint:verse` refuses it:
`a poetry fence renders as code; write the fence as verse`.

A poem is composed, not reference writing. Spelling, dashes, line breaks and
punctuation rules for prose do not apply to it, and a pass over a note never
rewords, trims, reflows or re-punctuates a poem.

### Verse in columns

A poem can be set beside its translation, or in both script and roman.
`cols=N` gives a positive whole number of columns, defaulting to one. With
more than one column, prefix each reading with its column number and spaces.
`numstep=N` numbers logical rows (`numstep=1` every row, `numstep=5` every
fifth). `form=` records the poem's kind and is not read.

A blank line ends a logical row. Within each row, column numbers must be in
`1..cols` and nondecreasing. Omitted columns remain empty. A column's first
reading is foreground and its later readings are grey; each column starts
fresh in the next row. Author every reading explicitly, including a roman
repeat of a native line. Language tags identify words; numbers place them.

From `Lore/Cultures/Vylarian/The_Walking_of_the_Line.md`:

````markdown
```verse {form=epic numstep=5 cols=2}
1 [Thiruthriman sorimamen,]{.nativefont lang=vyl}
2 [The hallowed boundary I sing,]{lang=en}
2 [Thiruthriman sorimamen,]{lang=vyl}

1 [ul alathas kedis alatha valmazor, ul talothoi]{.nativefont lang=vyl}
2 [and the one who walked it, and the stones]{lang=en}
2 [ul alathas kedis alatha valmazor, ul talothoi]{lang=vyl}
```
````

The left cell uses Vylari's configured native script. The right cell holds
the modern reading and a separately authored roman Vylari repeat. Put
`.nativefont`, `lang=`, and any `font=` or `map=` overrides on the actual
native runs. Keep language-marked links separate from adjacent prose spans,
including their spaces and punctuation.

A standalone `***` separates stanzas and resets column order. Leading periods
after the column prefix set indentation; leading spaces do not indent.
Periods at the start of a reading's first span also count; later spans'
periods remain text. For example:

```markdown
1 [.Thiruthriman sorimamen,]{.nativefont lang=vyl}
2 [.The hallowed boundary I sing,]{lang=en}
2 [.Thiruthriman sorimamen,]{lang=vyl}
```

All targets align a row's cells at the top, including empty cells. On narrow
screens the cells stack in numbered order. Findings identify invalid `cols`
values, missing or out-of-order column prefixes, or invalid inline runs.

### Metre

`scan=` turns on a beat check. It names a metre declared once in the package,
as an entry of a `doc` note's `data.metres`:

```yaml
data:
  metres:
    - { name: trimeter, beats: 3, kind: accentual }
```

`kind` is `accentual`, the only kind: a beat falls on a stressed syllable. The
fence states `scan=` with the declared name and a `lang=` whose language note
states `data.sounds.stress` (see [Stress as data](#4-stress-as-data)):

````markdown
```verse {lang=vyl scan=trimeter}
Voza olmathen thilandon.
Ul voza lorezathen.
```
````

This example is package-build's, not a note of this repository: no `doc` note
here declares `data.metres`. A line that cannot scan is a warning at that line.
The beat convention: a word of two or more syllables has one beat, on its
stressed syllable; a one-syllable noun, verb, adjective, numeral or name has a
beat, and a one-syllable particle, preposition, conjunction, adverb or pronoun
has none; a word of four or more syllables may take a second, lighter beat on
its first syllable; the caesura is not written. `scan=` is refused with
`lang=` missing, with a language that states no stress rule, and on a verse in
columns.

## 12. Scripts written in columns, and the `scroll` fence

Teng Chou is written in vertical columns on handscrolls, in classical style,
read top to bottom with the columns read from the right. A passage in a script
written in columns is set with a `scroll` fence. **Inline spans run
horizontally**: a short phrase in the same script sits in a line of prose and
sets its characters left to right.

```text
scroll {.nativefont rows=25 cols=12 lang=<language> map=<mapping> font=<face>}
```

The fence opens a real code fence, so Markdown never reformats its body.

- **Paragraphs.** The lines of a paragraph are joined into one text, so where
  the source breaks a line makes no difference to where a column breaks. A blank
  line starts a new paragraph, flush at the top of a fresh column, with no
  indent and no mark between paragraphs. This is classical practice.
- **`rows=`** is the number of characters in a column, and **`cols=`** the number
  of columns in a panel. Each is a whole number above zero, and either may be
  left out.
- **`lang=`, `.nativefont`, `font=` and `map=`** work as on a verse fence.
  A scroll requires its own `.nativefont` and explicit `lang=`. The language's
  defaults supply its face and map; a missing default face requires `font=`.
  A map's list of faces never supplies a font automatically.
- **The direction comes from the script.** The script note states
  `direction: vertical-rl` in its `data.script`. A script that states no
  direction is written in lines, and a `scroll` fence set in it is an error.
  Markup never states a direction itself.

On the site, in the preview and in Foundry a scroll is a `<div class="scroll">`
with one paragraph per paragraph of text, set with `writing-mode: vertical-rl`.
In the book, each panel is drawn as an image from the face's outlines, and its
alt text is the roman text it was written from.

A script note states the direction in `data.script`:

```yaml
data:
  script:
    fonts: [teng-chou]
    emphasis: rubric
    direction: vertical-rl
```

When the language's note states `writtenIn`, opt into those defaults:

````markdown
```scroll {.nativefont rows=25 cols=12 lang=<language>}
<the passage, in roman, one paragraph per blank-line-separated block>
```
````

**What this repository has.** No script note here states `direction`, and Teng
Chou has no mapping note, so no note contains a `scroll` fence. The
Khelathi-zethu script note says its text is written either right to left in
lines or top down in columns, and the font lays out a line; a column is laid out
by the page.

## 13. Logographic writing: Zethu

Khelathi has one lexicon and two writing systems. **Qalezu writes sounds**:
the `qalezu` mapping's rows, with exceptions only. **Zethu writes meanings**:
no rule turns sound into a Zethu writing.

For a logographic mapping (`logographic: true` in `data.map`), a word's writing
is resolved in this order:

1. **The word's own stored writing:** a `native` entry for the mapping. This
   covers irregular words and set compounds written their own way.
2. **Otherwise its parts' writings, joined:** the roots from the entry's
   `built` list, in order, then the grammar's endings (`data.grammar.native`
   states the plural and the persons once), each carrying its own `native`. An
   affix's `native` states the affix's writing for a `built` piece naming it.
3. **Otherwise its hyphenated parts**, each by the same steps.
4. **Otherwise an error at the word.** **A word is never guessed.**

The rows of a logographic mapping write only the text between words: spaces and
points. A word never falls through to the rows.

**Ambiguity.** One roman form with two entries and different writings is an
error naming every entry's gloss. **Ambiguous forms are resolved by sense:** list the
words with

```console
$ package-build lexicon khel --map zethu
```

where the third column says where each writing comes from: `own`, `parts`,
`none` or `ambiguous`. An ambiguous word's second column is still that entry's
own writing. Pick the entry by its gloss, and write those signs directly in the
run. Signs typed in a run hold no letter, so they are no word and pass through
as typed.

Where the entries declare `sense`, select one in the roman text with
`[chen]{sense=frost}`: the reader sees `chen`, the marker adds no spoken text or
verse beat, and the run takes that entry's writing. An unknown sense, or a bare
form whose entries have different writings, is an error.

**Foreign names are spelled deliberately.** A registered name is written like
any other word, so a name with no writing is an error. A foreign name is written
in sound signs, or in Manuel de Codage (sign ids and joiners) through a mapping
whose rows read that notation, used on a native run with explicit `lang=`,
`map=` and `font=`. Nothing is spelled by sound unless the author does it
deliberately.

**Format controls.** Khelathi Zethu Glyphs lays out quadrats and cartouches
itself, from controls typed between its signs: the vertical and horizontal
joiners, the four corner insertions, begin and end segment, and begin and end
enclosure (the cartouche). **A note that holds Zethu stores the font's own twin
controls, U+1EC60 to U+1EC6D**, and not Unicode's Egyptian Hieroglyph Format
Controls at U+13430 to U+1343D. The twins are right to left and belong to no
script, like the signs, so a browser, Foundry or any HarfBuzz-based renderer
shapes them in the same run as the signs; the Unicode controls belong to the
Egyptian script, and in a browser they fall out of the run and the quadrat
comes apart.

**What this repository has.** The Khelathi-zethu script note lists the face
`khelathi-zethu-glyphs`, and two mapping notes write it. `Khelathi_Zethu_Encoding.md`
declares the logographic map `zethu`. A run marked
`.nativefont lang=khel map=zethu font=khelathi-zethu-glyphs` is written word by word from the `native` writings in the Khelathi lexicon, and a
word with no writing there is an error at the word. `Zethu_Encoding.md` declares
`zethu-mdc`, which writes signs by their ids in the manner of the Manuel de
Codage, for a foreign name or anything the lexicon does not hold:

```markdown
[zeghet ez igelu]{.nativefont lang=khel font=khelathi-zethu-glyphs map=zethu}

::: {.nativefont lang=khel font=khelathi-zethu-glyphs map=zethu-mdc}
11-001:11-002-<13-002*13-003-12-005:16-027>
:::
```

Zethu signs can be entered through the Emacs input method
([Typing natively](#14-typing-natively)). Native presentation still needs
`.nativefont`, explicit `lang=` and a compatible face and mapping; directly
typed code points do not bypass the language or logographic writing checks.

Teng Chou is also logographic: one character per morpheme, in Tantsou one
syllable, shared by Tantsou and Jurthati. `Tantsou_Teng_Chou_Encoding.md`
(`tanttengchouenc`) writes Tantsou the way the Zethu encoding writes Khelathi:
a root resolves from its own `native` writing in the Tantsou lexicon, a
compound from its `built` roots set side by side with no endings, and a word
with no writing is an error at the word. A verse pairs its English block with a
roman Tantsou block carrying `lang=tant enc=tanttengchouenc`. A foreign name is
written through `zxxtengchouenc` with `⟦…⟧` glyph codes.
`Jurthati_Teng_Chou_Encoding.md` (`jurttengchouenc`) writes Jurthati the same
way, except that a particle, an ending or a word with no character is written in
the syllable signs of the face, which sit lighter and smaller beside the
characters, and a verse carries `lang=jurt enc=jurttengchouenc`. A Jurthati word
with no writing is an error at the word: one whose syllable the signs lack, or an
entry whose senses take different characters and is not split.

## 14. Typing natively

A note records Unicode characters, and nothing else. Which keyboard typed them
is the author's business, and the markdown and the build neither know nor care.

`@heroiclands/fonts` ships, under `keyboards/`:

- **macOS layouts** in `keyboards/macos/HeroicLands.bundle`: HL Semaron,
  HL Pirzath, HL Thuravark and HL Qalezu. Copy the bundle to
  `~/Library/Keyboard Layouts/`, log out and in, and add each layout under
  System Settings, Keyboard, Text Input, Input Sources.
- **Windows layouts**: `keyboards/windows/<script>.klc`, the Microsoft Keyboard
  Layout Creator source of each layout. The installer is built on Windows.
- **Linux layouts**: `keyboards/linux/hl_<script>`, XKB symbols files.
- **Emacs input methods**: `keyboards/emacs/heroiclands-<script>.el`, a Quail
  input method per script. Put the directory on `load-path`, evaluate
  `(require 'heroiclands-semaron)`, then `M-x set-input-method RET heroiclands-semaron`.
  Emacs has no Option key, so Option+x is typed `\` and then the key x types.
- **Zethu** has an Emacs input method only, `heroiclands-zethu`, typed by sign
  id (`08-001` inserts that sign), because its signs far outnumber a keyboard's
  keys. `keyboards/zethu.md` lists the ids.
- **Cheatsheets**: `keyboards/<script>.md` gives each key, its Emacs sequence,
  its code point, its glyph and its kind.

A passage typed natively needs `.nativefont`, an explicit `lang=` and a
configured or explicit face. Its configured or explicit map still applies,
leaving code points without matching rows unchanged. Typing roman and letting
the map convert it keeps the source readable and diffable, so it is the usual
choice for a language with a dictionary.

**Seeing the characters.** A script's code points draw only in a face that draws
them: the separate faces of `@heroiclands/fonts` (Semaron Kuriale, the Pirzath
faces, Thuravark Carved, Qalezu Hand, Khelathi Zethu Glyphs). In an editor or a
viewer that does not use one of them the characters show as boxes. A combined
editor font that carries every script and the roman text is not available; set
the editor to the face of the script being typed. A mapping note's rows carry a
trailing comment with each row's code points (`# U+F0230`) so the note reads in
any editor.

**Never hand-assemble code points.** A passage is either roman under `map=`, or
typed through a layout or an input method. An agent that writes raw code points
from memory produces characters that no face draws or that mean another sound.

## 15. The workflow for writing a passage

The steps are the same for an agent and a human. The passage here is verse in
Vylari; a prose passage skips the fence.

1. **Read the language note.** Its frontmatter holds the lexicon (`data.words`),
   the grammar (`data.grammar`), the affixes, the sounds and the stress rule
   (`data.sounds`), and the names register (`data.register`). Its prose states
   the palette. `Lore/Pronouncing_Thalorna.md` gives which roman letters stand
   for which sounds.
2. **Write the passage in roman, from the lexicon.** Use lexicon words and their
   regular forms. Write the question, the command and the quotation in words,
   as the language does.
3. **Coin and register first.** A word that is not in the lexicon is a coinage:
   propose it, wait for the owner's approval, and add it to `data.words` before
   the passage uses it ([Coining a word](#5-coining-a-word)). A name goes into
   `data.register`, and a foreign name also needs its row in its own language's
   register ([Registering a name](#7-registering-a-name)).
4. **Mark the passage once.** For verse, open the fence as
   `verse {.nativefont lang=vyl font=semaron-kuriale map=semaron}`. For prose,
   use a `:::` block or a span with the same keys. The source stays roman, readable
   and diffable, and is never rewritten into code points.
5. **The build converts and checks it,** deterministically: dictionary, rows,
   lexicon check and face coverage.
6. **Proof it with the two commands.**
   - `package-build transliterate semaron --lang vyl --hex "Voza olmathen thilandon, ul voza lorezathen."`
     prints the code points the build writes, exactly as it writes them.
   - `package-build lexicon vyl --map semaron` lists every word of the language
     with its native form, class and gloss, and whether it is an exception;
     `--derived` adds the regular forms.
7. **Run the guards** in [The guards an author runs](#16-the-guards-an-author-runs).

For Zethu, translate into roman Khelathi from the lexicon, check each word's
writing with `package-build lexicon khel --map zethu`, and report any word with
no stored writing or any ambiguous word rather than inventing a writing.

**An agent stops and asks when:**

- a word the passage needs is not in the lexicon;
- a name the passage needs is in no register;
- a question turns on intent that the language note does not state;
- the passage would need a mark, a letter or a key the tongue does not have.

The language system does not grow to fit a passage. Before adding a rule, a key
or a check about an invented language, ask whether a player would notice; if
not, do not add it.

`transliterate` prints:

```console
$ package-build transliterate semaron --lang vyl --hex "Voza olmathen thilandon, ul voza lorezathen."
U+F0213 U+F023D U+F0246 U+F0230 U+0020 U+F023D U+F023A U+F023B U+F0230 U+F0250 U+F0233 U+F023C U+0020 U+F0250 U+F0237 U+F023A U+F0230 U+F023C U+F0232 U+F023D U+F023C U+F0268 U+0020 U+F0242 U+F023A U+0020 U+F0243 U+F023D U+F0246 U+F0230 U+0020 U+F023A U+F023D U+F023F U+F0233 U+F0246 U+F0230 U+F0250 U+F0233 U+F023C U+F0268
```

`Voza` begins with the capital _V_ of the rows (U+F0213), the comma and full
stop are the script's one point (U+F0268), and `voza` is spelled by the rows
because no Vylari word states a native form. The _th_ of `olmathen` is the one
letter U+F0250.

## 16. The guards an author runs

Scope the run to what the change can break. The full `npm run lint` runs in
continuous integration; it reads every note and takes minutes.

| Command                                                       | What it checks                                                                                                                                                   | A finding means                                                                                                                                                                       |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint:addresses` (`package-build lint`)               | Addresses and frontmatter of every note: language keys, registers, mappings, native forms, every marked run (keys, lexicon, names, face coverage), verse columns | The finding names the fault and its fix; see [every finding](#102-every-finding-with-its-fix)                                                                                         |
| `npm run lint:markdown`                                       | Markdown style of every markdown file                                                                                                                            | A style rule broken at the line                                                                                                                                                       |
| `npm run lint:format` and `npm run format`                    | Prettier formatting; `format` writes. Format only the files changed: `npm run format -- <paths>`                                                                 | A file would be rewritten                                                                                                                                                             |
| `npm run lint:content-links`                                  | Every link in the content tree lands somewhere                                                                                                                   | A broken link or wikilink                                                                                                                                                             |
| `npm run lint:earth-words`                                    | Every `data.words` form against the word lists of its model language (`SOURCES`)                                                                                 | `"<form>" is a word of the <model> list`: a whole-word Earth collision. Replace the word, with the owner's approval                                                                   |
| `npm run lint:earth-names`                                    | No Earth proper name in a note: a language, country, city, people, religion, person or work. The reader's language names are also refused as whole words         | Recast the name as a gloss or a rendering                                                                                                                                             |
| `npm run lint:observer`                                       | The banned sentence shape: a fact followed by a hypothetical person who notices, judges or corrects it                                                           | End the sentence at the fact, or make the consequence the subject                                                                                                                     |
| `npm run lint:verse`                                          | No `poetry` fence                                                                                                                                                | Write the fence as `verse`                                                                                                                                                            |
| `npm run lint:affix-replaces`                                 | An affix whose `attaches` prose says it replaces a closing sound but states no `replaces`                                                                        | Add `replaces: vowel` or the letters it takes the place of                                                                                                                            |
| `npm run lint:retired`                                        | Retired names do not survive in prose                                                                                                                            | A retired name stands where its replacement belongs                                                                                                                                   |
| `npm run lint:outline`, `lint:coverage`                       | Heading outlines of the notes, and each land's coverage against its definition of done                                                                           | A warning is advice and marks a finding in a note in no land; any other finding is an error, and `outline.see-also-not-last` and `outline.scenario-backlink` are errors in every note |
| `npm run lint:chronology`, `lint:reference-people`            | Dates and people in notes                                                                                                                                        | A date out of order, a person unresolved                                                                                                                                              |
| `npm run lint:lang`                                           | The localization files in `lang/` (not the tongues)                                                                                                              | A localization file fault                                                                                                                                                             |
| `npx package-build transliterate <map> --lang <lang> --hex …` | The conversion of a passage, as the build makes it                                                                                                               | A fault names the unknown map, language or face                                                                                                                                       |
| `npx package-build lexicon <lang> --map <map> [--derived]`    | A language's words with their native forms                                                                                                                       | A fault names the unknown language, map or face                                                                                                                                       |
| `npx package-build core [--language <name>]`                  | The concepts a language has no word for                                                                                                                          | Nothing: a missing concept is the work list, and the exit status is 0                                                                                                                 |

Notes on the table:

- **Filter `package-build lint` to your own file.** The full run prints every
  finding of the tree, thousands of them. Read only the file being written:
  `npx package-build lint 2>&1 | grep '^assets/content/path/to/Note.md:'`. The
  exit status is 1 only when an error is reported, so a warning leaves it 0.
  Two warnings are expected noise: `first-use/repeated-name` (a name linked or
  marked more than once) and `the piece … matches no word, affix or element`
  (a built piece that prints with no gloss). Neither fails the build, and
  neither is a reason to change a passage.

- **An `exceptions` entry waives a `lint:coverage` finding.** The entry, in
  the `exceptions` section of `package-build.config.yaml`, gives the finding's
  `rule`, the `address` of the note it sits on and a `reason`. A land's
  archetype finding sits on the place note of the first region the land's
  `lands` entry in `utils/outline-registry.yaml` names: `coverage.archetype-mage`
  at `place-jenchairgn` waives the missing mage of the land `jenchai`. An entry
  that waives no finding, or whose address matches no note, fails
  `lint:coverage`, so when a new being covers an archetype that an entry waives,
  delete the entry.

- **Veldikko reads a freshly generated metadata index.** After changing Senali,
  Áelendi or their encoding documents, run:

  ```sh
  npm run build:deps
  npm run build:content-index
  npm run lint:veldikko -- --index build/content-index/thalorna-metadata.jsonl
  ```

  Senali's scalars are also compared with the independent local reference
  converter, using glyph code points from the installed fonts package. An absent,
  malformed or incompatible index is an error; the guard never rebuilds it. The guard
  loads the index once for both languages and reads a language note only to
  locate a finding. The two encoding documents also receive their generated-program
  checks. CI runs Veldikko after fresh publication even if a later build
  phase fails.

- **`lint:earth-words` reads word lists the running machine keeps.** The
  repository holds no list and no word of any real language. The lists are the
  `<language>.txt` and `<language>.tsv` files of the directories named by
  `--wordlists <dir>`, else the `KHAZRYN_WORDLISTS` environment variable, else
  `lists/` and `base/` of an `earth-wordlists` clone beside the checkout. With
  none, the check says so once and exits 0, so a pass on a machine without the
  lists proves nothing. Short Tantsou and Jurthati words collide constantly, so
  there a collision needs a shared meaning as well as a shared form. A word's
  `variants` are compared as well as its `form`; a form in `RULED_KEPT` is not
  reported in its own note.
  Khazari is checked against the Khuzdul list in `earth-wordlists/base/khuzdul.txt`;
  a matching whole form counts regardless of meaning.
- **`lint:addresses` needs the dependency index.** Run `npm run build:deps`
  (`package-build deps fetch`) once; without it the lint stops with
  `sohl is a declared dependency but its content index has not been fetched`.
- **Run `npm ci` first in a fresh checkout or worktree.** A build reads the
  installed `@heroiclands/package-build`, and a checkout without its own
  `node_modules` resolves a parent's.
- **Markdown in `docs/` and in notes** is linted by `lint:markdown`; the build
  of the site and the book reads only `assets/`.

## 17. Common mistakes

Each is a real finding or a real trap.

1. **Using a word the lexicon does not hold.**
   `` `kelvothar` is not a word of the `vyl` lexicon … coin it in the lexicon (or register the name) first ``.
   The word needs the owner's approval and an entry in `data.words` before the
   passage.
2. **Assuming a name is a word.** A foreign name, such as a place of another
   people, is an unknown word in the run until it is registered as
   `other:<tongue>`, and the same row must exist in that tongue's register.
3. **Typing roman under `font=` with no `map=`.** Every roman letter is "not drawn
   by the font". Add `map=`.
4. **Typing a question mark the language does not permit.** Source character
   validation checks the language inventory before mapping, and the language asks in words.
5. **Putting stars in a Vylari run.** Vylari marks emphasis with a word.
6. **Naming a face the mapping does not list.** One mismatch reports once for the
   face and again for every character that face cannot draw.
7. **Misspelling `font=` or `map=`.** The message suggests the nearest name.
8. **Writing `lang=vly`.** A valid tag for another language, so it warns rather
   than fails, and the passage is unchecked.
9. **Opening a poem with `poetry`.** `package-build lint` reports nothing, the
   page shows a code listing, and only `npm run lint:verse` catches it.
10. **Omitting a column prefix or roman repeat.** With `cols` above one,
    each reading needs its column number. A repeat must be written explicitly;
    omitted cells stay empty.
11. **Stating a `native` form the rows already give.** A native form is an
    exception; delete the redundant entry.
12. **Changing an established word to fit an affix.** Words win: correct the
    affix.
13. **Stating an affix's replacement only in `attaches`.** The check reads only
    `replaces`; `lint:affix-replaces` finds the omission.
14. **Adding a gender, a plural or a verb pattern "for completeness".** None is
    required, none is checked, and none is added.
15. **Adding a mark, a letter pair or a key because a passage seems to want one.**
    The language system does not grow. A mark that changes nothing is left out.
16. **Passing `lint:earth-words` on a machine with no word lists.** The check
    exits 0 with a note on stderr.
17. **Appending an invented observer.** A fact followed by a hypothetical person
    who notices, judges or corrects it fails `lint:observer`. Stop at the fact, or
    make the consequence the subject.
18. **Guessing a Zethu writing, or choosing one of two ambiguous entries.** Look
    the sense up in `package-build lexicon khel --map zethu`, and write those
    signs directly.
19. **Writing a `scroll` fence in a script that states no direction.** The fence
    is an error there; a script written in columns states
    `direction: vertical-rl`.
20. **Storing Unicode's Egyptian controls (U+13430 to U+1343D) in a Zethu note.**
    Store the font's twins, U+1EC60 to U+1EC6D.
21. **Reading the Pirzath marks into every tongue.** Pirzath has quotation marks
    and the tongues written in it use them; no other tongue's script does.
22. **Writing code points from memory.** Type through a layout, or write roman
    under `map=`.

## Sound encoding round trips

Run `npm run check:sound-roundtrip` to check language-owned spellings against each sound-script encoding and font. The check reads indexed language, script, encoding and pronunciation-guide frontmatter, including inherited words and their derived forms, plus each language's own names, elements and affixes. It compares the direct decoded text with the source after Unicode NFC normalization. The standalone guard reads an encoding's script from `data.script`, the script note's shortcode. Without that key, the encoding belongs to the only script whose `data.script.fonts` lists its font, so an encoding on a font another script owns needs the key to be attributed. The installed note format does not yet accept `data.script` on an encoding note, so notes cannot carry it, and the guard reads it only from encodings supplied to it directly. A `data.script` that names no classified script note is a finding. Literal and logographic encodings are listed separately. Missing associations, incomplete sound inventories, conversion errors and ambiguous or changed readings produce a nonzero exit. The manually dispatched `Sound round trips` workflow retains `findings.jsonl`, the console diagnostic and fixture output, source revision, and dependency versions in the `sound-roundtrip-report` artifact for 30 days. The JSON Lines file contains every finding even when console output is limited. Font-lexicon utilities select encodings through `utils/encoding-reference.mjs`, using the same published context that supplies each language's `data.sounds.letters` and inherited vocabulary. A missing or invalid exact inventory remains a compiler finding; the helper does not substitute a compatibility encoding. Languages with several font varieties require an explicit font selection.
