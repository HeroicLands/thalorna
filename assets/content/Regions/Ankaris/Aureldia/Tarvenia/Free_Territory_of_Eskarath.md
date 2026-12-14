---
shortcode: frtrtryskrth
name: {full: Free Territory of Eskarath}
type: affiliation
subType: polity
description: "Highland territory on the border with Élavendre, home to an ancient pre-Tarveni people—fiercely independent even by Tarvenan standards, speaking their own language and following their own law."
data:
  templatePriority: null
  english: {demonym: "Eskarathi", reading: "es-kuh-RATH-ee"}
  epithet: null
  symbol: null
  governance:
    model: confederation
    summary: >-
      Highland kindreds keeping their own law and their own tongue, acknowledging the High King of Tarvénia in the loosest sense the word allows.
    ranks:
      - level: 0
        title: Kinless
        description: >-
          Put out by their own kin and claimed by no clan, so that no clan can send them to the meadow and no household owes them a roof.
      - level: 1
        title: Dependent
        description: >-
          One of a household's people without being of its blood: a client, a widow's family, a stranger taken in. The head of the household answers for them.
      - level: 2
        title: Kinsman
        description: >-
          Of a household's blood, and under the protection of the household and of its quarrels.
      - level: 3
        title: Householder
        description: >-
          The head of a household, who holds its flock and its people and speaks for them in the valley.
      - level: 4
        title: Elder
        description: >-
          An elder of a clan, whose memory of custom and precedent settles what the young dispute, and whom the clan may send to the meadow.
      - level: 5
        title: Delegate
        description: >-
          An elder sent by a clan to the Biltzarrath at the solstice, who may argue there and may not bind the clan that sent him.
    offices:
      Speaker of the Council:
        description: >-
          Held by a Delegate, for the sitting. Gives each delegate his turn in the meadow, and goes up to Lezkora to hear the terms of the crown sworn when the lords make a High King.
        heldBy: 5
      Host-Caller:
        description: >-
          Held by a Delegate. Summons the warriors of the clans when the Biltzarrath has weighed a call of the ban against the terms of the crown and agreed that it stands.
        heldBy: 5
      Truce-Warden:
        description: >-
          Held by a Delegate. Answers for the peace of Gaztorai from the first day of the Biltzarrath's sitting to the last, and enforces it on anyone who breaks it.
        heldBy: 5
      Water-Warden:
        description: >-
          Held by an Elder. Keeps the order in which the clans draw on a shared spring and its pasture, as at Ibotsain.
        heldBy: 4
  seat: gaztorai
  population: {actual: 200000}
  territorial_population: {actual: 200000}
  settlements:
    - settlement: Uzarain
      polity: affiliation-frtrtryskrth
      location: place-eskarath
      type: village
      fortification: none
      stronghold: null
      holder: "The clans of the valley"
      population: {actual: 420}
      market: local
      notes: "Stream Place. A highland village of scattered households along a mountain stream."
    - settlement: Soraibun
      polity: affiliation-frtrtryskrth
      location: place-eskarath
      type: village
      fortification: none
      stronghold: null
      holder: "The clans of the valley"
      population: {actual: 310}
      market: local
      notes: "Meadow Valley. A village of herders in a valley below a high meadow, whose flocks go up to it each summer."
    - settlement: Otsanibun
      polity: affiliation-frtrtryskrth
      location: place-eskarath
      type: village
      fortification: none
      stronghold: null
      holder: "The clans of the valley"
      population: {actual: 280}
      market: local
      notes: "Wolf Valley. A village of herders in a wooded side valley, with a shrine to the spirit of the place at its spring."
    - settlement: Elutsain
      polity: affiliation-frtrtryskrth
      location: place-eskarath
      type: village
      fortification: none
      stronghold: null
      holder: "The clans of the valley"
      population: {actual: 230}
      market: local
      notes: "Snow Place. A village of herders in a high valley that the snow shuts from late autumn to spring."
  economy: [affiliation-danvar, affiliation-tevran, lore-vylrncrncy]
  lore: [humanflk]
  parents: [kingdmtrvn]
  relations: {arldnpnthn: aligned, kingdmtrvn: unaligned, kngdmlvndr: unaligned}
  packFolder: tarvenia
sohl: {system: {commonSkills: [eskarilng, tarvenlng]}}
---

Overlord
: [[affiliation-kingdmtrvn|Kingdom of Tarvénia]] (barely acknowledged)

Language
: [[skill-eskarilng|Eskari]] (primary), [[skill-tarvenlng|Tarveni]] (secondary)

Naming Convention
: [[skill-eskarilng|Eskari]]

Pantheon
: [[affiliation-arldnpnthn|Aureldian]] (nominal), over [[affiliation-eskrthsprts|The Spirits of Eskarath]]

Government
: Council of elders (the [[affiliation-biltzarrath|Biltzarrath]]) drawn from highland clans

## Overview {#overview}

The Free Territory of Eskarath holds the land of [[place-eskarath|Eskarath]]. The Eskárathi speak their own language—[[skill-eskarilng|Eskari]], a linguistic isolate with no known relatives—maintain their own legal customs, and acknowledge the High King of [[affiliation-kingdmtrvn|Tarvénia]] only in the loosest possible sense. They are fiercely independent even by Tarvenan standards, which is saying a great deal.

## Character

The Eskárathi are not Tarveni. They know it, the Tarveni know it, and both sides have long since agreed to a mutual arrangement: the Eskárathi provide fearsome mountain warriors when the High King calls the ban against a foreign threat, and in return, the rest of Tarvénia leaves them alone. This arrangement has held for centuries, with occasional interruptions when an ambitious High King or Vilérian _therkos_ (governor) tries to impose direct rule—attempts that have invariably ended badly for the outsider; the first Vilérian _therkos_ to try it lost his escort in the high meadows and was not replaced ([[lore-lowlandstaken|The Lowlands Taken]]).

Eskari culture is ancient, insular, and deeply rooted in the highland landscape. The people live in scattered mountain communities governed by clan elders, and major decisions affecting the territory as a whole are made by the [[affiliation-biltzarrath|Biltzarrath]]—a council of elders that meets in the high mountain meadow of [[place-gaztorai|Gaztorai]] at the summer solstice. The Biltzarrath has no hall and no seat but the meadow, no bureaucracy, and no written constitution; it operates on oral tradition and consensus, and its decisions carry the weight of centuries of custom.

The Eskárathi nominally honor the gods of the [[affiliation-arldnpnthn|Aureldian Pantheon]], but in practice that worship is layered over a much older animistic tradition, [[affiliation-eskrthsprts|The Spirits of Eskarath]]. The highland people venerate mountain spirits, forest guardians, and ancestral figures alongside (or instead of) the Aureldian gods. Shrines to local spirits are found at mountain passes, springs, and ancient oak groves, and the folk practices of the Eskárathi have more in common with the [[lore-aelendnppl|Áelendan traditions]] across the border in [[place-elavendre|Élavendre]] than with anything in lowland Tarvénia. This cultural affinity with the Élavendren highlands—and the ethnic distinctiveness from the Tarveni—gives the Eskárathi a liminal quality, belonging fully to neither Tarvénia nor Élavendre.

The [[affiliation-ordoarcanis|Thordimalon]] has never established a presence in Eskarath. The few Arcane Order agents who have ventured into the highlands report that the Eskárathi have their own magical traditions—herb-lore, weather-reading, and a form of ancestral communion—that they practice openly and refuse to submit to outside regulation.

## Current Situation {#present}

The arrangement with the crown stands. When the lords of Tarvénia elect a High King, the Speaker of the Biltzarrath goes up to Lezkora to hear the terms of the crown sworn, because the old arrangement with Eskarath is one of them ([[affiliation-kingdmtrvn|Kingdom of Tarvénia]]). The terms allow the ban only against an enemy from outside Tarvénia, and the Biltzarrath weighs every call against them before its Host-Caller summons a single warrior. The Thordimalon, which catalogues and licenses magic where it is established, has never established itself here, and the Eskárathi refuse to submit their own traditions to it.

:::secret

- **The road.** Lyenrik's factor asks the Biltzarrath for a toll-road over [[place-leparrunpass|The Pass of Leparrun]] as a matter of trade. His mistress, Lyenrik's Master of Commerce, wants it because a road a host can use would let a king's men into the highlands without asking, and the terms the High King swears allow the ban only against an enemy from outside Tarvénia. The factor does not know it.
- **The spring.** The clan that has drawn from Ibotsain's spring out of turn also took the offering from the spring's shrine before dawn, and its elder, [[being-zorganotsan|Zorgan Otsanena]], takes that as a sign that the spirit of the place hears his claim. The factor has sat at his hearth twice and offered to pay the blood his clan owes in a feud it cannot end ([[scenario-gftfrldrs|A Gift for the Elders]]).

:::

## How It Is Held {#how-it-is-held}

A household holds its own flock and its own people, and its head speaks for them in the valley. The elders of a clan settle what the young dispute, and send some of their number to the Biltzarrath as delegates. Four posts are held from among them: delegates hold the Speaker of the Council, the Host-Caller and the Truce-Warden, and an elder holds the Water-Warden, who keeps the peace between clans over a shared spring.

## Commerce and Currency {#commerce}

The Free Territory of Eskarath uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through [[affiliation-danvar|the Danvar]]-member moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The territory is a post-imperial commonwealth member—it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## Holdings {#holdings}

The clans hold their own valleys, under their own elders. The Biltzarrath sits at [[place-gaztorai|Gaztorai]], a high meadow. The territory's villages include [[place-ibotsain|Ibotsain]] at its spring, [[place-leparrun|Leparrun]] below its pass and [[place-gerdoibun|Gerdoibun]] in its valley of oaks.

## History {#history}

The Eskárathi were in the highlands centuries before the Tarveni came. When the Empire took Tarvénia's lowlands, a _therkos_ sent to rule Eskarath directly lost his escort in the high meadows and was not replaced, and the arrangement the Eskárathi reached afterward with whoever held the lowlands was the one they had always kept ([[lore-lowlandstaken|The Lowlands Taken]]). It has held for centuries.

## See Also {#see-also}

[[affiliation-kingdmtrvn|Kingdom of Tarvénia]]
: The loose overlord (barely)

[[place-tarvenirgn|Tarvénia Region]]
: Regional overview

[[place-eskarath|Eskarath]]
: The land the Free Territory holds

[[place-elavendre|Élavendre]]
: Northern neighbor (cultural affinity)

[[affiliation-kngdmstrth|Kingdom of Asturath]], [[affiliation-kngdmglvrn|Kingdom of Galvaren]], [[affiliation-kingdmlnrk|Kingdom of Lyenrik]]
: The three kingdoms

[[affiliation-frctyvlthr|Free City of Valthari]]
: Fellow Tarvenan free polity

[[affiliation-biltzarrath|Biltzarrath]]
: The territory's common council

[[affiliation-eskrthsprts|The Spirits of Eskarath]]
: The older faith under the Aureldian gods

[[skill-eskarilng|Eskari Language]]
: The territory's own tongue
