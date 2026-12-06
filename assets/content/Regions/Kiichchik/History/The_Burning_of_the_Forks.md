---
shortcode: forksburnng
name: {full: The Burning of the Forks}
type: lore
subType: history
description: "The winter night when a war party of the One Fire crossed the snow-filled ditches of the Forks and burned its north wall in answer to the Coyote band's raids, and the refusal of the Coyote band that followed."
tags: [history, kiichchik]
data:
  culture: tenlayaclt
  packFolder: kiichchik
  events:
    - id: forksburned
      when: ~720
      kind: battle
      depth: region
      sources: [affiliation-tokchiaska, affiliation-tenlaya, place-henushewan]
      summary: >-
        In the deep snow a war party of the One Fire comes up the frozen river at night, crosses both ditches of the Forks on the drifted snow and burns the lodges along the north wall before the village wakes. Twenty-six people die and thirty-one are taken, most of them women and children. The war party is gone down the ice by dawn.
      standing: attested
      where:
        locus: [place-henushewan]
        reach:
          - place: place-hesunshewanrgn
            how: >-
              the river's villages keep their ditches deep and their gate a single winding passage, and the Forks is the one nearest the One Fire
            knowledge: named
      follows:
        - event: "lore-forksburnng#coyoteraids"
          how: answered
          note: the One Fire's answer to the raids on its western towns
      who: [{ref: affiliation-tokchiaska, role: actor}, {ref: affiliation-tenlaya, role: victim}]
      accounts:
        - by: affiliation-tokchiaska
          says: >-
            The Grass People took robes, copper and captives from the western towns, and the debt was paid where it could be reached.
          agrees: partly
        - by: place-henushewan
          says: >-
            The war party did not come for the Forks. The bands make the names and the villages pay for them.
          agrees: partly
      unresolved: [whether the war party knew the Coyote band was a hundred miles away]
    - id: coyoteraids
      when: ~719
      kind: battle
      depth: region
      sources: [affiliation-tenlaya, affiliation-tokchiaska]
      summary: >-
        In the autumn the Coyote band of the Long Grass raids two of the One Fire's western towns under its war leader and brings home robes, copper and a dozen captives. The band goes to the winter grass and does not look back.
      standing: attested
      where:
        locus: [place-watotenlargn]
        reach:
          - place: place-henushewan
            how: >-
              the village nearest the One Fire is the one the One Fire can reach in winter
            knowledge: named
      who: [{ref: affiliation-tenlaya, role: actor}, {ref: affiliation-tokchiaska, role: victim}]
      accounts:
        - by: affiliation-tenlaya
          says: >-
            Raiding is how a young man of the plains makes a name.
          agrees: fully
---

The [[affiliation-tokchiaska|One Fire]]'s war party did not come for the Forks. It came because the Coyote band of the Long Grass, a band of the [[affiliation-tenlaya|Grass People]], had raided two of its western towns the autumn before, and the Coyote band was a hundred miles away on the winter grass.

## The Raids and the Answer {#raids}

The Coyote band (Kanweya) took robes, copper and a dozen captives from the One Fire's western towns under [[being-kanwewiwe|Kanwewiwe]], its war leader. The next winter, in deep snow, a war party of the One Fire came up the frozen river and burned the north wall of [[place-henushewan|the Forks]]: twenty-six dead, thirty-one taken, and gone down the ice by dawn. The walls had held for a generation.

## The Refusal {#refusal}

The lodge owners of the Forks have said at every autumn trading for twenty years that the bands make the names and the villages pay for them. This year they refuse the Coyote band at the trading.

## See Also {#see-also}

- [[place-henushewan|The Forks]]—the village that was burned
- [[affiliation-tokchiaska|One Fire]]—the nation whose war party came
- [[affiliation-tenlaya|Grass People]]—the bands and villages of the plains
