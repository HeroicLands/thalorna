---
shortcode: firstfarmr
name: {full: The Making of the First Farmers, en: [The Larder]}
type: lore
subType: history
description: "Within a few centuries of their arrival the Khazari teach the peoples nearest their first holds to farm—water-works, drainage, terracing and the granary—because a hold needs a larder, and human civilization is what the knowledge became."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: ~-5300
      kind: making
      depth: world
      sources: [place-ankrscntnnt, lore-flkkhazar, lore-vardain, lore-pelwarpepl, lore-longnhrtnc]
      summary: >-
        In the upland country around their first holds the Khazari teach the nearest peoples to farm—water-works, drainage, terracing, seed-storage, the granary. They are building a larder, not a civilization. The knowledge runs downhill into the river valleys over the centuries that follow, and every human agriculture on Thalorna descends from it.
      standing: reconstructed
      where:
        locus: [place-worldthlrn]
        reach:
          - place: place-vardainvalleys
            how: >-
              the one arrangement that never lapsed—the valley people still farm for the hold above them, on the schedule, and cannot say why they were taught to
            knowledge: unlinked
          - place: place-ankrscntnnt
            how: >-
              farming communities stand beside mountain holds far earlier than any human migration accounts for, and the continent's earliest city-states rise on ground the technique reached
            knowledge: unlinked
          - place: place-xerathia
            how: >-
              the river empires are raised on a foundation nobody remembers being handed, and no human record reaches within two thousand years of the handing
            knowledge: unlinked
      who: [{ref: lore-flkkhazar, role: actor}, {ref: lore-pelwarpepl, role: instrument}]
      follows:
        - event: lore-khazararrv
          how: caused
          note: a hold grows nothing, so the first holds had to make the farmers they would eat from
      accounts:
        - by: lore-flkkhazar
          says: >-
            What was handed over was tally, mark, measure and oath—the minimum a bound laborer needs. Nothing was given that mattered, and the question of what humanity owes us is closed.
          agrees: partly
          withholds: what the holds' own records say, which no human has read
        - by: lore-vardain
          says: Our people have always farmed for the lords of the mountain.
          agrees: partly
          withholds: nothing, and they do not know there is more to say
        - by: place-ankrscntnnt
          says: >-
            It is the settled opinion of human scholarship that both Elder Races observed a strict policy of non-interference with human development.
          agrees: disputes
      unresolved:
        - what became of the arrangements away from Eilwìth, every one of which has lapsed
        - whether the Khazari took any interest at all in what the knowledge became
        - the record dates this only as within a few centuries of the arrival
---

**The [[lore-flkkhazar|Khazár Folk]], the Deep Folk, could not feed themselves.** They cut their holds
where the ores they value lie, in ground too poor to feed a city, and a hold lives two years in three
asleep, waking for a decade on what its storehouses hold. A hold grows nothing and cannot be supplied from outside—a people dependent on an outside larder can be starved by whoever holds the road, which the
Khazari have never been willing to accept. The storehouse had to be filled by farmers within reach of
it, and the Khazari arrived into a world whose humans were hunter-gatherers, who cannot provision a hold.

The Making of the First Farmers took place in the uplands around their first holds, where they taught the nearest peoples to farm: water-works,
drainage, terracing, seed-storage, the granary—the crafts the Khazari are best at, and
exactly what turns thin mountain ground into a food supply.

Nothing about this was a gift and nothing about it was intended as an uplift. They were building a
larder. They would have done the same for any creature that could be taught to hold a plow.

Every human agriculture on Thalorna descends from what those people were taught. The knowledge did not stay in the hills: it ran
downhill and outward over centuries, into the great river valleys where soil and water made it
explode. No human record reaches within two thousand years of the event, and the surviving trace of
the arrangement is [[lore-vardain|the Vardain]], who still farm for a hold and still cannot say why
they were taught to.

See [[lore-longnhrtnc|the Long Inheritance]] for the rest of what passed the same way, and for the
argument about it that neither party will concede.

## See Also {#see-also}

[[lore-khazararrv|The Coming of the Khazari]]
: the arrival that needed a larder

[[lore-vardain|The Vardain]]
: the people who still farm for a hold

[[place-ankrscntnnt|Ankaris Continent]]
: the river valleys the knowledge reached
