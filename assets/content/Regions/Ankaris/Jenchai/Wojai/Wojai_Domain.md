---
shortcode: wojaidmn
name: {full: Wojai Domain, en: [House Wojai], demonym: Wojaizu}
type: affiliation
subType: polity
description: "The domain of House Wojai—Yujai and the realm's best harbor, held from the trading town of Yuwu by an independent lord whose merchants carry Jenchai's goods to the Vedyaran coast."
tags: [polity, Jenchai, domain, trading]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held of the Emperor by patent by the Dauzhwo Wojai Doja, who sits at Yuwu and governs the mountain through his retainers, the headmen of its villages and the Woju who keep its harbors.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One stripped of the Dauzhwo's protection and put outside the mountain's law, with no appeal.
      - level: 1
        title: Subject
        description: >-
          Lives or holds land under the Dauzhwo of Wojai.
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
          Holds Yujai by the Emperor's patent, with his own army, fleet, justice and taxes.
    offices:
      Dauzhwo:
        description: >-
          Great Lord of Yujai, who holds the mountain by the Emperor's patent with his own army, fleet, justice and taxes, and rules it from Yuwu. Held by a Dauzhwo.
        heldBy: 4
      Judge:
        description: >-
          Chosen from the Dauzhwo's retainers to hear the harbor disputes of the anchorage at Showo and the quays at Yuwu. Held by a Retainer.
        heldBy: 2
      Keeper of the Harbors:
        description: >-
          The charge of the Woju, who keep the roll of the anchorages, moorings and tolls of the domain. Held by a Retainer.
        heldBy: 2
      Heir:
        description: >-
          The Dauzhwo's named successor, who climbs the mountain for him when he cannot. Held by a Subject of the Dauzhwo's household.
        heldBy: 1
  seat: yuwu
  population: {actual: 70000}
  territorial_population: {actual: 70000}
  settlements:
    - settlement: Showo
      polity: affiliation-wojaidmn
      location: place-yujai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-wojaidmn
      population: {actual: 240}
      market: local
      notes: "Trade Sea. Demesne. The merchants' anchorage; tolls. Head village of a district assessed at 900 bales."
    - settlement: Ronu
      polity: affiliation-wojaidmn
      location: place-yujai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-jenchaiempr
      population: {actual: 460}
      market: local
      notes: "Flower Terraces. Court estate. Rice, mulberry and silk. Head village of a district assessed at 1,700 bales."
    - settlement: Shodu
      polity: affiliation-wojaidmn
      location: place-yujai
      type: village
      fortification: null
      stronghold: null
      holder: "Woju"
      population: {actual: 320}
      market: local
      notes: "Trade Road. Fief. The pack road inland. Head village of a district assessed at 1,200 bales."
  economy: []
  lore: [humanflk]
  parents: [jenchaiempr]
  relations: {jenchaiempr: aligned}
  packFolder: jenchai
  culture: jenchaiclt
sohl: {system: {commonSkills: [jurthatlng]}}
---

The Wojai Domain, held by House Wojai (Sea Place), holds [[place-yujai|Yujai]] (Moon Peak), the mountain on the south coast of the great island and the site of the best harbor in the realm, by patent of the Emperor. Its lord is the Dauzhwo [[being-wojaidoja|Wojai Doja]] (Great Blade), fifty-six years old, who sits in the castle town of [[place-yuwu|Yuwu]] (Moon Hall), population 9,000, the largest seat of the eight houses. The domain holds 70,000 people, is assessed at 52,000 bales a year, and musters 1,300 men and 40 hulls. Wojai is independent of both blocs, and Doja has named his price to nobody.

## The Land

Yujai's south face opens on a deep bay. The harbor takes the ships of the domain, of the other mountains and of the foreign trade, and the lord's money comes from it before it comes from the land. Yuwu, the seat, is the one town of the domain, and it buys its grain with what the harbor earns. [Showo]{.name data-type="place/settlement"}, the merchants' anchorage, pays the lord in tolls; [Ronu]{.name data-type="place/settlement"} pays the court in rice and silk.

Of the 52,000 bales on the roll, the three villages below are named; the rest comes from smaller terraces and coastal holdings under their headmen.

| Village | Meaning         | Kind         | Holder                                  | Livelihood                      | Assessed |
| ------- | --------------- | ------------ | --------------------------------------- | ------------------------------- | -------: |
| Showo   | Trade Sea       | Demesne      | The lord's granary at Yuwu              | The merchants' anchorage; tolls |      900 |
| Ronu    | Flower Terraces | Court estate | The Emperor, through the lord's granary | Rice, mulberry and silk         |    1,700 |
| Shodu   | Trade Road      | Fief         | The Woju                                | The pack road inland            |    1,200 |

Each named village is the head village of a district, and the assessment in the table is the district's.

The summit shrine of Yujai is provisioned from the lord's villages, and its Tanchei read the mountain for a lord whose standing rests on trade as much as on rice.

## Retainers

The [Woju]{.name data-type="affiliation/lineage"} keep the harbors and hold [Shodu]{.name data-type="place/settlement"} as their fief; every berth, mooring and toll of the domain is entered in their roll. Doja's judges, chosen from his retainers, hear the harbor disputes that the anchorage at Showo and the quays at Yuwu produce.

## Hulls and Muster

The muster is 1,300 men and 40 hulls. A Wojai hull is a merchant ship that carries a warship's crew when the lord calls, and the line between the two is thin. The hulls carry Jenchai's blades, lacquer, silk and salt out through the bay to the [[place-vedyarargn|Vedyaran coast]], and the harbor takes in the jade, tea, bronze and silver the islands import. The trade to Vedyara crosses [[place-surtasamdra|Surta-samedra]], which is closed to shipping for four months of the year, and the Shwonong merchants of Yuwu finance the voyages.

## Current Situation {#present}

In 640 AF Wojai is one of the two houses both blocs are bidding for. [[being-henzoshuiwo|Shuiwojai Henzo]]'s silver and the Hojujai regent have each named a price, and [[being-wojaidoja|Wojai Doja]] has named his to neither. He wants the harbor free of every lord's claim and the balance of the Nine standing.

The court pawned the bronze bell of the [Dawn Rite]{.name data-type="lore/custom"} to a merchant house of Yuwu. The bell sounds at dawn on the first day of the year on [[place-zojai|Zojai]]'s summit, and whoever redeems it before the New Year buys the Emperor's gratitude, which costs the Emperor nothing and is prized above silver. Doja has the means to redeem it himself, and he is deciding whom among the houses to let do it. His choice shows which way Wojai leans before it says so.

## History {#history}

Wojai stood with Shuiwojai against conferring the office of Teng Ja on a regency, and the quarrel became the [[lore-empseatwar|War of the Empty Seat]] ([[lore-hstryjenchai|The History of Jenchai]]).

## Relations {#relations}

Wojai belongs to neither bloc, and Doja's choice decides the balance: Wojai joining either [The Strait]{.name data-type="affiliation"} bloc or the loyalists ends the equilibrium of the Nine. Wojai pressed the court against the regency with [[affiliation-shuiwojaidmn|Shuiwojai]], and the quarrel began the [[lore-empseatwar|War of the Empty Seat]].

## See Also {#see-also}

[[affiliation-jenchaiempr|Jenchai Empire]]
: the realm, the court and the eight houses

[[being-wojaidoja|Wojai Doja]]
: the Dauzhwo of the domain

[[place-yujai|Yujai]]
: the mountain of the domain

[[place-yuwu|Yuwu]]
: the castle town and seat

[[place-jenchairgn|Jenchai Region]]
: the islands and the strait

[[place-surtasamdra|Surta-samedra]]
: the eastern ocean the hulls cross

[[miscgear-dwnrtbll|The Bell of the Dawn Rite]]
: the pawned bell, held in Yuwu
