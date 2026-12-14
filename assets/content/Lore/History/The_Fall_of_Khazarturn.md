---
shortcode: fallkhazturn
name: {full: The Fall of Khazartúrn, en: [The Sundering of the Elder Races]}
type: lore
subType: history
description: "In 2427 BF a Senali outlaw takes up the Second Voice, drives tens of thousands of Grukar against Khazartúrn and kills every soul in it—and the two Elder Races have not spoken since."
tags: [history, spine]
data:
  packFolder: settinglore
  events:
    - when: -2427
      kind: fall
      depth: world
      sources:
        - lore-khazarturn
        - miscgear-secondvoice
        - lore-flkkhazar
        - lore-flksenali
        - lore-grukarfolk
      summary: >-
        A Senali outlaw takes up the Second Voice, a relic that speaks over Ahks and commands the hatched directly, and drives tens of thousands of Grukar against Khazartúrn while the city sleeps. Its guardians fail, and all thirty thousand inhabitants are killed, the sleepers in their chambers. The Khazari leave their dead in their own chambers, clean the city, and seal it for all generations. The Old Compact ends here, the Senali hunt the outlaw down themselves and render no accounting, and the two Elder Races have had nothing to do with one another since.
      standing: attested
      where:
        locus: [place-worldthlrn]
        reach:
          - place: place-ironfells
            how: >-
              the hold in these mountains had stood seven centuries when the account reached it, and has killed Grukar on first contact ever since without waiting to be asked
            knowledge: named
          - place: place-eilwith
            how: >-
              the two Elder Races here, alone among their kind, unite the island under a single crown and govern it together for six centuries rather than let the breach be the end of it
            knowledge: named
          - place: place-elavendre
            how: a convoy of six ships sails from these harbors carrying the recovered relic, and never arrives
            knowledge: named
          - place: place-grkrhlmrgn
            how: >-
              colonies are killed on first contact by a people that has never negotiated with anybody, for a reason no Grukar has ever been told
            knowledge: unlinked
          - place: place-xerathia
            how: >-
              the holds in these ranges keep the same account in the same working archive and hold to the same doctrine, and nobody living beside them knows there is a doctrine
            knowledge: unlinked
      who:
        - {ref: lore-flkkhazar, role: victim}
        - {ref: lore-flksenali, role: actor}
        - {ref: lore-grukarfolk, role: instrument}
      follows:
        - event: lore-khazturnrsd
          how: ended
          note: the city stood close to twenty-seven centuries before it fell
        - event: lore-grukarapp
          how: enabled
          note: the weapon needed a species to point, and that species had been in the world six centuries
        - event: lore-oldcompact
          how: ended
          note: the accord of the two Elder Races ends on this day and in this act, and is the same moment seen from the other side
      accounts:
        - by: lore-flkkhazar
          says: >-
            The Senali knew the thing existed and never said so. One of theirs held it. They settled it in private, handed over nothing, and explained nothing.
          agrees: partly
          withholds: whether anyone has entered the city since it was sealed, and what is in it
        - by: lore-flksenali
          says: >-
            One outlaw, whom we destroyed ourselves, and it took a long time. We owed no reckoning.
          agrees: partly
          withholds: that the outlaw was one of their own, his name, his fate, and where the Second Voice came from
        - by: place-worldthlrn
          says: Something shattered the Old Compact in an age before human memory.
          agrees: silent
        - by: lore-grukarfolk
          says: >-
            Nothing. The colonies so emptied did not recover, and an Ahk that loses her spawn does not stop existing afterward.
          agrees: silent
      unresolved:
        - who made the Second Voice, and why neither Elder Race ever said it existed
        - the outlaw's name, his fate, and his motive
        - whether any Khazár has entered the city since it was closed, and what remains inside it
        - where the valley stands
        - where the Second Voice is now, having never been recovered a second time
---

The Fall of Khazartúrn destroyed the greatest city the [[lore-flkkhazar|Khazari]] ever built, with every soul in it,
in 2427 BF (see [[lore-khazarturn|the Valley of Seven Towers]]). Nothing before or since has come near it in the
reckoning of the Deep Folk.

It was not a war and it was not a siege. It was a single act against a city built against every threat
anyone had ever imagined, carried out by an army that should not have been able to exist: **Ahks do not
cooperate**, which is the constraint that has always kept the [[lore-grukarfolk|Grukar]] a frontier
nuisance. [[miscgear-secondvoice|The Second Voice]] removes it, reaching the hatched directly and
displacing the spawner's claim, so that Grukar of any number of colonies answer one will.

The city was in its slumber. Its guardians held the gates and the refuge door and failed, and the
sleepers died in their chambers without waking; a sleeping city cannot be roused in time to fight, and its
refuge serves only a city that is awake.

Afterward the other holds went in. There were not remotely enough tombs, and the sleepers were
already in their own chambers, so the Khazari left them where they lay and carried the fallen
guardians to the chambers of their houses, one by one, by name. Then they cleaned the city to the condition they had kept it in,
blocked the skylights with granite dressed to the surrounding rock, shut the fountains off at their
source, put the birds out, and sealed it. Khazartúrn is not a ruin. It is intact, in good order, and
full of its people.

The breach that followed is the one the world half-knows and cannot date. The [[lore-flksenali|Senali]] knew the relic
existed and had never thought a weapon against cities worth mentioning, since they build none; one of
theirs used it; and they hunted him down themselves, took a long time about it, and handed over
nothing. Both positions are defensible and neither survives contact with the other. Only on
[[place-eilwith|Eilwìth]], where the two peoples were already neighbors, did anybody try to repair it.

The relic was never recovered a second time, which is why the Khazari kill Grukar on first contact everywhere,
knowing perfectly well that the Grukar were its first victims and chose none of it.
