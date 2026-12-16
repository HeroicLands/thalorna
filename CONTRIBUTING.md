# Contributing to the Thalorna setting package

Thank you for your interest in contributing to _Thalorna_, the original setting
package for [Song of Heroic Lands](https://github.com/HeroicLands/Song-of-Heroic-Lands-FoundryVTT).

## Filing an issue

**This repository tracks its own work.** File Thalorna issues here, not in the
system repository — [§9 of the issue-reporting standard](.github/ISSUE_REPORTING.md#9-which-repository-does-an-issue-belong-in)
says which repository a given piece of work belongs in.

Every issue is classified on four axes — **type**, **priority**, **labels**, and
**milestone**. The standard defines each one, and the issue forms pre-fill the
body shape for the type you pick:

- [Issue Reporting standard](.github/ISSUE_REPORTING.md)
- [Open an issue](https://github.com/HeroicLands/thalorna/issues/new/choose)

Exploitable weaknesses go to a **private advisory**, never a public issue — see
[SECURITY.md](SECURITY.md).

## Making a change

`main` is protected: it takes no direct pushes. Every change lands through a pull
request.

1. **Find or file the tracking issue.** Pure repo housekeeping (`chore/*`) may skip
   this; anything else gets an issue first, so you have its number for the branch.
2. **Branch off current `main`**, named `<type>/<issue_#>_<short-kebab-summary>` —
   e.g. `feat/12_hegovyn-bestiary`, `bug/19_dead-region-wikilink`. Issue-free
   housekeeping is `chore/<slug>`.

   **Set up local hooks with `npm ci`.** The repository's `prepare` step sets
   `core.hooksPath` to the committed `.githooks` directory. For a checkout or
   worktree without Node dependencies, run `git config core.hooksPath .githooks`
   directly. The hooks use Git and POSIX shell utilities, with no Node dependency.
   CI checks their bytes against the canonical set in `HeroicLands/.github`.

   **Git refuses a commit on `main` or `master`.** The committed `pre-commit`
   hook declines it before the commit exists. To commit anyway, use
   `git commit --no-verify`; to opt this checkout out, run
   `git config hooks.allowCommitOnMain true`.

3. **Make the change**, keeping it small and focused — one feature, one fix, or one
   documentation improvement per pull request.
4. **Verify it.** At minimum `npm run build` must succeed, which compiles every note
   into its pack and validates the link manifest. Site changes should additionally
   build: `npm run build:site`. For publishing helper or workflow changes, run
   the bounded fixtures with `node --test utils/site-publication.test.mjs` and
   `node --test utils/pr-preview.test.mjs`, and format/lint only the changed
   files. The preview fixture requires a pinned helper checkout; see
   [publishing](docs/publishing.md) for the checkout commands and deployment
   contract. The normal CI gate supplies the full site build.
5. **Format**: `npm run format:check` must be clean for the files you touched.
6. **Commit** in Conventional-Commits style, and **open a pull request** with
   `Closes #<n>` and a what/why description.

**No AI/assistant attribution** in commit messages, pull-request titles or bodies,
or issues — no `Co-Authored-By:` trailer naming an assistant, and no "Generated
with Claude Code"-style signature. The committed `commit-msg` hook (activated by
`npm ci` or the Git setup command above) rejects such commits locally, and the
**No Attribution** check fails any pull request carrying it.

## What belongs here

Thalorna is **original content**, licensed CC-BY-SA-4.0. Material derived from
Kelestia Productions' Hârn properties never enters this repository — it lives in
[`sohl-kethira-basic`](https://github.com/HeroicLands/sohl-kethira-basic) under a
separate licence. Under no circumstances commit copyrighted text, art, maps, or
trade dress belonging to a third party.

## Writing in the tongues

Words, names, passages and verse in the invented languages, and their drawing in
the setting's scripts, follow [Writing in the tongues of Thalorna](docs/writing-in-the-tongues.md).
It covers the spelling guide, a language note's frontmatter, coining a word,
registering a name, marking a passage with `lang=`, `font=` and `map=`, and the
guards to run.

## Names in prose

Follow [Mark every name](assets/content/README-gazeteer.md#mark-every-name):
introduce a proper name in full with a wikilink to its surviving indexed note,
or `[Full Name]{.name data-type="type/subType"}` where no note exists. Use a
typed name instead of creating an empty placeholder note. Mark the note's own
proper name with a `.name` span instead of a self-link, and use `ref=` to tie
the span to its note; later mentions may use plain natural short forms. Give a
name or word in a setting language its language code, for example
`[word]{lang="khel"}` or `[Azlet'Kutu]{.name ref=affiliation-azletkutu lang="khel"}`.
Bold is emphasis and never identifies a name for tooling.

A named person defaults to `being/npc` unless the owner explicitly designates
them as playable; `being/character` requires that designation. Prominence,
protagonist status, a possible player takeover or a part in a play does not
establish it. Creatures use `being/creature`.

Resolve institutions separately from the figures or states associated with
them. A governing council and its polity have distinct identities. Mortal
religious teachings, observances, temples, hierarchy and political power refer
to the faith or tradition. A deity's name usually stands for the religion: use
the faith as the usual target, and a deity link only when the context clearly
concerns the divine figure, its myths or cosmological roles. Context establishes which is meant: a god's name or a mention
of priests alone does not decide the target. All deities may or may not exist;
none interacts directly in the World of Thalorna. Their worldly actions take
place through mortal agents. An event can be established while its divine
cause remains uncertain. Attribute that belief without confirming a miracle or
dismissing it as necessarily coincidence or fraud.

## Affiliation geography

An affiliation names its headquarters in `data.seat`. A body with no seat
keeps it empty and gives its public places of activity in `data.range`, a list
of place shortcodes or typed addresses. A seated body carries no `range` key.
Use only places supported by the public account; concealed camps, landing
coves and private dealings stay out of this metadata. For a historical body,
the range describes its attested historical activity, within the note's stated
period.

Coverage follows the seat first, or the range when the seat is empty, as well
as the existing parent branches. Political `data.parents` retain their meaning.
Missing locations and places outside the land registry are reported; a finding
in a land is an error, and a finding in no land is a warning.

## Rank levels

An affiliation's `data.governance.ranks` levels are ordinal within that
affiliation. Two levels mean the same thing everywhere:

- **0** is cast out and refused readmittance: a person the affiliation has
  expelled and will not take back, and nothing else. A state that is not an
  expulsion, such as a dismissal from an office, an applicant turned away, a
  member who has left or an unsettled feud, does not take level 0. It belongs in
  the affiliation's `offices`, its `governance.summary` or the note's prose.
- **1** is the lowest member. A ladder that has members starts them at 1, and a
  ladder with no one cast out simply has no level 0.

Every level above 1 orders that affiliation's own ranks from lower to higher.
A rung at level 3 in one affiliation is not the equal of a rung at level 3 in
another, and no ladder is padded to reach a number. A rung's title and
description say what the standing is; a rung where a person at that level is
not considered higher than the one below is an office, and belongs under
`offices`.

A rank note describes the standing and carries no level. The level lives in the
`ranks:` data of each affiliation that confers the standing, so one note can
serve ladders that place it at different levels.

A rank title in the reader's language stays when it names the standing the culture actually
confers, since ranks read in the reader's tongue as bynames do. A title changes
where it names the wrong kind of standing, where it is out of its period, or
where the culture's own notes already name the standing natively.

A rank note's full name is never a bare common word in the reader's language such as _King_ or
_Thrall_: the full name must identify the culture's particular standing. The
note takes the culture's own word, entered in that language's dictionary, and
the translated word stays in its description.

## Names

A note's `name.full` is the title English text uses: the title of its page, its
compendium entry and its index line. For an in-world subject it is the
subject's Rómandon name, spelled by
[Pronouncing Thalorna](assets/content/Lore/Pronouncing_Thalorna.md) with its
marks. For an English-named subject, such as a creature known as _Giant Badger_
or a spell, it is the English name. A note may leave `name.full` out, and its
title is then its single language form, or failing that the form in the note's
own language (`data.lang`); a note with neither is an error. A `name.full` that
only repeats that form draws a warning; leave it out.

Every other name the subject goes by is listed under the code of the language
it is in, a code `package-build.config.yaml` `languages:` declares, or `en` for
an English alternate:

```yaml
name:
  full: Stóraldstjori
  en: [Saga-Master]
  nord: { full: sogmadur }
```

- A setting language takes a map: `full`, the name as that language writes
  it; `demonym`, that language's word for one of the people, on a note that
  states a demonym at all; and `aliases`, its further forms. Write the map for
  every language but English. The list form there
  (`vedy: [bharava-devabhona, devabhona]`, whose first item is the standard
  form and the rest aliases) is deprecated and converts to the map
  `vedy: { full: bharava-devabhona, aliases: [devabhona] }`.
- `name.en` is a list of English alternates, never the title, since the English
  title is `name.full`. `en: { aliases: [Saga-Master] }` says the same. `full`
  never repeats under `en`, and `en` takes no `full` or `demonym`.
- Every form under a setting language, and every demonym, is Rómandon and
  follows Pronouncing Thalorna. There is no English respelling of a name: an
  in-world name keeps its spelling and its marks wherever English text uses it.
- A form under a caseless language is written lowercase, as its roman is.
- A people gives its own name under its own language, and another people's name
  for it under that people's language.
- A name is a genuine other name: an exonym, a folk name or an endonym that
  someone in the setting uses, or an explanatory phrase. It is never a respelling
  of the full name or a fragment of it.
- A respelling is never a form. Matching ignores case, a leading article, and
  the regular possessive and plural, so `Sons of Eldheim` matches
  `The Sons of Eldheim`. It never ignores a mark: `Kardeth` written for
  `Kárdeth` is a misspelling, not a second form.
- A word of the full name is found by the editor's completion and the content
  index, which match any part of a name, so it is not listed as a form.
  A note whose full name opens with a descriptor, such as `Kingdom of`, `Faith
of` or `Ritual:`, keeps the bare name under `en` because the printed index
  files a note only under the first word of its full name.
- A former name is not a form. A note answers to its current name; renames
  are recorded in git, and links resolve by address.

A name anywhere in the corpus, in body text, a `.name` span, a link label or a
table, secret blocks included, is one of its note's declared forms: `name.full`,
a language's `full` or `aliases`, an English alternate, or, where the text uses
a demonym, a declared demonym. A spelling that is not a declared form is an
error, and a difference in a mark is always one. A short form needs no
declaration when it is the full name without its leading article, a being's
first or last word, or a place or polity without a trailing generic word such
as _Region_, _City_, _Language_ or _Tribe_. No guard checks this rule;
reviewers do.

A `.name` span that names a subject with no note carries both `data-type` and
`lang`. A span that leaves `lang` out is in the note's own language, and the
name is checked against that language.

## A note's language

Every note is in one language. A note may state it as `data.lang`, a code
`languages:` declares or `en`; a culture note always states it, because that is
how the notes of its people find their tongue. A note that states none takes
its culture's language, then its parents', nearest first, then `en`. State
`data.lang` on a note where that derivation is wrong, such as a frontier town
whose region speaks another tongue.

## Demonyms

`name.demonym` is the word for one of the people a note stands for, such as
_Vilérian_ beside _Viléria_, or _Khelathi_. It is a Rómandon word, spelled by
Pronouncing Thalorna with its marks, and never an English respelling. A
demonym follows its language's own pattern: where the language's note states
the pattern, follow it. A place that has no demonym form in its own language
keeps its declared English word as the demonym, as Hellád Region keeps
Helladian.

```yaml
name: { full: Vilérian, demonym: Vilérian }
```

- A note that stands for a people, a `lore` note of subType `culture` or `folk`
  or an `affiliation` of subType `polity`, always states `name.demonym`, also
  where it equals `name.full`. Nothing derives it.
- A `place` of subType `region` or `settlement` states the demonym its people
  use. No other note states one.
- A language's map may state that language's own word for the people as its
  `demonym`.
- There is no adjective or plural key. The plural is the demonym plus _s_, and a
  note whose demonym keeps one form in the plural says so in its body, at the
  demonym's first use.

A demonym is an ordinary word, not a name. It is never marked as a name, it
resolves no link label or name span, and nothing requires it to be linked; link
it to its culture note only where that helps a reader.

## Rank-note scope

An affiliation's `data.governance.ranks` ladder is authoritative for the standing
it confers. A rung may stand on its title, level and description without a `lore`
link. Keep a rank note where it explains substantial obligations or standing
shared on the same terms; do not recreate composite notes merely to link a rung.

Write `Where This Standing Is Held` as legal scope: the body that confers it,
the family of bodies governed by that law, or the observance that admits it.
Avoid handwritten counts and exhaustive lists of current users. A number belongs
where it states a rule, such as seats in a council or trials for admission,
rather than how many bodies or rungs currently cite a note. Named jurisdictions
may define a law's boundary; make clear that they identify jurisdictions, not
a tally of citing rungs.

When editing a shared note, read every rung that cites its `shortcode`, including
affiliations filed under `Regions`, and compare their descriptions with the
note's obligations and scope. Also check any named legal boundary against its
bodies' ladders, even when a body does not link the note. A rename must not
require revising an unrelated usage inventory. Build the site with
`npm run build:site` and inspect the emitted rank pages as well as the source.

## Selecting other notes

A note refers to other notes by address, shortcode, frontmatter property or tag,
never by file name or folder. Where a file sits under `assets/content/` and what
it is called carry no meaning: any file or directory can be renamed or moved, and
the build output and every cross-reference stay the same.

So an `sql` fence never reads `file.folder`, `file.path` or `file.name`, and a
language's `data.scope` never states `paths`. A table of one region's settlements
selects on what the notes say about themselves, such as the region they sit in:

```sql
SELECT address.slug AS _ref,
       name.full AS "Settlement",
       data.population.apparent AS "People"
FROM notes
WHERE type = 'place'
  AND subType = 'settlement'
  AND list_contains(data.parents, 'thalorna-note-place-byzariargn')
  AND NOT list_contains(coalesce(tags, []), 'gm')
ORDER BY data.population.apparent DESC, name.full COLLATE NOCASE
```

**A table on a page not tagged `gm` leaves out the `gm` notes itself.** The
website runs every page's `sql` fences for the whole audience, GM material
included, so a table without the filter lists `gm` notes on a player page. Every
`notes` or `entries` reference in such a fence carries
`NOT list_contains(coalesce(<alias>.tags, []), 'gm')`: in the `WHERE` of its
`FROM`, and in the `ON` of its `JOIN`, so a `LEFT JOIN` keeps its row and drops
only the `gm` match. `coalesce` keeps a note with no `tags`, which a bare
`list_contains` on a missing list would drop. A relation keyed by note rather
than a note itself, such as `events`, filters on its note:

```sql
AND NOT EXISTS (SELECT 1 FROM entries g
                WHERE g.address.canonical = e.note
                  AND list_contains(coalesce(g.tags, []), 'gm'))
```

A page tagged `gm` leaves the filter out, so its tables list the `gm` notes
alongside the rest.

The same table filtered on `file.folder = 'Regions/Ankaris/Hellad/Bizaria'`
would empty the moment the directory moved. Where a set reaches through several
levels of `data.parents`, a `WITH RECURSIVE` query walks them; where no property
states the membership, the property is added to the notes, because a folder is
never a fact. A language scope uses `folders` (the notes' `data.packFolder`),
`cultures`, `lore`, `parents`, `addresses`, `types` and `skip`.
`utils/address-only-queries.test.mjs` fails on any note that selects by file or
folder.

The notes table also holds one bare documentation-journal row for each item
note: its `type`, slug, tags and `name`, with `documents` set and no `subType`,
`description` or `data`. A listing fence over items, beings, affiliations,
skills, trauma and the like therefore filters `documents IS NULL`. Without the
filter the published page lists each item twice, once as the item and once as
its journal row, and the journal row's cells are blank.

```sql
SELECT address.slug AS _ref,
       name.full AS "Item",
       data.value AS "Value"
FROM notes
WHERE type = 'miscgear'
  AND documents IS NULL
ORDER BY name.full COLLATE NOCASE
```

## Scripts

Every `npm run` script a person runs is listed here. Run `npm ci` once first.
Most scripts wrap a single `package-build` command; the table names the command,
and the
[package-build command reference](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md)
documents its options, inputs and output. Anything under `contrib/` is
finished one-off work and is not part of this surface.

### Lint and format

Each of these reads the tree and reports `file:line:column: severity: message`;
only `format` and `lint:markdown:fix` write.

| Script                                                                              | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | When to run it                                                                                 |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `npm run lint`                                                                      | Runs `lint:format`, `lint:markdown`, `lint:lang`, `lint:content`, `lint:reference-people`, `lint:chronology`, `lint:earth-names`, `lint:earth-words`, `lint:observer`, `lint:verse`, `lint:roman`, `lint:vowel-pairs`, `lint:outline` and `lint:kalihara` in parallel. It does not run `lint:addresses`, `lint:content-links`, `lint:coverage`, `lint:spelling`, `lint:veldikko`, `lint:glossary-roman`, `lint:glossary-explained`, `lint:affix-replaces`, `lint:retired`, `lint:prose` or `check:sound-roundtrip`; run those by name.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Before opening a pull request.                                                                 |
| `npm run lint:format`                                                               | [`package-build format`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-format-paths): checks formatting. `npm run format:check` is the same command.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | After editing any file; CI runs it on the changed files.                                       |
| `npm run format`                                                                    | [`package-build format --write`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-format-paths): rewrites the files it checks into the house format.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | To fix what `lint:format` reports.                                                             |
| `npm run lint:markdown`                                                             | [`package-build markdown`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-markdown-paths): structural markdown rules Prettier cannot check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | After editing markdown.                                                                        |
| `npm run lint:markdown:fix`                                                         | [`package-build markdown --fix`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-markdown-paths): applies the fixes markdownlint can make, in place.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | When `lint:markdown` reports a fixable rule.                                                   |
| `npm run lint:lang`                                                                 | [`package-build lang check`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-lang-check): checks that each localization file under `lang/` survives `foundry.utils.expandObject`, which a dotted-prefix collision breaks.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | After touching `lang/`.                                                                        |
| `npm run lint:content`                                                              | [`package-build content run lint links`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-content-run-targets): the address and frontmatter linter and the link check in one shared pass.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | After editing notes.                                                                           |
| `npm run lint:addresses`                                                            | [`package-build lint`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-lint-root): checks addresses, frontmatter against the declared vocabulary, and tagged language text against each language's character inventory, without compiling.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | After tagging text in a tongue.                                                                |
| `npm run lint:content-links`                                                        | [`package-build links`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-links-root): checks that every link in the content tree lands.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | After adding or renaming notes and links.                                                      |
| `npm run lint:reference-people`, `lint:chronology`, `lint:outline`, `lint:coverage` | Guards over the setting's reference people, every dated event, every note's section anchors, and each land's definition of done.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | After editing the notes they cover; CI runs the reference-people, outline and coverage guards. |
| `npm run lint:earth-names`, `lint:earth-words`                                      | Guards against Earth proper names in the corpus, and against native forms that match the word lists kept locally by the person running the check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | After coining or editing names and words.                                                      |
| `npm run lint:kalihara`, `lint:kalihara-names`, `lint:kalihara-mechanism`           | Guards over the Kalihara notes: each Kalihari name resolves to the Kalihari language note, and its inherited works are described by what is observed, never by mechanism vocabulary. `lint:kalihara` runs both.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | After editing a Kalihara note; CI runs them.                                                   |
| `npm run lint:observer`                                                             | Rejects the invented-observer sentence shape in prose, and warns without failing on the same shape after _the_, _every_, _any_ or _each_.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | After writing prose.                                                                           |
| `npm run lint:prose`                                                                | Reads the prose of every note with a line below its frontmatter changed against `gitea/main` (else `origin/main`) and reports the writing rules of the guide's prose gate: em dashes off an attribution line, banned phrases, archaic words in narration, the contrast frame and inverted openings fail; sentence length, reading grade, openers, new names, `of` chains and clause-opening _yet_ warn. `--files` reads named notes, `--baseline` counts the whole corpus, and `--help` lists every option. CI runs it on every ready pull request as a warning: the `Lint` workflow's `Prose gate (warning only)` job prints the findings to the job log and never fails.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Before opening a pull request that changes a note's body.                                      |
| `npm run lint:verse`                                                                | Checks that every poem is a well-formed `.verse` block.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | After writing or editing verse.                                                                |
| `npm run lint:veldikko`                                                             | Checks that Veldikko lexicon forms, derived forms and names encode into the Veldikko block.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | After editing the Senali or Áelendi language notes.                                            |
| `npm run lint:glossary-roman`                                                       | Reads the content index and reports each italic use of a culture's common glossary word (an entry marked `common: true`, its English plural or possessive, or the plural its dictionary word or its language's plural rule declares) in prose: an italic span that shows exactly one such word, with a link or `[…]{…}` span read as its label. A span with other words (a phrase, a title, a foreign-language quotation) and a word cited as a word (a morpheme with a hyphen at its edge, or a span after `the word(s)`, `the term(s)`, `the name(s)`, `the ending(s)`, `the suffix`, `the prefix`, `the stem`, `the root`, `the form(s)`, `the particle`, `the morpheme`, `as in`, `such as`, `for example` or `e.g.`, which also lets a plain use after such a phrase through) are not reported. Verse divs, inline `[…]{.verse}` quotations, titles of works (`data-type="lore/literature"`) and literature notes are not read. A finding is written as a warning and the command exits 0 unless `--strict` is given, which makes a finding exit 1. CI runs it with `--strict` on a push to `main`, in the nightly run and in a manual run, where a finding fails the run; a pull request skips the content compile and so skips this guard, so run it locally after editing prose or a glossary. Build the index first with `npm run build:deps && npm run build:content-index`; `--index <file>` names another. | After editing prose or a glossary; CI runs it after the content build.                         |
| `npm run lint:glossary-explained`                                                   | Reads the content index and reports each native word of a language that a note uses with no explaining entry in the glossary of a culture speaking it (a word that culture declares in its `data.english` block needs none), once on its first use, and each glossary entry that shows a reader nothing: no definition of its own and no sense of a dictionary word, rank or office it names. A finding is written as a warning and the command exits 0 unless `--strict` is given, which makes a finding exit 1. CI runs it with `--strict` on a push to `main`, in the nightly run and in a manual run, where a finding fails the run; a pull request skips the content compile and so skips this guard, so run it locally after editing prose or a glossary. It needs the content index, as `lint:glossary-roman` does.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | After using a native word or editing a glossary; CI runs it after the content build.           |
| `npm run lint:affix-replaces`                                                       | Checks that an affix's `attaches` prose and its `replaces` key agree.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | After editing an affix.                                                                        |
| `npm run lint:vowel-pairs`                                                          | Reads every coined form for two vowels side by side that lack a diaeresis.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | After coining words; CI runs it.                                                               |
| `npm run lint:spelling`                                                             | Checks the spelling of every coined form of a language note.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | After coining words.                                                                           |
| `npm run lint:retired`                                                              | `node --test utils/retired-names.test.mjs`: checks that retired names do not survive in prose.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | After renaming a person, place or deity.                                                       |
| `npm run lint:roman`                                                                | Checks that every configured language names a language note with an explicit roman inventory.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | After adding a language.                                                                       |
| `npm run check:sound-roundtrip`                                                     | Reports reversibility diagnostics for the sound scripts: each script's text must decode back to the form it encodes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | After editing a sound script or the words it encodes.                                          |

A `lint:coverage` finding is waived by an entry of the `exceptions` section of
`package-build.config.yaml`, which gives its `rule`, `address` and `reason`. A
land's archetype finding sits on the place note of the first region the land's
`lands` entry in `utils/outline-registry.yaml` names, so the entry waiving it is
addressed to that place note: `coverage.archetype-mage` at `place-jenchairgn`
waives the missing mage of the land `jenchai`. An entry that waives no finding,
or whose address matches no note, fails `lint:coverage`; when a new being covers
an archetype that an entry waives, delete the entry. A `lint:earth-names`
finding in a note and a finding of the governance guard over Hellád and
Zerathia are waived the same way; the `guards` section of the same file
declares the `earth-names.*`, `governance.*` and `culture-profile.*` rules
those entries name. An
`earth-names.*` entry that waives no finding, or whose address matches no note,
fails `lint:earth-names`. The governance guard has no command of its own: it
runs in `node --test utils/xerathia-governance.test.mjs`, which also audits
every `governance.*` entry, the Hellád ones included, and fails on an unused or
unmatched entry.
`node --test utils/culture-profiles.test.mjs` waives a
`culture-profile.missing` finding for a culture whose people have no human
body, and fails on an unused or unmatched entry.

`lint:earth-names` reads note content. A README beside the notes that does not
open on frontmatter is a guide, not a note, so no entry addresses it.

### Build

`build` is a composite. Its steps, in order, are:

1. `npm ci`.
2. `build:deps`: [`package-build deps fetch`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-deps-fetch).
3. `build:stage-reset`: [`package-build stage reset`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-stage-reset).
4. `build:package`, which runs `build:db` and `build:manifest` in parallel.
   `build:db` runs `build:browser`, then `build:deps` again, then
   [`package-build content build --calendaria-version 1.4.2`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-content-build).

`build:noci` is steps 2 to 4 without `npm ci`, and `build:local` is `npm i`
followed by `build:noci`. [`package-build content build`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-content-build) itself runs, in order,
the content index, the calendars, the asset staging, and the lint, link check
and pack compilation. Running `build:package` or `build:db` by itself skips the
stage reset, so stale files in `build/stage` survive; run `build:stage-reset`
first when that matters. The standalone scripts below run one phase of those
composites and are the way to repeat a failing phase alone.

| Script                        | What it does                                                                                                                                                                                                                                                                                                                      | When to run it                                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run build`               | The composite above, including `npm ci`.                                                                                                                                                                                                                                                                                          | To check that a change builds, as step 4 of "Making a change" asks.                  |
| `npm run build:local`         | `npm i`, then `build:noci`.                                                                                                                                                                                                                                                                                                       | After changing `package.json` dependencies.                                          |
| `npm run build:noci`          | `build:deps`, `build:stage-reset`, then `build:package`.                                                                                                                                                                                                                                                                          | To rebuild without reinstalling.                                                     |
| `npm run build:package`       | `build:db` and `build:manifest` in parallel.                                                                                                                                                                                                                                                                                      | To rebuild the packs and manifest into an existing stage.                            |
| `npm run build:db`            | `build:browser`, `build:deps`, then the complete [`package-build content build`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-content-build).                                                                                                                                            | To rebuild the packs, calendars and staged assets without resetting the stage.       |
| `npm run build:deps`          | [`package-build deps fetch`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-deps-fetch): fills `build/cache/` with the dependency content indexes, picture package indexes and site navigation. It is the only step that uses the network.                                                 | Before any standalone script below that reads a dependency, and before `build:site`. |
| `npm run build:stage-reset`   | [`package-build stage reset`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-stage-reset): removes the stage directory and nothing else.                                                                                                                                                   | Before a clean rebuild; `build:noci` runs it.                                        |
| `npm run build:manifest`      | [`package-build manifest`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-manifest): writes `module.json` into the stage.                                                                                                                                                                  | After a manifest or version change.                                                  |
| `npm run build:browser`       | Bundles `src/thalorna.mjs` into `build/browser/thalorna.mjs`.                                                                                                                                                                                                                                                                     | After editing `src/`.                                                                |
| `npm run build:module`        | `build:browser`, then `build:manifest`.                                                                                                                                                                                                                                                                                           | To refresh the module entry and manifest without recompiling packs.                  |
| `npm run build:content`       | [`package-build content run lint links compile`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-content-run-targets): lints, checks links and compiles the packs in one shared pass.                                                                                                       | To check and compile the content tree without the index, calendar and asset phases.  |
| `npm run build:content-index` | [`package-build content-index`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-content-index-root): writes the metadata, dictionary and terms JSON Lines files into `build/content-index`.                                                                                                 | After editing notes, before a guard that reads the index.                            |
| `npm run build:calendars`     | [`package-build calendars`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-calendars): writes `build/calendars` from the content index for Calendaria 1.4.2.                                                                                                                               | After `build:content-index` when a calendar note changes.                            |
| `npm run build:assets`        | `build:browser`, then [`package-build assets`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-assets): copies the configured assets and the provenance-cleared pictures into the stage.                                                                                                    | After changing asset files.                                                          |
| `npm run build:compiledb`     | [`package-build package compile`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-package-action-pack-entry): compiles the notes into `build/packs-json`, then into LevelDB packs in `build/stage/packs`.                                                                                   | To recompile packs alone.                                                            |
| `npm run build:unpackdb`      | [`package-build package unpack`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-package-action-pack-entry): reads the staged LevelDB packs in `build/stage/packs` and writes one JSON file per entry under `build/tmp/packs`. It changes neither the notes nor any installed Foundry pack. | To inspect what a built pack holds.                                                  |
| `npm run build:site`          | `build:deps`, then [`package-build site build`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-site-build): renders the site into `build/site`.                                                                                                                                            | After changing pages or publishing helpers; see [publishing](docs/publishing.md).    |
| `npm run serve:site`          | [`package-build site serve`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-site-serve): builds the site, serves it at `http://127.0.0.1:1313/thalorna/` and rebuilds as files change.                                                                                                     | To read the rendered pages in a browser.                                             |
| `npm run build:book`          | [`package-build pdf`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-pdf): builds the books the configuration declares; it needs Typst.                                                                                                                                                    | When the owner asks for a book.                                                      |

### SQL timing report

The `Content pack compile` job keeps the per-query SQL timing report as the run
artifact `sql-timings`, a single file, `build/sql-timings.txt`. The artifact is
kept even when the compile fails, so a slow or failing run can be read after the
fact. The report lists the slowest queries, the query texts and notes that cost
the most, the time spent by kind of query, loads against executions, and the
stub checks.

### End-to-end tests

These stand up a disposable Foundry world in a container against the stage named
by `packageBuild.e2e.stage` (`test` by default), so they need a container
runtime and `FOUNDRYVTT_TEST_DATA` set to a local directory; the package-build
reference lists the remaining `FOUNDRYVTT_TEST_*` variables.

| Script             | What it does                                                                                                                                                                                                   | When to run it                                 |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `npm run e2e:full` | [`package-build e2e run`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-e2e-action): deploys, reseeds the world, recreates the container, then runs `npx cypress run`. | Before a change to `src/` or the module entry. |
| `npm run e2e:fast` | [`package-build e2e fast`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-e2e-action): rebuilds and re-runs the suite without tearing the world down.                   | While iterating on such a change.              |
| `npm run e2e:open` | [`package-build e2e open`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-e2e-action): the same from-scratch path as `e2e:full`, then opens `npx cypress open`.         | To debug a failing test.                       |

### Deploy and push (owner-run)

[`package-build deploy <stage>`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-deploy-stage) copies the staged package into a Foundry data
directory. The destination is `FOUNDRYVTT_<STAGE>_DATA` (`FOUNDRYVTT_DEV_DATA`,
`FOUNDRYVTT_QA_DATA` or `FOUNDRYVTT_PROD_DATA`), read from the shell environment,
`.env.local` or `.env`; a local path is copied and `[user@]host:/path` is
uploaded over SFTP. With the variable unset the command exits 1 with `No
destination configured for stage '<stage>'`. The destinations are the owner's
Foundry installations, so the owner runs these scripts.

| Script                                           | What it does                                                                                                                                                                                                                                                                 |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run push:dev`, `push:qa`, `push:prod`       | [`package-build deploy <stage>`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-deploy-stage): deploys the stage as already built; it builds nothing.                                                                                 |
| `npm run deploy:dev`, `deploy:qa`, `deploy:prod` | `build`, then the matching `push:<stage>`.                                                                                                                                                                                                                                   |
| `npm run build:pack-release`                     | [`package-build release`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-release): zips the staged package and its release files into `build/dist`. The Version and Release workflow runs it; by hand it is owner-run, after `build`. |
| `npm run deploy:release`                         | `build`, then `build:pack-release`: a local rehearsal of the release archive; owner-run.                                                                                                                                                                                     |

### Clean

| Script              | What it does                                                                                                                                                                                                                    | When to run it                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `npm run clean`     | [`package-build clean`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-clean): removes this repository's build artifacts, the metadata cache and its dependency pin receipts among them. | When a build misbehaves and a fresh one is wanted.                        |
| `npm run distclean` | [`package-build clean --distclean`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-clean): also removes `node_modules`.                                                                  | To return the checkout to its just-cloned state; run `npm ci` afterwards. |

### Changesets

A change an installer will notice carries a changeset; a pure documentation or
tooling change does not.

| Script                      | What it does                                                                                                                                                                                                                                                                                                                                                                                              | When to run it                   |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `npm run changeset`         | Asks for the bump and the summary, then writes `.changeset/<name>.md`.                                                                                                                                                                                                                                                                                                                                    | With a change that needs one.    |
| `npm run changeset:check`   | `changeset status --since=origin/main`: lists the changesets the branch adds.                                                                                                                                                                                                                                                                                                                             | Before opening the pull request. |
| `npm run changeset:version` | `changeset version`, then [`package-build changelog group`](https://github.com/HeroicLands/package-build/blob/main/docs/commands.md#package-build-changelog-group), then `npm install --package-lock-only`: applies the pending changesets, groups the changelog and refreshes the lockfile. The Version and Release workflow runs it to open the Version Packages pull request; by hand it is owner-run. | Owner only.                      |

`npm ci` runs the `prepare` script, which sets `core.hooksPath` to `.githooks`.

## Pull request checks

A pull request whose title starts with `WIP:`, in any letter case, runs the
light checks: formatting, markdown, localization, changesets and attribution.
One readiness job reads the title and decides which long checks run. A pull
request runs the fast jobs: readiness, formatting, markdown and localization.
A ready pull request also runs a prose job that reports the prose gate's findings
as warnings in the job log and does not block the merge.
The long jobs are the reference-people, outline and coverage guards and the
utility tests (`guards`), the content pack compile (`build`), and the font
lexicon guards (`fonts`). A push to `main`, the nightly run and a manual run of
the Lint workflow run all three. A pull request runs `fonts` only when it
changes a font guard, an encoding or language note, the fonts package pin or
the language configuration, so content validation reaches a pull request's
notes after the merge. A pull request runs `guards` when it changes a file under
`utils/`, `utils/outline-registry.yaml`, `package-build.config.yaml`,
`package.json` or a file under `.gitea/workflows/`. The aggregate content, prose and registry check (`lint`)
treats a long job skipped because it was not required as passed, and on a push
to `main`, a nightly run or a manual run requires all three to succeed. On a `WIP:` pull request the long jobs are skipped and the
aggregate runs a short guard and fails, so the required check blocks the merge. Remove the prefix
with `earl pr ready`; it starts fresh required checks before scheduling a merge.
Changing the title by hand does not start those checks. Release tags run the site
publication workflow and no Lint jobs. The preview controller runs separately
for pull request lifecycle events; eligible labeled same-repository requests
run preview build and publication jobs, and closure runs cleanup. After a PR is
retargeted, automatic close cleanup requires the controller fix on its target
branch; otherwise dispatch `cleanup` from `main` with the closed PR number and
full head SHA. Fork previews are unsupported. The utility test job checks out the pinned shared preview
contracts before running the preview fixture.

Check the workflow gating locally with `node --test utils/wip-workflows.test.mjs`.
