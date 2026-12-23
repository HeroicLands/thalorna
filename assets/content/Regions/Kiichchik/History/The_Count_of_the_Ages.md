---
shortcode: fifthagecnt
name: {full: The Count of the Ages}
type: lore
subType: history
description: "The Itsani reckoning of the world's ages: ages without number, four of them remembered and none of them dated, and a Fifth Age whose first sun the priesthood counts from the winter solstice of 3519 BF."
tags: [history, kiichchik]
data:
  culture: kiichchikclt
  packFolder: kiichchik
  events:
    - id: fifthage
      when: -3519
      kind: founding
      depth: region
      stated: {calendar: itsaniclndr, text: "1 FA"}
      sources: [affiliation-itsanpnthn, lore-itsaniclndr]
      summary: >-
        The Itsani priesthood counts the first year of the Fifth Age from the winter solstice on which its sun first rose. Every year it keeps since, in the temples of every city the white roads reach, is a year of that age, and the four ages before it are counted backward from it and never dated.
      standing: single-source
      names:
        - name: the Fifth Age
          by: lore-itsaniclndr
          gloss: the age of the sun Ts'en'ul Tq'an, sovereign of the order that keeps chaos from returning
      where:
        locus: [place-kiichchik]
        reach:
          - place: place-kultaqan
            how: >-
              the Sacred Foundation holds the vent where the faith says the creator first breathed the world into being, and the age is counted in the hierarchy that sits beside it
            knowledge: named
          - place: place-kankulrgn
            how: >-
              the Star House computes the day-tables that carry the Fifth Age's count forward for every city the cords reach
            knowledge: named
      who: [{ref: affiliation-itsanpnthn, role: witness}]
      accounts:
        - by: affiliation-itsanpnthn
          says: >-
            The creator raises the world again after every destruction. The faith remembers four ages before this one, and each ended when its structures crumbled back into chaos: drowned, burned, shaken and scattered. Nothing of those four can be dated, and the goddess of knowledge alone is held to know where in the count the Fifth Age will end.
          agrees: partly
          withholds: when the Fifth Age ends, which the observatories have been ordered more than once to suppress
      unresolved:
        - what the four earlier ages held, and whether any people of them lived to see the Fifth
        - what the Itsani counted before the priesthood fixed the first solstice of the Fifth Age
---

The Itsani do not date the past by kings. The year is a year of the Fifth Age, and every date the priesthood writes, from a stair text to a tribute cord, closes with its number. The count opens at the winter solstice of 3519 BF in the western reckoning ([[lore-itsaniclndr|The Itsani Calendar]]), and the present year is the 4158th.

## What the Priesthood Teaches {#teaching}

[[lore-piqalkulqatdty|P'iqal Kul'qat]] raises the world from chaos after every destruction, and the faith holds the ages to be without number. It remembers four before this one, which ended in water, in fire, in earthquake and in scattering. Ruins and landscapes are taken for their remnants, and none of them can be dated. The Fifth Age belongs to [[lore-tzenultqandty|Ts'en'ul Tq'an]], whose sunrise is bought with blood each day, and the blood sacrifice of every city is the price of keeping chaos from returning.

The four dead ages are recited, not dated. The serpent-keepers read their names at the Binding of the Serpent, and the recitation ends on the count of the Fifth Age with the city answering.

## What Stays Open {#open}

The faith dates the beginning of its own age and nothing before it. What the first four ages were and who lived in them the priesthood answers with doctrine, and no record outside the faith answers at all.

## See Also {#see-also}

- [[lore-itsaniclndr|The Itsani Calendar]]—the four counts and the round of fifty-two years
- [[lore-lvngflmrnds|The Rounds of the Living Flame]]—the fire that closes each round of the age
- [[affiliation-itsanpnthn|Itsani Pantheon]]—the faith that keeps the count
- [[place-kiichchik|Kì'ìch'chik Continent]]—the land where the count is kept
