---
shortcode: tsuijaidmn
name: {full: Tsuijai Domain, en: [House Tsuijai], demonym: Tsuijaizu}
type: affiliation
subType: polity
description: "The domain of House Tsuijai—Tsuijai, the iron mountain of the north-west uplands, its mines and the forge-village whose smiths make the blades of the Nine, held from Tsuiwu by an independent lord."
tags: [polity, Jenchai, domain]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held of the Emperor by patent by the Dauzhwo Tsuijai Rezo, who sits at Tsuiwu and governs the uplands through his retainers, the headmen of its villages and the Jaju who keep its armory and forge.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One stripped of the Dauzhwo's protection and put outside the uplands' law, with no appeal.
      - level: 1
        title: Subject
        description: >-
          Lives or holds land under the Dauzhwo of Tsuijai.
      - level: 2
        title: Retainer
        description: >-
          Serves the Dauzhwo for a stipend in bales or a village held as a fief, and commands the domain's soldiers.
      - level: 3
        title: Shwizhwo
        description: >-
          Holds one to three villages of the domain and owes the Dauzhwo men in war.
      - level: 4
        title: Dauzhwo
        description: >-
          Holds Tsuijai by the Emperor's patent, with his own army, justice and taxes.
    offices:
      Dauzhwo:
        description: >-
          Great Lord of Tsuijai, who holds the mountain by the Emperor's patent with his own army, justice and taxes, and rules it from Tsuiwu. Held by a Dauzhwo.
        heldBy: 4
      Keeper of the Armory:
        description: >-
          The charge of the Jaju, who keep the armory of the domain and the forge-village of Tsaigen. Held by a Retainer.
        heldBy: 2
      Heir:
        description: >-
          The Dauzhwo's named successor, who climbs the mountain for him when he cannot. Held by a Subject of the Dauzhwo's household.
        heldBy: 1
  seat: tsuiwu
  population: {actual: 40000}
  territorial_population: {actual: 40000}
  settlements:
    - settlement: Jidu
      polity: affiliation-tsuijaidmn
      location: place-tsuijai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-tsuijaidmn
      population: {actual: 140}
      market: local
      notes: "Metal Road. Demesne. The mines and the ore road. Head village of a district assessed at 500 bales."
    - settlement: Kodu
      polity: affiliation-tsuijaidmn
      location: place-tsuijai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-jenchaiempr
      population: {actual: 240}
      market: local
      notes: "Old Road. Court estate. Rice and charcoal. Head village of a district assessed at 900 bales."
    - settlement: Tsaigen
      polity: affiliation-tsuijaidmn
      location: place-tsuijai
      type: village
      fortification: null
      stronghold: null
      holder: "Jaju"
      population: {actual: 160}
      market: local
      notes: "Craft Master. Fief. The forge-village of the swordsmiths. Head village of a district assessed at 600 bales."
  economy: []
  lore: [humanflk]
  parents: [jenchaiempr]
  relations: {jenchaiempr: aligned}
  packFolder: jenchai
  culture: jenchaiclt
sohl: {system: {commonSkills: [jurthatlng]}}
---

The Tsuijai Domain, held by House Tsuijai (Iron Peak), holds [[place-tsuijai|Tsuijai]], the iron mountain of the north-west uplands of the great island, by patent of the Emperor. Its lord is the Dauzhwo [[being-tsuijairezo|Tsuijai Rezo]] (Bright Dragon), fifty-two years old, who sits in the castle town of [[place-tsuiwu|Tsuiwu]] (Iron Hall), population 2,600. The domain holds 40,000 people, is assessed at 22,000 bales a year, and musters 550 men; it keeps no fleet. The house is independent of both blocs, and it has the iron and the swordsmiths of the Nine.

## The Land

The uplands are cold and rocky, and the mountain is iron-bearing from its foot to its shoulders. The iron sand of the streams and the ore of the mines are smelted with charcoal from the slopes, and the terraces below the mines bear rice where the ground allows. The villages pay in ore, charcoal and rice, and [Tsaigen]{.name data-type="place/settlement"} pays its holders in blades.

Tsuijai's roll names the three villages below; smaller terraces and mining hamlets under their headmen make up the rest of the 22,000 bales.

| Village | Meaning      | Kind         | Holder                                  | Livelihood                           | Assessed |
| ------- | ------------ | ------------ | --------------------------------------- | ------------------------------------ | -------: |
| Jidu    | Metal Road   | Demesne      | The lord's granary at Tsuiwu            | The mines and the ore road           |      500 |
| Kodu    | Old Road     | Court estate | The Emperor, through the lord's granary | Rice and charcoal                    |      900 |
| Tsaigen | Craft Master | Fief         | The Jaju                                | The forge-village of the swordsmiths |      600 |

Each named village is the head village of a district, and the assessment in the table is the district's.

The summit shrine of Tsuijai keeps the earth and metal aspects of the [[affiliation-tengwouronglei|Celestial Order]], and its Tanchei are provisioned from the lord's villages.

## Retainers

The [Jaju]{.name data-type="affiliation/lineage"} keep the armory and hold Tsaigen as their fief; the smiths of the forge-village are their dependents, and every blade that leaves the forge is entered in their roll. The smiths' lineage binds a fire elemental to the gate of its forge-yard: an [[being-embrhnd|Emberhound]] lies across the threshold and guards the yard and the charcoal-stores, and the lineage renews the binding with each master of the forge.

## Muster

The muster is 550 men, and none of them sails. The domain's own forge arms them, and the blades of the Jaju are what the other lords come to buy.

## Current Situation {#present}

In 640 AF the office of Teng Ja stands vacant, and a new holder receives a blade forged at Tsaigen. The smiths will not begin it until the Emperor names a holder, and someone has asked them to begin early. The Jaju have not said who asked, and [[being-tsuijairezo|Tsuijai Rezo]] wants to know.

Rezo has named his price to no bloc: it is the forging of the blade, whoever carries it. Every lord comes to Tsuijai to buy iron, so he wants the balance to stand and the Nine to keep buying. An early order suggests that someone is preparing for [[being-weilengjnch|Weileng]] to confer the office, though showing the order can be a bluff, and a displayed order proves nothing about who knows the Emperor's mind.

## History {#history}

Tsuijai has belonged to neither bloc since the [[lore-empseatwar|War of the Empty Seat]] ([[lore-hstryjenchai|The History of Jenchai]]).

## Relations {#relations}

Tsuijai belongs to neither bloc. Its lord is one of the four independent houses, who together muster 3,970 men and 55 ships and who each have their own price. Tsuijai alone has the iron and the swordsmiths.

## See Also {#see-also}

[[affiliation-jenchaiempr|Jenchai Empire]]
: the realm, the court and the eight houses

[[being-tsuijairezo|Tsuijai Rezo]]
: the Dauzhwo of the domain

[[place-tsuijai|Tsuijai]]
: the mountain of the domain

[[place-tsuiwu|Tsuiwu]]
: the castle town and seat

[[place-jenchairgn|Jenchai Region]]
: the islands and the strait

[[being-embrhnd|Emberhound]]
: the fire elemental that guards the forge-yard

[[place-tsaigenfrg|The Forge of Tsaigen]]
: the forge-yard of the Jaju
