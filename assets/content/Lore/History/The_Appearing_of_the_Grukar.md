---
shortcode: grukarapp
name: {full: The Appearing of the Grukar, en: [The Appearing]}
type: lore
subType: history
description: "The Grukar are first recorded around 3000 BF in the Khazari archive at Khazartúrn—nothing written there in twenty-one centuries mentions them, and within a generation a great deal does."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: ~-3000
      kind: arrival
      depth: world
      sources: [lore-grukarfolk, lore-khazarturn]
      summary: >-
        The Grukar are first recorded in the Khazari archive at Khazartúrn. Nothing written there in its first twenty-one centuries mentions them; within a generation a great deal does. The Khazari study the new species and set down the conclusion that it is a vicious but manageable vermin of the deep country, permanently limited because Ahks do not cooperate and so can never combine into an army. Every word of the assessment is correct.
      standing: single-source
      where:
        locus: [place-worldthlrn]
        reach:
          - place: place-ankrscntnnt
            how: >-
              within three thousand years they hold a substantial share of the continent, budding outward along the frontier of viable land
            knowledge: unlinked
          - place: place-grkrhlmrgn
            how: colonies arrive and settle in country nobody else wanted, and keep arriving
            knowledge: unlinked
      who: [{ref: lore-grukarfolk, role: actor}, {ref: lore-flkkhazar, role: witness}]
      accounts:
        - by: lore-flkkhazar
          says: >-
            A vicious but manageable vermin of the deep country—dangerous at a frontier, incapable of concentration, and permanently limited by the fact that Ahks do not cooperate.
          agrees: full
          withholds: nothing; the assessment is copied out entire and read at intervals
        - by: place-worldthlrn
          says: >-
            Nothing. Human records of the period are two and a half thousand years in the future.
          agrees: silent
      unresolved:
        - where the Grukar came from, which the only contemporary record declines to speculate about
---

The [[lore-grukarfolk|Grukar]] have not always been on [[place-worldthlrn|Thalorna]]. **The Appearing of the Grukar** is their first entry in the archive of the [[lore-flkkhazar|Khazár Folk]] at Khazartúrn (see [[lore-khazarturn|the Valley of Seven Towers]]), around 3000 BF. The Deep Folk had both the habit of writing things down and, at that date, the finest archive in the world. Nothing written there in its first twenty-one centuries mentions the Grukar. Then, within a generation, a great deal does.

Where they came from is not known. The Khazari account, which is the only contemporary one, does not speculate; it describes what arrived, in the manner of a people setting down evidence, and leaves the question open. No human record of the period exists.

The Khazari studied the new species and wrote their assessment: a vicious but manageable vermin of the deep country, dangerous at a frontier, incapable of concentration, and permanently limited because Ahks do not cooperate and so can never combine into an army. The assessment was correct, and it is still correct. It lay in the archive when Grukar answering a single will destroyed the city ([[lore-fallkhazturn|the Fall of Khazartúrn]]), and the Khazari copy it out entire and read it at intervals.

What is beyond dispute is the speed of their spread. Within three thousand years the Grukar held a substantial share of [[place-ankrscntnnt|Ankaris]], budding outward along the frontier of viable land, and their colonies still arrive in [[place-grkrhlmrgn|Grukarholm]] and settle country nobody else wanted.

## See Also {#see-also}

[[lore-grukarfolk|Grukar]]
: the people who appeared

[[lore-khazarturn|The Valley of Seven Towers]]
: the archive and the account the assessment is kept in

[[lore-fallkhazturn|The Fall of Khazartúrn]]
: the day the assessment stopped mattering
