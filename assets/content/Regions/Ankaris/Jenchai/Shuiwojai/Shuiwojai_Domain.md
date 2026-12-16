---
shortcode: shuiwojaidmn
name: {full: Shuiwojai Domain, en: [House Shuiwojai], demonym: Shuiwojaizu}
type: affiliation
subType: polity
description: "The domain of House Shuiwojai—Rojai and its salt pans, shipyards and strait fleet, held from the castle town of Hawu by the lord who leads the Strait bloc and wants the office of Teng Ja."
tags: [polity, Jenchai, domain]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held of the Emperor by patent by the Dauzhwo Shuiwojai Henzo, who sits at Hawu and governs the mountain through his retainers, the headmen of its villages and the Besheju who keep its salt records.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One stripped of the Dauzhwo's protection and put outside the mountain's law, with no appeal.
      - level: 1
        title: Subject
        description: >-
          Lives or holds land under the Dauzhwo of Shuiwojai.
      - level: 2
        title: Retainer
        description: >-
          Serves the Dauzhwo for a stipend in bales or a village held as a fief, and commands the domain's soldiers and ships.
      - level: 3
        title: Shwizhwo
        description: >-
          Holds one to three villages of the domain and owes the Dauzhwo men in war.
      - level: 4
        title: Dauzhwo
        description: >-
          Holds Rojai by the Emperor's patent, with his own army, fleet, justice and taxes.
    offices:
      Dauzhwo:
        description: >-
          Great Lord of Rojai, who holds the mountain by the Emperor's patent with his own army, fleet, justice and taxes, and rules it from Hawu. Held by a Dauzhwo.
        heldBy: 4
      Judge:
        description: >-
          Chosen from the Dauzhwo's retainers to sit in the hall at Hawu and hear the cases of the town and the harbor. Held by a Retainer.
        heldBy: 2
      Keeper of the Salt Records:
        description: >-
          The charge of the Besheju, who keep the roll of the salt pans and the salt owed to the granary at Hawu. Held by a Retainer.
        heldBy: 2
      Heir:
        description: >-
          The Dauzhwo's named successor, who climbs the mountain for him when he cannot. Held by a Subject of the Dauzhwo's household.
        heldBy: 1
  seat: hawu
  population: {actual: 105000}
  territorial_population: {actual: 110000}
  settlements:
    - settlement: Beshenu
      polity: affiliation-shuiwojaidmn
      location: place-rojai
      type: village
      fortification: null
      stronghold: null
      holder: "Besheju"
      population: {actual: 650}
      market: local
      notes: "Salt Terraces. Fief. Salt pans. Head village of a district assessed at 2,400 bales."
    - settlement: Kowo
      polity: affiliation-shuiwojaidmn
      location: place-rojai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-shuiwojaidmn
      population: {actual: 840}
      market: local
      notes: "Old Sea. Demesne. Shipyards and fishing. Head village of a district assessed at 3,100 bales."
    - settlement: Rounu
      polity: affiliation-shuiwojaidmn
      location: place-rojai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-jenchaiempr
      population: {actual: 490}
      market: local
      notes: "Thunder Terraces. Court estate. Rice under Rojai. Head village of a district assessed at 1,800 bales."
  economy: []
  lore: [humanflk]
  parents: [jenchaiempr]
  relations: {jenchaiempr: aligned, hojujaidmn: rival, rinjaidmn: aligned, tantsouempr: nemesis}
  packFolder: jenchai
  culture: jenchaiclt
  events:
    - id: succession
      when: 620
      kind: accession
      depth: local
      sources: [being-henzoshuiwo]
      summary: >-
        Shuiwojai Henzo becomes Dauzhwo of Shuiwojai at twenty-eight. In the years that follow he builds the largest fleet of the eight houses.
      standing: attested
      who: [{ref: being-henzoshuiwo, role: actor}]
sohl: {system: {commonSkills: [jurthatlng]}}
---

The Shuiwojai Domain, held by House Shuiwojai (Strait Place), holds [[place-rojai|Rojai]] (Thunder Peak), the mountain on the west coast of the great island where it faces the strait, by patent of the Emperor. Its lord is the Dauzhwo [[being-henzoshuiwo|Shuiwojai Henzo]] (Tiger Lord), forty-eight years old, who sits in the castle town of [[place-hawu|Hawu]] (Dark Hall), population 7,500. The domain holds 105,000 people, is assessed at 78,000 bales a year, and musters 1,950 men and 60 ships—the largest army and the largest fleet of the eight houses. Henzo leads [The Strait]{.name data-type="affiliation"} bloc, and the office he wants is that of Teng Ja.

## The Land

Rojai's flank falls to the sea in steps. Rice grows on the terraces under the mountain, salt is boiled on the shore below them, and the sheltered inlets along the coast hold the domain's shipyards. The villages pay the roll in what the shore gives them: rice from the terraces, salt from the pans and dried fish from the boats.

Three of Rojai's villages are named here. The rest of the 78,000 bales comes from smaller terraces and coastal holdings, each entered under its headman.

| Village | Meaning          | Kind         | Holder                                  | Livelihood            | Assessed |
| ------- | ---------------- | ------------ | --------------------------------------- | --------------------- | -------: |
| Beshenu | Salt Terraces    | Fief         | The Besheju                             | Salt pans             |    2,400 |
| Kowo    | Old Sea          | Demesne      | The lord's granary at Hawu              | Shipyards and fishing |    3,100 |
| Rounu   | Thunder Terraces | Court estate | The Emperor, through the lord's granary | Rice under Rojai      |    1,800 |

Each named village is the head village of a district, and the assessment in the table is the district's.

The summit shrine of Rojai keeps the storm aspect of the [[affiliation-tengwouronglei|Celestial Order]], and its Tanchei are provisioned from the lord's villages.

## Retainers

The [Besheju]{.name data-type="affiliation/lineage"} keep the salt records and hold [Beshenu]{.name data-type="place/settlement"} as their fief. No salt leaves the pans without an entry in their roll, and the granary at Hawu is paid from it. Beneath Henzo the domain's Shwizhwo hold one to three villages apiece for the men they owe him in war.

## Fleet and Muster

The muster is 1,950 men and 60 ships. The yards at [Kowo]{.name data-type="place/settlement"} build and refit the fleet, and the ships keep the water between Rojai and the mainland coast; the raids on Tantsou's shore that the lords of the Nine count as their right sail from Rojai among other harbors. The [[affiliation-tantsouempr|Empire of Tantsou]] counts House Shuiwojai its nemesis. [[being-hojarinjai|Rinjai Hoja]], the lord of the lesser island, is sworn to Henzo and adds 650 men and 25 ships, so the Strait bloc stands at 2,600 men and 85 ships.

## Current Situation {#present}

In 640 AF Henzo wants the office of Teng Ja and is the favorite for it. His silver has covered the shortfall in the court's budget for three years, so the court is in his debt, and the other houses fear an office bought with money. He has petitioned for it, and [[being-weilengjnch|Weileng]] has answered with a sealed letter. What the letter says is known to the Emperor and to the hands that sealed it.

:::secret {title="What the Sealed Letter asks"}
The letter withholds the office and asks Henzo for more silver toward the court's budget, and it names no price at which the office would follow. It is Weileng's way of deferring: while the office stays unconferred, both blocs need him.
:::

The letter must leave [[place-zojai|Zojai]] by the roads that Muwojai keeps and cross Muwojai's ferry at [Zuju]{.name data-type="place/settlement"}, and Muwojai is a loyalist house. Until the letter reaches Hawu, Henzo does not know what the Emperor asks of him, and he does not trust the hands that carry it. Every season the office stays unconferred, his silver buys a debt and not the office.

He has named a price to Zenjai and Wojai, because either house joining the Strait bloc ends the balance in his favor, and the Hojujai regent has named a price to the same two. The fleet at Hawu and the raiders of Rinjai keep the strait, and the mainland's coastal magistrates want the raids that sail from it stopped.

:::secret
House Shuiwojai keeps a bargain with the strait that its Tanchei keep out of Rojai's record. Every year in the Month of Winds the yards at Kowo fit out one sound hull with a full hold of rice and salt, and a crew rows it past the last headland and leaves it there, unmanned, for the water to take. The terms came generations ago from a [[affiliation-ninwo|Ninwo]] whom no summit shrine took in, on an islet off Rojai, in a voice that named itself as the strait. The house has fed the women of that islet ever since, and the voice still comes on them. In the years the terms have been kept the house's fleet has lost no hull to a storm, and Henzo's claim to heaven's favor rests on Rojai's year read as a year of storms. The yard's roll enters each abandoned hull as lost to weather. Whether the strait keeps a bargain, the islet reads the weather well or the house's pilots are the best on the water is the Game Master's choice.
:::

:::secret {title="Hooks"}
[[being-henzoshuiwo|Shuiwojai Henzo]] is bidding for Zenjai's spears in rice he does not have, and this year's hull carries a full hold of it to the strait. The Hojujai envoy at [[place-hawu|Hawu]] has noticed that the yard's roll loses one hull every Month of Winds, and Henzo wants a crew for the hull that will not talk.
:::

## History {#history}

Shuiwojai stood with Wojai against conferring the office of Teng Ja on a regency, and the quarrel became the [[lore-empseatwar|War of the Empty Seat]] ([[lore-hstryjenchai|The History of Jenchai]]).

## Relations {#relations}

The lord of Rojai is the rival of [[affiliation-hojujaidmn|Hojujai]], the house of the last Teng Ja: the [[lore-empseatwar|War of the Empty Seat]] began over the office. The Strait bloc wants Henzo named Teng Ja. The loyalist bloc of Hojujai and [[affiliation-muwojaidmn|Muwojai]] wants the office for the Hojujai heir when he comes of age, or for nobody.

## See Also {#see-also}

[[affiliation-jenchaiempr|Jenchai Empire]]
: the realm, the court and the eight houses

[[place-rojai|Rojai]]
: the mountain of the domain

[[place-hawu|Hawu]]
: the castle town and seat

[[place-jenchairgn|Jenchai Region]]
: the islands and the strait

[[affiliation-hojujaidmn|Hojujai Domain]]
: the rival house

[[affiliation-tantsouempr|Empire of Tantsou]]
: the mainland empire across the strait
