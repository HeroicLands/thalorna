---
shortcode: muwojaidmn
name: {full: Muwojai Domain, en: [House Muwojai], demonym: Muwojaizu}
type: affiliation
subType: polity
description: "The domain of House Muwojai—Zijai, the cedar mountain beside the Emperor's own, the roads and ferry that every petition to the court must cross, held from Kowu by a loyalist lord of sixty-one with no grown heir."
tags: [polity, Jenchai, domain]
data:
  icon: null
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: autocracy
    summary: >-
      Held of the Emperor by patent by the Dauzhwo Muwojai Chaiwo, who sits at Kowu and governs the mountain through his retainers, the headmen of its villages and the Weiju who keep the court's treasury.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          One stripped of the Dauzhwo's protection and put outside the mountain's law, with no appeal.
      - level: 1
        title: Subject
        description: >-
          Lives or holds land under the Dauzhwo of Muwojai.
      - level: 2
        title: Retainer
        description: >-
          Serves the Dauzhwo for a stipend in bales or a village held as a fief, and commands the domain's soldiers and the garrisons of its roads.
      - level: 3
        title: Shwizhwo
        description: >-
          Holds one to three villages of the domain and owes the Dauzhwo men in war.
      - level: 4
        title: Dauzhwo
        description: >-
          Holds Zijai by the Emperor's patent, with his own army, justice and taxes.
    offices:
      Dauzhwo:
        description: >-
          Great Lord of Zijai, who holds the mountain by the Emperor's patent with his own army, justice and taxes, and rules it from Kowu. Held by a Dauzhwo.
        heldBy: 4
      Keeper of the Court Treasury:
        description: >-
          The charge of the Weiju, who keep the strongroom of the Dawn Court at Tsaimu and the roll of what is paid into it. Held by a Retainer.
        heldBy: 2
      Heir:
        description: >-
          The Dauzhwo's named successor, who climbs the mountain for him when he cannot. Held by a Subject of the Dauzhwo's household.
        heldBy: 1
  seat: kowu
  population: {actual: 42000}
  territorial_population: {actual: 42000}
  settlements:
    - settlement: Zainu
      polity: affiliation-muwojaidmn
      location: place-zijai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-jenchaiempr
      population: {actual: 430}
      market: local
      notes: "Crane Terraces. Court estate. Rice, the court estate nearest the throne. Head village of a district assessed at 1,600 bales."
    - settlement: Zuju
      polity: affiliation-muwojaidmn
      location: place-zijai
      type: village
      fortification: null
      stronghold: null
      holder: affiliation-muwojaidmn
      population: {actual: 300}
      market: local
      notes: "Blue River. Demesne. The ferry and toll on the road to Lengwou. Head village of a district assessed at 1,100 bales."
    - settlement: Tsaimu
      polity: affiliation-muwojaidmn
      location: place-zijai
      type: village
      fortification: null
      stronghold: null
      holder: "Weiju"
      population: {actual: 220}
      market: local
      notes: "Craft Wood. Fief. Lacquer and cedar joinery. Head village of a district assessed at 800 bales."
  economy: []
  lore: [humanflk]
  parents: [jenchaiempr]
  relations: {jenchaiempr: aligned, hojujaidmn: aligned}
  packFolder: jenchai
  culture: jenchaiclt
  events:
    - id: succession
      when: 615
      kind: accession
      depth: local
      sources: [being-chaiwomuwoj]
      summary: >-
        Muwojai Chaiwo becomes Dauzhwo of Muwojai at thirty-seven. His father leaves him the patent, the roads and the Weiju, who keep the court's strongroom at Tsaimu.
      standing: attested
      who: [{ref: being-chaiwomuwoj, role: actor}]
sohl: {system: {commonSkills: [jurthatlng]}}
---

The Muwojai Domain, held by House Muwojai (Cedar Place), holds [[place-zijai|Zijai]] (Star Peak), the mountain beside the Emperor's own in the interior of the great island, by patent of the Emperor. Its lord is the Dauzhwo [[being-chaiwomuwoj|Muwojai Chaiwo]] (Mountain Warrior), sixty-one years old, who sits in the castle town of [[place-kowu|Kowu]] (Old Hall), population 3,200. The domain holds 42,000 people, is assessed at 30,000 bales a year, and musters 750 men; it keeps no fleet. Muwojai belongs to the loyalist bloc, and it holds every road that leads to the Emperor.

## The Land

Zijai and [[place-zojai|Zojai]] stand side by side in the cedar valleys of the interior, and the only ways into Zojai's district run through Muwojai ground. The valleys are cedar forest and river terrace; the terraces bear rice, the forest bears the timber for the court's halls, and the craft villages turn it into lacquer and joinery. The villages pay in rice, in cedar and lacquer, and at [Zuju]{.name data-type="place/settlement"} in the ferry's tolls.

Three villages are named on Muwojai's roll; the rest of its 30,000 bales comes from smaller terraces and hamlets under their headmen.

| Village | Meaning        | Kind         | Holder                                  | Livelihood                                | Assessed |
| ------- | -------------- | ------------ | --------------------------------------- | ----------------------------------------- | -------: |
| Zainu   | Crane Terraces | Court estate | The Emperor, through the lord's granary | Rice, the court estate nearest the throne |    1,600 |
| Zuju    | Blue River     | Demesne      | The lord's granary at Kowu              | The ferry and toll on the road to Lengwou |    1,100 |
| Tsaimu  | Craft Wood     | Fief         | The Weiju                               | Lacquer and cedar joinery                 |      800 |

Each named village is the head village of a district, and the assessment in the table is the district's.

The summit shrine of Zijai is provisioned from the lord's villages, and beside it stands the observatory of the omen-readers, whose Tanchei keep the heavens for the court.

## The Roads

Every petition to the Emperor, every envoy bound for the [Dawn Rite]{.name data-type="lore/custom"} and every bale of the court's rice travels some part of Muwojai's road, because Zojai's district opens onto no other ground. The lord's garrisons hold the passes. The ferry at Zuju crosses the river that every traveler to [[place-lengwou|Lengwou]] must cross, and Chaiwo's toll-keepers enter the name of each party that goes over. Nothing reaches the Emperor except over Chaiwo's roads, and nothing leaves Zojai except by the same way.

## Retainers

The [Weiju]{.name data-type="affiliation/lineage"} keep the treasury of the court. They hold [Tsaimu]{.name data-type="place/settlement"} as their fief, and the strongroom of the Dawn Court stands in their charge; every bale and every measure of silver paid to the court by the other houses is entered in their roll. So the house that keeps the gate to the Emperor also keeps his money.

## Muster

The muster is 750 men, and none of them sails. Most of them garrison the roads and the passes into the Emperor's district, where the lord's duty to the throne is performed in person.

## Current Situation {#present}

In 640 AF every bloc wants something from the road that Muwojai keeps. [[being-chaiwomuwoj|Muwojai Chaiwo]] is sixty-one and has no grown heir. Whoever succeeds him will hold the gate to the Emperor, and every bloc is courting the candidates in advance: [The Strait]{.name data-type="affiliation"} bloc to learn what passes over the ferry, the loyalists to keep the gate shut, and the independent houses to be admitted without being watched. Chaiwo cannot tell which of his own retainers has been courted.

Each bloc's courier meets his toll-keepers at the ferry, and the Emperor's sealed letter to Shuiwojai crosses it on its way to the Strait. While the office of Teng Ja stays unconferred, Henzo's petition is pending and the courier's road matters to every bloc.

## History {#history}

Muwojai stood with Hojujai for the regency in the [[lore-empseatwar|War of the Empty Seat]], and the house has kept the loyalist side since ([[lore-hstryjenchai|The History of Jenchai]]).

## Relations {#relations}

Muwojai and [[affiliation-hojujaidmn|Hojujai]] together form the loyalist bloc, with 2,500 men and 20 ships. They want the office of Teng Ja for the Hojujai heir when he comes of age, or for nobody.

## See Also {#see-also}

[[affiliation-jenchaiempr|Jenchai Empire]]
: the realm, the court and the eight houses

[[place-zijai|Zijai]]
: the mountain of the domain

[[place-kowu|Kowu]]
: the castle town and seat

[[place-zojai|Zojai]]
: the Emperor's mountain

[[place-jenchairgn|Jenchai Region]]
: the islands and the strait

[[affiliation-hojujaidmn|Hojujai Domain]]
: the allied house

[[place-zujufrry|The Zuju Ferry]]
: the crossing every traveler to the capital makes

[[place-tsaimustrng|The Court Strongroom at Tsaimu]]
: the court's treasury in the Weiju's charge

[[place-zijaiobsrvt|The Observatory of Zijai]]
: the omen-readers' instruments on the summit
