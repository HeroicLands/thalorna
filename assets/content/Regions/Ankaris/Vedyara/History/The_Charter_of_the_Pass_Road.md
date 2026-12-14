---
shortcode: passcharter
name: {full: The Charter of the Pass-Road}
type: lore
subType: history
description: "About 20 BF the clans of the northern highlands and the Pass-Shrine line chartered a king, Himabira, to hold the road through Suryadvar; the smithing clans hold that the grant was the road and not the rock, and two centuries later the Priestly Court won its own hall at Suryagarha."
tags: [history, vedyara]
data:
  culture: vedyariclt
  packFolder: vedyara
  events:
    - id: founding
      when: ~-20
      kind: founding
      depth: region
      sources: [affiliation-shikhalaya, place-suryagarha, place-slvrgorges, place-estrnreach]
      summary: >-
        The clans of the northern highlands and the Pass-Shrine line charter a king, Himabira, to hold the road through Suryadvar, build the citadel across its throat and keep its customs. The Martial Council's hall is raised with the citadel. The smithing clans of the Silver Gorges hold that the grant was the road and not the rock on either side of it.
      standing: single-source
      where:
        locus: [place-suryagarha]
        reach:
          - place: place-slvrgorges
            how: >-
              the smithing clans keep the workings by prerogatives they hold to be older than the charter, and the crown collects on the road and not on the rock
            knowledge: named
          - place: place-suryadvar
            how: >-
              the greatest of the passes is held by a crown from a citadel across its throat
            knowledge: named
      who: [{ref: affiliation-shikhalaya, role: founder}]
      accounts:
        - by: affiliation-shikhalaya
          says: >-
            The kingdom was chartered to hold the pass, and the ore of the kingdom is the crown's. The smiths' leases are a courtesy.
          agrees: full
        - by: place-slvrgorges
          says: >-
            The king was given the road. The rock on either side of it was never part of the gift.
          agrees: disputes
      unresolved: ["the wording of the charter on the rock, which neither side has tested"]
    - id: foundingsecond
      when: ~180
      kind: founding
      depth: region
      sources: [place-suryagarha, affiliation-shikhalaya]
      summary: >-
        The Priestly Court of Shikhalaya wins a voice the charter had not given it, and its hall is raised at Suryagarha forty paces from the Martial Council's, two centuries younger. In the same years the Martial Council acclaims a younger brother over the expected heir.
      standing: single-source
      where: {locus: [place-suryagarha]}
---

Forty paces separate the two council halls at [[place-suryagarha|Suryagarha]], and a good deal of [[affiliation-shikhalaya|Shikhalaya]]'s business is done walking them. The larger hall is as old as the kingdom. The smaller is two centuries younger. [The Charter of the Pass-Road]{.name ref=lore-passcharter} explains both, and it explains the one quarrel in the kingdom nobody will settle.

## The Charter

About 20 BF the clans of the northern highlands had a pass worth holding and no one to hold it. [[place-suryadvar|Suryadvar]] is the greatest of the crossings of the wall, with drinkable water through the winter below the spring at [[place-chandrprbh|Chandraprabhava]], and every caravan that used it paid whoever stood at the throat. The clans and [[affiliation-passshrineushtakas|the line of the Pass-Shrines]] chartered a king to stand there: [Himabira]{.name data-type="being/npc"}, a chieftain of one of the clans, given the road, the duty of building a citadel across its throat, and the customs of the traffic.

He built the citadel, and the hall of the [Martial Council]{.name data-type="affiliation/governmental"} of clan-chieftains was raised beside it. The kingdom was the clans' creature from the first day, and its succession still needs the Martial Council's acclamation.

## The Road and the Rock

The smithing clans of [[place-slvrgorges|the Silver Gorges]] were working lapis and silver in the gorges before the charter, and they hold that their right to the ore is older than it. Their account is that the king was given the road on the understanding that the rock on either side was not part of the gift. The crown's account is that the ore is the crown's and the leases a courtesy. The charter's wording has never been tested, because a test would cost the loser more than the quarrel is worth, and the crown has collected on the road and not on the rock for four generations.

## The Second Hall

About 180 AF the ushtakas of the great temple-complexes won a voice the charter had not given them, and the [Priestly Court]{.name data-type="affiliation/governmental"} got its hall: a temple court with a hall attached, raised forty paces from the Martial Council's door. In the same years the Martial Council acclaimed a younger brother over the expected heir, the first of the acclamations the kingdom remembers.

## What It Left {#what-it-left}

- **The kingdom** and its citadel across Suryadvar.
- **The two halls**, forty paces apart, and the two councils that do not at present agree who is to be acclaimed next.
- **The quarrel over the rock**, kept unsettled on purpose.

## See Also {#see-also}

- [[affiliation-shikhalaya|Shikhalaya]] · [[place-suryagarha|Suryagarha]]
- [[place-slvrgorges|The Silver Gorges]]—the rock the charter does not mention
- [[lore-widowaccl|The Widow's Acclamation]]—the council's most famous choice
- [[lore-agecopyists|The Age of Copyists]]
