---
shortcode: klhrlakerise
name: {full: The Rising of the Lake, en: [The Trembling Ring]}
type: lore
subType: history
description: "From about 670 AF the Bowl Lake rises above the marks the Kuethori read at the head of the Gap, and by about 692 it covers the lowest terraces of Koathevoi; the Ring trembles during Veshvaan's Tenth-Year Walk of about 710, the first tremor in all the archive's length, and again during the Walk of about 719."
tags: [history, kalihara]
data:
  culture: kaliharanclt
  packFolder: kalihara
  events:
    - id: rise
      when: ~670
      kind: catastrophe
      depth: region
      sources:
        - place-klhrlake
        - place-stillwatersill
        - affiliation-lineagekuethori
        - place-koathevoi
        - lore-handingaccount
      summary: >-
        The Bowl Lake begins to rise above the marks the Kuethori read on the gorge wall at the head of the Gap, where every account they keep has it holding its level. The Still-Water Sill stays gray and giving, and the river still slides over it smooth.
      standing: attested
      where:
        locus: [place-klhrlake, place-stillwatersill]
        reach:
          - place: place-koathevoi
            how: the landing steps go under one by one, and the lake reaches the terrace walls
            knowledge: named
      who:
        - {ref: affiliation-lineagekuethori, role: witness}
        - {ref: affiliation-tharivaan, role: witness}
      accounts:
        - by: affiliation-lineagekuethori
          says: The lake has risen three hands above our marks, and the sill is as it always was.
          agrees: full
        - by: affiliation-kalihara
          says: The Master of the Terraces lays the loss of the terraces on the wind-stones of the crest; the Elder of the Koathevoi lays it on the lake and the sill.
          agrees: partly
      unresolved: ["whether the sill works badly, keeps the lake at all, or neither"]
    - id: drowned
      when: ~692
      kind: loss
      depth: region
      sources: [place-koathevoi, being-ithavaokoath, place-klhrestrrc]
      summary: >-
        The risen lake covers the lowest terraces of Koathevoi on the eastern shore, and their walls stand in the water. The oldest granary of the interior, the lowest of Koathevoi's halls, stands damp at the base.
      standing: attested
      where: {locus: [place-koathevoi]}
      who: [{ref: being-ithavaokoath, role: witness}]
      accounts: []
      unresolved: []
    - id: firsttremor
      when: ~710
      kind: catastrophe
      depth: region
      sources: [place-klhrring, place-veshvaan, place-itharisari, place-sulvaan]
      summary: >-
        During Veshvaan's Tenth-Year Walk the Ring trembles, and everyone on the Walk feels it. Nothing falls, and Ithari-sari, where the Walk ends, does not change. Veshvaan's archive, which keeps the whole count of years, records no tremor in all its length before it.
      standing: attested
      where:
        locus: [place-klhrring]
        reach:
          - {place: place-veshvaan, how: the archive enters its first tremor, knowledge: named}
      who: [{ref: affiliation-tharivaan, role: witness}]
      accounts:
        - by: affiliation-tharivaan
          says: The Ring trembled, and the Warm is tended as it has always been tended.
          agrees: full
          withholds: what the Bearer of the Crisis reads of the Warm
      unresolved:
        - whether the tremor has anything to do with the Warm, which the custodians hold keeps the Ring asleep
    - id: secondtremor
      when: ~719
      kind: catastrophe
      depth: region
      sources: [place-klhrring, place-veshvaan, place-sulvaan]
      summary: >-
        The Ring trembles again during the Tenth-Year Walk of Mirthaan's senior custodians, which ends, like every Walk, on Ithari-sari on the Massif. Everyone on the Walk feels it. Nothing falls.
      standing: attested
      where: {locus: [place-klhrring]}
      who: [{ref: affiliation-tharivaan, role: witness}]
      accounts: []
      unresolved: [whether a third Walk will feel it]
---

The Bowl is the quiet country of [[affiliation-kalihara|Kalihara]]: a lake that keeps its level, a mount in the middle of it, and a ring of mountains that the custodians hold [[place-sulvaan|the Warm]] keeps asleep. **The Rising of the Lake** is the half-century in which both are shaken. The lake climbs over the marks the Kuethori read on the gorge wall, and then the Ring trembles for the first time in Veshvaan's record.

## The Lake Over the Marks

Through every Dry-Turn of the custodians' watch the lake stood at the marks that [[affiliation-lineagekuethori|the Kuethori]] read on the gorge wall at the head of [[place-klhrkthrgap|the Kuethori Gap]], and every terrace wall on its shores was built to that level. From about 670 AF it stands above them, a finger's width at first, then two, and higher at every Dry-Turn after. [[place-stillwatersill|The Still-Water Sill]], the work across the riverbed, stays as gray and giving as in the oldest account of it, and the river still slides over it smooth. The custodians do not speak the [Rite of Last Tending]{.name data-type="lore/custom"} over a work that still does something, so the sill is tended every morning as it always was.

By about 692 the lake covers the lowest terraces of [[place-koathevoi|Koathevoi]] on the eastern shore, and their walls stand in the water with reeds in the old furrows. The oldest granary of the interior stands damp at the base. The households of the drowned terraces hold the lake stone by stone up their walls, and [[lore-handingaccount|The Handing of the Account]] is one of those counts as a dead woman kept it. The Master of the Terraces counts the loss and lays it on the wind-stones of the crest; the Elder of the Koathevoi counts it and lays it on the lake and the sill. The marks measure the lake, and the Elder's count rises with them to the finger. The marks say nothing about rain: the Master's case rests on the rain under the crest, which the terrace households' recitations give as falling less evenly than it did.

## The First Tremor

In about 710 AF, during the [Tenth-Year Walk]{.name data-type="lore/custom"} of [[place-veshvaan|Veshvaan]]'s senior custodians, [[place-klhrring|the Ring]] trembles. Everyone on the Walk feels it, and nothing falls. The Walk ends as every Walk does, with the last tending on [[place-itharisari|Ithari-sari]], and the floor is as it always was. Veshvaan's archive, which keeps the whole count of years from the teachers' departure, enters its first tremor.

## The Second Tremor

In about 719 AF the Ring trembles again, during the Tenth-Year Walk of [[place-mirthaan|Mirthaan]]'s senior custodians, which ends on Ithari-sari like the rest. Everyone on the Walk feels it, and nothing falls. The archive now holds two tremors, in the last two Walks to end on the Massif, and none before them.

:::secret {title="What the Bearer Reads"}

The Bearer of the Crisis reads the Warm's Rod cooler than the oldest account of the Warm in Veshvaan's archive, and has told nobody. A kaan-sili's drawing of the Warm's warm patches, made last year, shows them smaller than the archive's oldest drawing. The Warm answers a boatman of the Marivoel, who feels it working as it always has. Nothing on the summit decides between them, and nothing shows that the tremors follow from the Warm at all.

:::

## What It Left {#what-it-left}

- **Three hands of water.** The lake three hands above the Kuethori's marks, and a lineage arguing whether a live work can be given up.
- **Walls in the water.** The drowned terraces of Koathevoi, and two counts of the loss that give two causes.
- **Two tremors in the record.** The first the archive holds, each during a Walk, and the Warm watched more closely than any other work on the island.

## See Also {#see-also}

[[place-klhrlake|The Bowl Lake]]
: the lake that has risen

[[place-stillwatersill|The Still-Water Sill]]
: the work the Kuethori hold keeps the lake

[[place-sulvaan|The Warm]]
: the work the custodians hold keeps the Ring asleep

[[place-itharisari|Ithari-sari]]
: the floor where every Walk ends

[[lore-lasttendings|The Quickening of the Last Tendings]]
: the failing on the crest and in the villages

[[lore-klhrcurfalt|The Faltering of the Current-Stones]]
: the failing on the coasts

[[lore-hstrykalihara|The History of Kalihara]]
: the island's history as a narrative
