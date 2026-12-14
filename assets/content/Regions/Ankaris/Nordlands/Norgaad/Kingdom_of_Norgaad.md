---
shortcode: kingdmnrgd
name: {full: Kingdom of Norgaad, nord: [norgaad]}
type: affiliation
subType: polity
description: "Central Nordmen kingdom of fjords, mountain passes, and silver-mines—diplomatic heartland of the five kingdoms, traditional convener of the Great Moot, and home of the most powerful velvur in the north."
data:
  templatePriority: null
  english: {demonym: "Norgaadian", reading: "nor-GAH-dee-un"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: Hereditary monarchy under the strongest ting in the north, whose Lawspeaker can call the Great Moot at Asgarthul.
    ranks:
      - level: 0
        title: Niding
        lore: nidingrnk
        description: >-
          Cast beyond the ting's protection for an offense no wergild settles: killing him draws no penalty, and any hall that shelters him answers to the assembly for it.
      - level: 1
        title: Thrall
        lore: thrallrnk
        description: >-
          Owned outright rather than born free, owing his master labor itself rather than rent, and barred from bearing arms or being heard at the ting.
      - level: 2
        title: Lidmadur
        lore: lidmadurrnk
        description: >-
          Free but answering through a following rather than a clan—a freed thrall still bound to his former master, a hall-less dreng, or a settled outsider—so his word carries no weight on the assembly's floor.
      - level: 3
        title: Bundi
        lore: bondirnk
        description: >-
          Holds his own odel land by inheritance rather than a lord's grant, bears arms, and speaks at the ting in a ruling that binds the jarl over him as much as any free man.
      - level: 4
        title: Hringberi
        lore: hringberirnk
        description: >-
          Given a named seat by a hall—at the lord's table, the high seat, or the door nearest the fell—and heard before a common bundi when the hall is deciding.
      - level: 5
        title: King
        lore: konungrnk
        description: >-
          Chosen from the royal clans and acclaimed at the ting, holding the realm on the assembly's continuing consent; that same assembly can refuse to hand his arm-ring back.
    offices:
      Jarl:
        description: >-
          Holding a named province of the king, commanding its levies and answering for its dues. Held by a Hringberi.
        heldBy: 4
      Hersvald:
        description: >-
          Answers for a named district, leading its men to the muster and speaking for them at the ting. Held by a Bundi or a Hringberi.
        heldBy: 3
      Lawspeaker:
        description: >-
          Keeper of the law in memory, who recites it at the assembly, declares what it is and can call the Great Moot at Asgarthul. Held by a Bundi or a Hringberi.
        heldBy: 3
      Hirvstjori:
        description: >-
          The king's marshal, commander of his household men and master of the muster. Held by a Hringberi.
        heldBy: 4
      Buvordur:
        description: >-
          Steward of a royal estate, answerable for its yield and for the king's rights within it; the same office seats the hall's honored old at Veturnetur. Held by a Hringberi.
        heldBy: 4
      Hringvordur:
        description: >-
          Keeper of the rings the king gives, his tribute and the silver of his hall. Held by a Hringberi.
        heldBy: 4
      Merkberi:
        description: >-
          Bearer of the king's standard in battle, a post of the highest honor and shortest life. Held by a Hringberi.
        heldBy: 4
      Skald:
        description: >-
          Court poet, whose verse is the realm's memory and whose praise or scorn makes reputations; the standing behind the post belongs to the Skalds' Circle. Held by a Hringberi.
        heldBy: 4
      Hirvman:
        description: >-
          Sworn man of the king's household troop, fed at his table and bound to his person, and raised by that oath to Hringberi. Held by a Hringberi.
        heldBy: 4
      Landvordur:
        description: >-
          The king's reeve in a district, collecting his dues and holding his courts. Held by a Hringberi.
        heldBy: 4
      Skipstjori:
        description: >-
          Master of a ship, commanding her crew at sea and answering for her in the levy. Held by a Bundi or a Hringberi.
        heldBy: 3
      Harbor-reeve:
        description: >-
          Keeper of a haven, collecting its tolls and adjudicating disputes on its wharves. Held by a Bundi or a Hringberi.
        heldBy: 3
  seat: asgarthul
  population: {actual: 400000}
  territorial_population: {actual: 400000}
  economy: [lore-vylrncrncy, lore-bartercnmy, lore-kinhalcrdt]
  lore: [nordheimnclt]
  parents: []
  relations:
    asguardian: aligned
    kngdmnrdhm: unaligned
    kingdomlgn: unaligned
    kingdmtrgd: unaligned
    kngdmvthgrd: unaligned
  packFolder: norgaad
  events:
    - id: snirvthann
      when: ~382
      kind: accession
      depth: region
      sources: [lore-nordkinwars, lore-nrgadhstry]
      summary: >-
        Snirvthann takes the crown of Norgaad. After the ice at Skalfvatan he calls Nordheim and Malagna to his hall at Asgarthul and makes the peace of 391 from which the Great Moot comes, and he reigns until about 410.
      standing: attested
    - id: ilthmil
      when: 604
      kind: accession
      depth: region
      sources: [lore-nrgadhstry, being-lthmltvrndrk]
      summary: >-
        The ting at Asgarthul acclaims Ilthmil Tvurnidrok king of Norgaad over his elder brother Ilthorv. He is the present king, and Ilthorv's line holds that the ting chose wrongly.
      standing: attested
      where: {locus: [place-asgarthul]}
      who: [{ref: being-lthmltvrndrk, role: ruler}]
sohl: {system: {commonSkills: [nordmalng]}}
---

## Overview

"In Norgaad the king does not tell the ting what the law is," the Lawspeaker's apprentice at [[place-asgarthul|Asgarthul]] tells the newcomer beside him while he drills the day's recitation. "The Lawspeaker does, and I am learning to be the one who remembers it after him."

The Kingdom of Norgaad holds the land of [[place-norgaad|Norgaad]], at the center of the [[place-nrdlndsrgn|Nordlands]], and about 400,000 people live under its crown, the second most of the five [[lore-nordheimnclt|Nordmen]] kingdoms. Its seat is Asgarthul. Norgaad is considered the most traditional of the five, the heartland of the old ways, and its central position has made it the traditional meeting ground for quarrels between the kingdoms, for their alliances, and for the occasional [Great Moot]{.name data-type="lore/gathering"}, where all five gather to answer a threat that concerns them all. An outsider knows it for its mines, its seers and its moot.

## How Norgaad Is Ruled

Norgaad is a hereditary monarchy with a ting tradition, and its ting is the strongest in the north. Its kings are the most constrained by customary law and assembly consensus of any in the Nordlands: the king is chosen from the royal clans and acclaimed at the ting, holds the realm on the assembly's continuing consent, and can be refused his arm-ring when the ting will not hand it back. The same layers of standing that hold the other kingdoms hold this one. A [[lore-jarlrnk|jarl]] holds a province by the king's grant, a [[lore-hersvaldrnk|hersvald]] answers for a district by its consent, and a bundi holds his odel land by inheritance and speaks at the ting in his own name.

Of the king's household, the Lawspeaker matters most here. He keeps the law in memory and recites it at the assembly, and in Norgaad his is the voice that can call the Great Moot at Asgarthul when a kingdom wants a meeting between the septennial sittings of the [King of All Clans]{.name data-type="affiliation/governmental"} on [[place-domsey|Domsei]]. On Domsei, Norgaad's king takes one seat and its jarls five, and the kingdom holds that five seats undercount a realm of four hundred thousand.

The crown carries one open question of right. A king's brother led an expedition up the road from [[place-tvarnmark|Tvarnmark]] toward the [[place-shtrdpks|Shattered Peaks]] thirty-two years ago, seeking orelene, and he and most of his forty companions never came back; the loss sustains a claim that the brother's line had the better right to the crown. The account is in [[lore-nrgadhstry|Histories and Legends of Norgaad]].

## The Royal Line

Norgaad's kings come from the [Tvurnidrok]{.name data-type="affiliation/lineage"}, the royal clan at Asgarthul. Its most honored king is [Snirvthann]{.name data-type="being/npc"}, about 382 to 410, who called the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]] and the [[affiliation-kingdomlgn|Kingdom of Malagna]] to his hall after the ice at [[place-skalfvatan|Skalfvatan]] and made the peace from which the Great Moot comes; the same peace refused him the two more seats on Domsei that Norgaad has asked for ever since ([[lore-nordkinwars|The Kin-Wars]]). The present king is [[being-lthmltvrndrk|Ilthmil Tvurnidrok]], acclaimed in 604 over his elder brother [Ilthorv]{.name data-type="being/npc"}, the king's brother who was lost on the Saddle in 608. Ilthorv's line keeps the claim that the ting chose wrongly, and Ilthmil has sons of his own.

### Reigns

| King                                       | Reign                                                  | Remembered for                                                                        | Source                                                | Standing |
| ------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------- | ----------------------------------------------------- | -------- |
| Not recorded                               | from the acclamations, around 180 to 210, to about 382 | Norgaad's first king, who sat on Domsei in 207, and the kings after him are not named | [[lore-nordfirstsit\|The First Sitting on Domsei]]    | —        |
| Snirvthann                                 | about 382 to 410                                       | Made the peace at Asgarthul from which the Great Moot comes                           | [[lore-nrgadhstry\|Histories and Legends of Norgaad]] | attested |
| Not recorded                               | about 410 to 604                                       | —                                                                                     | —                                                     | —        |
| [[being-lthmltvrndrk\|Ilthmil Tvurnidrok]] | from 604                                               | The present king, acclaimed over his elder brother                                    | [[lore-nrgadhstry\|Histories and Legends of Norgaad]] | attested |

## The People and the Old Ways

Norgaad's people are herders, hunters and miners more than sailors, though the coastal settlements keep respectable fleets. [[place-thraskvik|Thraskvík]] builds the longships the kingdom is famous for, and [[place-vrathavan|Vrathavan]], its principal port on the northern coast, keeps a garrison of professional warriors, the closest thing Norgaad has to a standing army. In the interior, [[place-flarnbrekka|Flarnbrekka]] works silver ore out of a frost-split mountainside, and the miners of [[place-skulfheim|Skulfheim]] knock on their timber and listen before they enter a gallery. [[place-tvarnmark|Tvarnmark]] is a stone-built trade town of weavers and merchant families, and [[place-hvarnvik|Hvarnvík]] has the one harbor that stays open through winter.

The people are deeply devoted to the [[affiliation-asguardian|Asguardian Pantheon]], and the kingdom's velvur, its seers and shamans, are the most powerful and respected in the north. The seid of [[place-gnaldurfjord|Gnaldurfjord]] receives pilgrims from across the kingdom, and at [[place-holafell|Holafell]] stands the oldest hov of [[lore-hrimthurspr|Hrimthur]], where the Wound is renewed at the turn of every winter.

## Relations

Norgaad's central position makes it the natural mediator among the Nordmen kingdoms. When the [[affiliation-kngdmnrdhm|Kingdom of Nordheim]] and [[affiliation-kingdomlgn|Malagna]] quarrel, Norgaad brokers the peace, and when the [[lore-grukarfolk|Grukar]] press north, Norgaad calls the moot. The role gives the kingdom influence beyond its military strength, and its kings have been among the most politically skilled of the Nordmen rulers. Norgaad is unaligned with each of its four sister kingdoms, Nordheim, Malagna, the [[affiliation-kingdmtrgd|Kingdom of Targud]] and the [[affiliation-kngdmvthgrd|Kingdom of Vithgard]].

## Commerce and Currency

Norgaad's iron and silver mines are the richest in the north, which makes it the wealthiest kingdom in raw resources, if not in trade. A district's officer weighs each camp's ore against what the king's smiths at Asgarthul are owed, and the road from the mountains carries iron, timber and salt south to the market at Tvarnmark.

The kingdom strikes no coin. Where a deal is made in money, the money is [[lore-vylrncrncy|Vilérian coinage]] (Solden, Ardin and Bit), and no chapter of [[affiliation-danvar|the Danvar]] operates in the Nordlands. Vilérian paper is _not_ honored here, so a traveler's note has to be exchanged for coin before it crosses the border. Anything larger than a purse can carry moves by [[lore-bartercnmy|barter]] in furs, sealskins, smoked meat, ale and iron tools, and by the running obligations of [[lore-kinhalcrdt|hall credit]], which have no connection to the Vilérian banking houses.

## Current Situation {#present}

The crown carries a quarrel of right that the ting has not closed. Ilthmil holds it and has sons of his own, while the line of his elder brother [Ilthorv]{.name data-type="being/npc"}, lost on the road toward the [[place-shtrdpks|Shattered Peaks]], keeps its claim that the assembly chose wrongly. At [[place-asgarthul|Asgarthul]] the Lawspeaker recites the law, and the king holds the realm on the assembly's continuing consent.

Norgaad keeps the part of go-between that its central place gives it. When Nordheim and Malagna quarrel it brokers the peace, when the [[lore-grukarfolk|Grukar]] press north the Lawspeaker's voice can call the Great Moot, and on [[place-domsey|Domsei]] it holds that its seats undercount the realm. The mines work through the seasons: a district's officer weighs each camp's ore against what the king's smiths are owed, silver comes out of [[place-flarnbrekka|Flarnbrekka]], and the road carries iron, timber and salt south to [[place-tvarnmark|Tvarnmark]]. Pilgrims cross the kingdom to the seid of [[place-gnaldurfjord|Gnaldurfjord]], and at [[place-holafell|Holafell]] the Wound is renewed at the turn of each winter.

## History {#history}

Norgaad acclaimed its first king in the generation of the acclamations, around 180 to 210, with the other four land-names, and its king was among the five who landed on [[place-domsey|Domsei]] at Somarmál of 207 ([[lore-nordfirstsit|The First Sitting on Domsei]]). The kingdom's standing among the five comes from 391, when King Snirvthann called the crowns of [[affiliation-kngdmnrdhm|Nordheim]] and [[affiliation-kingdomlgn|Malagna]] to his hall at [[place-asgarthul|Asgarthul]] after the ice at [[place-skalfvatan|Skalfvatan]] and brokered the peace from which the Great Moot comes ([[lore-nordkinwars|The Kin-Wars]]).

In 580 Norgaad's fleet sailed with Nordheim's and Vithgard's to Stormveld ([[lore-stormveldtkn|The Taking of Stormveld]]). While much of that fleet was away, a smith of [[place-vrathavan|Vrathavan]] made the iron guard that stood the winter and walked into the fjord. In 604 Ilthmil was acclaimed over his elder brother Ilthorv, who led forty companions up the road from [[place-tvarnmark|Tvarnmark]] toward the [[place-shtrdpks|Shattered Peaks]] in 608 and did not come back. The claim of Ilthorv's line that the ting chose wrongly dates from that loss. [[lore-nrgadhstry|Histories and Legends of Norgaad]] gives both accounts.

## See Also

[[place-norgaad|Norgaad]]
: the land the kingdom holds

[[place-asgarthul|Asgarthul]]
: the seat, where the Great Moot meets

[[lore-nrgadhstry|Histories and Legends of Norgaad]]
: the kingdom's remembered past

[[affiliation-kngdmnrdhm|Kingdom of Nordheim]], [[affiliation-kingdomlgn|Kingdom of Malagna]], [[affiliation-kingdmtrgd|Kingdom of Targud]], [[affiliation-kngdmvthgrd|Kingdom of Vithgard]]
: the sister kingdoms

[[affiliation-asguardian|Asguardian Pantheon]]
: the pantheon

[[place-grkrhlmrgn|Grukarholm Region]]
: the southern threat
