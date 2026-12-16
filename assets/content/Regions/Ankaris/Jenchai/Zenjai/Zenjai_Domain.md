---
shortcode: zenjaidmn
name: {full: Zenjai Domain, en: [House Zenjai], demonym: Zenjaizu}
type: affiliation
subType: polity
description: "The domain of House Zenjai—Zenjai in the cold north, with one harvest a year, horse pastures and a northern levy, held from Buiwu by an independent lord whom both blocs are trying to feed into alliance."
tags: [polity, Jenchai, domain]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held of the Emperor by patent by the Dauzhwo Zenjai Tsuiwo, who sits at Buiwu and governs the mountain through his retainers, the headmen of its villages and the Maiju who keep its stables.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One stripped of the Dauzhwo's protection and put outside the mountain's law, with no appeal.
      - level: 1
        title: Subject
        description: >-
          Lives or holds land under the Dauzhwo of Zenjai.
      - level: 2
        title: Retainer
        description: >-
          Serves the Dauzhwo for a stipend in bales or a village held as a fief, and commands the domain's levy.
      - level: 3
        title: Shwizhwo
        description: >-
          Holds one to three villages of the domain and owes the Dauzhwo men in war.
      - level: 4
        title: Dauzhwo
        description: >-
          Holds Zenjai by the Emperor's patent, with his own army, justice and taxes.
    offices:
      Dauzhwo:
        description: >-
          Great Lord of Zenjai, who holds the mountain by the Emperor's patent with his own army, justice and taxes, and rules it from Buiwu. Held by a Dauzhwo.
        heldBy: 4
      Judge:
        description: >-
          Chosen from the Dauzhwo's retainers to hear the cases of the town in the hall at Buiwu. Held by a Retainer.
        heldBy: 2
      Keeper of the Stables:
        description: >-
          The charge of the Maiju, who keep the horse pastures of the domain and the roll of its mounts. Held by a Retainer.
        heldBy: 2
      Heir:
        description: >-
          The Dauzhwo's named successor, who climbs the mountain for him when he cannot. Held by a Subject of the Dauzhwo's household.
        heldBy: 1
  seat: buiwu
  population: {actual: 52000}
  territorial_population: {actual: 52000}
  settlements:
    - settlement: Chonu
      polity: affiliation-zenjaidmn
      location: place-zenjai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-jenchaiempr
      population: {actual: 240}
      market: local
      notes: "Winter Terraces. Court estate. Barley and late rice. Head village of a district assessed at 900 bales."
    - settlement: Buimu
      polity: affiliation-zenjaidmn
      location: place-zenjai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-zenjaidmn
      population: {actual: 160}
      market: local
      notes: "White Wood. Demesne. Timber and charcoal. Head village of a district assessed at 600 bales."
    - settlement: Maidu
      polity: affiliation-zenjaidmn
      location: place-zenjai
      type: village
      fortification: null
      stronghold: null
      holder: "Maiju"
      population: {actual: 190}
      market: local
      notes: "Horse Road. Fief. Horse pastures. Head village of a district assessed at 700 bales."
  economy: []
  lore: [humanflk]
  parents: [jenchaiempr]
  relations: {jenchaiempr: aligned}
  packFolder: jenchai
  culture: jenchaiclt
sohl: {system: {commonSkills: [jurthatlng]}}
---

The Zenjai Domain, held by House Zenjai (Snow Peak), holds [[place-zenjai|Zenjai]], the mountain of the cold north of the great island, by patent of the Emperor. Its lord is the Dauzhwo [[being-zenjaitsuiwo|Zenjai Tsuiwo]] (Iron Warrior), thirty-three years old, who sits in the castle town of [[place-buiwu|Buiwu]] (White Hall), population 2,800. The domain holds 52,000 people, is assessed at 38,000 bales a year, and musters 1,520 men, a northern levy of four men for every hundred bales. Zenjai keeps no fleet. The house is independent of both blocs, and Tsuiwo's choice between them ends the balance.

## The Land

The north is harsh and cold, and the mountain carries snow for most of the year. The terraces bear one crop, barley and a late rice that ripens only in a warm summer; the slopes above them are timber and charcoal, and the high pastures raise the horses of the Nine. Its villages pay the roll in barley and late rice, timber, charcoal and horses.

The roll's 38,000 bales come from the three villages named here and from smaller terraces and hamlets, each answering through its headman.

| Village | Meaning         | Kind         | Holder                                  | Livelihood           | Assessed |
| ------- | --------------- | ------------ | --------------------------------------- | -------------------- | -------: |
| Chonu   | Winter Terraces | Court estate | The Emperor, through the lord's granary | Barley and late rice |      900 |
| Buimu   | White Wood      | Demesne      | The lord's granary at Buiwu             | Timber and charcoal  |      600 |
| Maidu   | Horse Road      | Fief         | The Maiju                               | Horse pastures       |      700 |

Each named village is the head village of a district, and the assessment in the table is the district's.

The summit shrine of Zenjai is provisioned from the lord's villages, and its Tanchei read the mountain for a lord whose year is decided by the snow.

## Retainers

The [Maiju]{.name data-type="affiliation/lineage"} keep the stables and hold [Maidu]{.name data-type="place/settlement"} as their fief; every horse of the domain's levy is entered in their roll. The Shwizhwo of the north hold one to three villages each and answer for their share of the levy.

## Muster

The muster is 1,520 men, and none of them sails: the domain has no fleet. The levy is raised in the northern manner, four men to the hundred bales against two and a half in the other houses, and the stables of the Maiju mount its officers.

## Current Situation {#present}

The north came through the winter before 640 AF on half rations, and [[being-zenjaitsuiwo|Zenjai Tsuiwo]] knows the cost of it village by village. Both blocs are bidding for his 1,500 spears, and both are bidding in rice that they do not have. [[being-henzoshuiwo|Shuiwojai Henzo]]'s silver and the Hojujai regent have each named a price, and Tsuiwo means to sell his choice for grain and not for titles. He wants the granaries of the north full before the first snow.

The vacant office of Teng Ja leaves the north's hunger as the realm's hinge. A bloc that cannot deliver the rice loses the bid to the other, and the district whose granary stays empty is the one the winter takes again.

## History {#history}

Zenjai has belonged to neither bloc since the [[lore-empseatwar|War of the Empty Seat]], and the realm's balance turns on which bloc it joins ([[lore-hstryjenchai|The History of Jenchai]]).

## Relations {#relations}

Zenjai belongs to neither bloc, and its joining either [The Strait]{.name data-type="affiliation"} bloc or the loyalists ends the balance of the Nine. Both are bidding for it.

## See Also {#see-also}

[[affiliation-jenchaiempr|Jenchai Empire]]
: the realm, the court and the eight houses

[[being-zenjaitsuiwo|Zenjai Tsuiwo]]
: the Dauzhwo of the domain

[[place-zenjai|Zenjai]]
: the mountain of the domain

[[place-buiwu|Buiwu]]
: the castle town and seat

[[place-jenchairgn|Jenchai Region]]
: the islands and the strait
