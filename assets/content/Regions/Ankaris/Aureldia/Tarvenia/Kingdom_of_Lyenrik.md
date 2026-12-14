---
shortcode: kingdmlnrk
name: {full: Kingdom of Lyenrik}
type: affiliation
subType: polity
description: "Largest and most fertile of Tarvénia's three kingdoms in the central-southern lowlands—wealthy, populous, and politically ambitious, with the richest farmland in the realm."
data:
  templatePriority: null
  english: {demonym: "Lienriki", reading: "lee-en-RIK-ee"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      A hereditary monarchy descending to the eldest son, whose lords hold their land of the crown and whose disputes go to a written Court of Pleas at Torvaleth.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          Put out of the king's peace by the Court of Pleas: struck from the rolls of manor and parish, owed protection by no bailiff, and answered by no court of the kingdom.
      - level: 1
        title: Unfree
        description: >-
          Bound to a manor of the plain, owing its lord labor on his fields and a share of the harvest, and unable to leave the manor or marry off it without the lord's leave.
      - level: 2
        title: Freeman
        description: >-
          A freeholder or free tenant of the plain or a river town, free to hold a field, trade and go where they will, and answerable to the bailiff's court rather than to a lord's.
      - level: 3
        title: Gentry
        description: >-
          A gentleman by birth or by grant, whether or not the family has yet won a place on the Roll of Houses, holding no fief and bringing no vassals, and entitled to a gentleman's answer in the courts.
      - level: 4
        title: Knight
        description: >-
          Holding a fee of a lord by mounted service, entered in the Marshal's roll for the men the fee owes the crown, and riding with the host of Lyenrik.
      - level: 5
        title: Landed Lord
        description: >-
          Head of a house on the Roll that holds a manor or more in its own right, with vassals beneath it, a manor court of its own and a place at the king's table fixed by the Roll.
      - level: 6
        title: Great Lord
        description: >-
          Head of a house at the top of the Roll, holding a district of the crown and its fees, commanding landed lords in the host, and eligible for a seat on the king's council.
      - level: 7
        title: Prince or Princess of Oltris
        description: >-
          Of the house of Oltris by blood, standing above every house on the Roll in precedence and in claim to the crown, and holding no crown.
      - level: 8
        title: King
        description: >-
          Holder of the crown of Lyenrik by descent, from which every place on the Roll derives, and a candidate in his own right for the elective High Kingship of Tarvénia above it. The sovereign of Lyenrik, of the house of Oltris, holding the crown by descent to the eldest son and keeping his court in the king's hall at Torvaleth.
    offices:
      Heir of Lyenrik:
        description: >-
          Held by a Prince or Princess of Oltris. The king's eldest son, who sits in the Court of Pleas from his sixteenth year to learn the kingdom's law.
        heldBy: 7
      Castellan of Ornetho:
        description: >-
          Held by a Prince or Princess of Oltris. Holder of the walled city of Ornetho, its gates, tolls and garrison, given by custom to a son or brother of the king.
        heldBy: 7
      Crown Councilor:
        description: >-
          Held by a Great Lord. A great lord sworn to the king's council, which advises him on war, on the Roll of Houses and on Lyenrik's claim to the High Kingship.
        heldBy: 6
      Master of Commerce:
        description: >-
          Held by a Great Lord who sits as a Crown Councilor. Advises the king on the kingdom's trade, its markets and tolls and its dealings with the Free City of Valthari, and keeps factors who carry the crown's business abroad.
        heldBy: 6
      Master of the Pleas:
        description: >-
          Held by a Great Lord. President of the Court of Pleas, which hears the cases between the lords of Lyenrik and every appeal from a bailiff's court, and keeper of its plea rolls.
        heldBy: 6
      Keeper of the Roll of Houses:
        description: >-
          Held by Gentry or above. Keeper of the Roll of Houses, the written order of precedence of every noble house of Lyenrik, who hears a house's claim to a higher place on it and rules on the records it brings.
        heldBy: 3
      Marshal of Lyenrik:
        description: >-
          Held by a Great Lord. Commander of the king's host, who calls the lords' musters and keeps the roll of the fees that owe the crown service.
        heldBy: 6
      Warden of the Towers:
        description: >-
          Held by a Landed Lord or above. Commander of the chain of watchtowers down the Thalsira and of the beacons that pass warning along it, and castellan of Bruthena and its bridge.
        heldBy: 5
      Towerkeeper:
        description: >-
          Held by Gentry. Hereditary keeper of one watchtower and its beacon, who takes the light-due in grain from every village in sight of it and answers to the Warden of the Towers.
        heldBy: 3
      Bailiff:
        description: >-
          Held by Gentry or a Knight. The crown's officer over one of the kingdom's sixteen districts, holding its court, raising its watch and answering for its dues.
        heldBy: 3
      River Warden:
        description: >-
          Held by Gentry or a Knight. Keeper of the Thalsira's fords, ferries, quays and flood banks below Ornetho, who levies the river tolls and calls the villages out to the banks when the snowmelt comes.
        heldBy: 3
      Master of the Fair:
        description: >-
          Held by Gentry. Officer of the harvest fair at Torvaleth, who keeps its peace and its measures, takes its tolls and hears its quarrels on the day they arise.
        heldBy: 3
  seat: torvaleth
  population: {actual: 1000000}
  territorial_population: {actual: 1000000}
  settlements:
    - settlement: Palthemba
      polity: affiliation-kingdmlnrk
      location: place-leonrik
      type: town
      fortification: walled
      stronghold: null
      population: {actual: 3400}
      market: local
      notes: "Brick Square. A walled brick town of the plain, a day's ride from the next, where the crown's bailiff holds the court of his district."
    - settlement: Kermaltho
      polity: affiliation-kingdmlnrk
      location: place-leonrik
      type: town
      fortification: walled
      stronghold: null
      population: {actual: 2600}
      market: local
      notes: "Grain Hill. A walled brick town on a rise above the wheat plain, whose mills grind the harvest of the villages around it."
    - settlement: Selkorma
      polity: affiliation-kingdmlnrk
      location: place-leonrik
      type: village
      fortification: none
      stronghold: "fortified manor"
      holder: "A landed lord of Lyenrik"
      population: {actual: 720}
      market: local
      notes: "Granary Land. A village of the open wheat plain under its lord's fortified manor, whose tenants owe labor on his fields and a share of the harvest."
    - settlement: Thalpoltha
      polity: affiliation-kingdmlnrk
      location: place-leonrik
      type: village
      fortification: none
      stronghold: "fortified manor"
      holder: "A landed lord of Lyenrik"
      population: {actual: 640}
      market: local
      notes: "Red Field. A village of wheat strips on the red clay of the Thalsira's water meadows, which keeps its stretch of the flood bank."
    - settlement: Hrethaldor
      polity: affiliation-kingdmlnrk
      location: place-leonrik
      type: village
      fortification: none
      stronghold: "tower"
      holder: "A landed lord of Lyenrik"
      population: {actual: 480}
      market: local
      notes: "Ford Bank. A river village at a ford of the Thalsira below one of the watchtowers, which pays the light-due in grain to the tower's keeper."
    - settlement: Thresulma
      polity: affiliation-kingdmlnrk
      location: place-leonrik
      type: village
      fortification: none
      stronghold: null
      population: {actual: 190}
      market: local
      notes: "Salt Water. A village of the marsh people below Bruthena, who cut reed, net eels and wildfowl and boil salt from the pans in summer."
  economy: [lore-vylrncrncy, affiliation-danvar, affiliation-tevran]
  lore: [humanflk]
  parents: [kingdmtrvn]
  relations:
    arldnpnthn: aligned
    kingdmtrvn: aligned
    kngdmstrth: rival
    kngdmglvrn: rival
    vylarinmpr: nemesis
  packFolder: tarvenia
sohl: {system: {commonSkills: [tarvenlng]}}
---

Overlord
: [[affiliation-kingdmtrvn|Kingdom of Tarvénia]] (nominal)

Language
: Tarveni

Naming Convention
: [[skill-tarvenlng|Tarveni]]

Pantheon
: [[affiliation-arldnpnthn|Aureldian]]

Government
: Hereditary monarchy with feudal nobility

Seat
: [[place-torvaleth|Torvaleth]]

## Overview {#overview}

The Kingdom of Lyenrik holds the land of [[place-leonrik|Lyenrik]]. Its rich farmland, productive vineyards, and thriving market towns make it the agricultural backbone of the [[place-tarvenirgn|Tarvénia Region]]—and its ambitious nobility makes it the kingdom most likely to challenge the others for dominance.

## Character

Lyenrik has the most conventional feudal structure of any Tarvenan region. Its lords hold their lands from the king, who in turn owes nominal allegiance to the High King of [[affiliation-kingdmtrvn|Tarvénia]]. In practice, Liénriki nobles are among the most politically active in the kingdom—their wealth gives them ambitions that the mountain lords of [[affiliation-kngdmstrth|Asturath]] and the shipmasters of [[affiliation-kngdmglvrn|Galvaren]] cannot easily match. Liénriki lords have contested the High Kingship more often than anyone, and several have worn the crown; the first, [Estaril]{.name data-type="being/npc"}, held it from about 525 AF, while [[place-provenzrgn|Provénzia]] fought its _therkos_ (governor) and the Tarvénian hosts pressed west.

Lyenrik bore the brunt of Vilérian occupation during the imperial era ([[lore-lowlandstaken|The Lowlands Taken]]), and its architecture reflects this: fortified manor houses, walled towns, and a network of watchtowers that served as an early-warning system against risings and, once the garrisons were driven out, were turned to face the coast ([[lore-tarvfallsawy|Tarvénia Falls Away]]). The families who keep the towers charge for the light. The occupation left a lasting mark on Liénriki culture. The kingdom's administrative traditions are more sophisticated than those of its neighbors, its legal codes more formalized, and its nobility more conscious of lineage and precedence—all legacies of Vilérian influence.

## The Crown and Its Court

The crown of Lyenrik descends to the king's eldest son, and in default of sons to his nearest male kinsman; a daughter carries a claim to her sons and holds none herself. The house of [Oltris]{.name data-type="affiliation/lineage"} has held it since the kingdom was founded at the Falling Away, and the present king, [[being-zenotholtr|Zenoth Oltris]], keeps his court in the king's hall at [[place-torvaleth|Torvaleth]]. His heir sits in the [Court of Pleas]{.name data-type="affiliation/governmental"} from his sixteenth year, to learn the kingdom's law where the kingdom's lords argue it; the present heir is the king's son [[being-zedmooltris|Zedmo Oltris]]. His council is made up of the Crown Councilors, a dozen great lords sworn to it, one of whom the king names Master of Commerce to keep the kingdom's trade and its dealings with Valthari; the present Master is [[being-hiltheratsol|Hilthera Tsoluregi]]. The question it argues most is the High Kingship of [[affiliation-kingdmtrvn|Tarvénia]]: King Zenoth means to stand when it next falls vacant, and every lord on his council has an opinion on what his support will cost the king.

Lyenrik governs through its courts. The kingdom is divided into sixteen districts, each under a Bailiff who holds its court, raises its watch and answers for its dues. A matter between neighbors goes first to the village and the lord of the manor; a matter the lord cannot settle, or one against the lord, goes to the bailiff's court; and a matter between lords, or an appeal from a bailiff, goes to the Court of Pleas at Torvaleth under the Master of the Pleas. Every one of these courts writes its judgments down, and the plea rolls at Torvaleth hold every case the kingdom has heard. A Liénriki lord who loses a case goes looking in the rolls for an older judgment that would have given it to him, and the _lozo_ (advocate) who knows his way through the rolls lives well in Torvaleth on the search.

The other book the court keeps is the [Roll of Houses]{.name data-type="lore"}, the written order of precedence of every noble house of Lyenrik. A house's place on it decides where its head sits at the king's table, who walks before whom at a feast, whose banner leads in the host and whose daughter is a fit match for whose son. The Keeper of the Roll of Houses hears the claims of houses that think they deserve a higher place, and a claim is won by records: a charter, a grant, a judgment of the old imperial courts. That last kind is the sore point. Many of the oldest places on the Roll were won under the Empire, by houses that took its offices, and the houses that refused them and were passed over have been trying to prove it for nearly two centuries.

## The Towers and the Host

The kingdom's defense rests on [[place-ithrathorga|Ithrathorga]], the chain of watchtowers down the [Thalsira]{.name data-type="place/feature"}, and on the host its lords raise. The Warden of the Towers commands the chain from the castle at [[place-bruthena|Bruthena]], and the Towerkeepers who hold each tower by inheritance keep its beacon lit and its watch kept. A fire on any tower calls out the kingdom.

The host is the lords' muster. Every lord who holds land of the crown owes the king a number of mounted men for the length of a campaign season, set down for his fee in the Marshal's roll, and the Marshal of Lyenrik calls the musters and commands in the field. The host of Lyenrik is the largest in Tarvénia, and the richest; it is also the slowest to gather, because its lords argue precedence at the muster before they argue anything else. When the High King calls the ban the Liénriki lords come with their full musters, and they expect the High King to remember that they did.

The cities have their own garrisons. [[place-ronetho|Ornetho]] is held for the crown by its Castellan, by custom a son or brother of the king and at present the king's brother [[being-hiltheroltr|Hilther Oltris]], and Bruthena by the Warden of the Towers.

## Current Situation {#present}

King [[being-zenotholtr|Zenoth Oltris]] means to stand at the next election of a High King of [[affiliation-kingdmtrvn|Tarvénia]], and the old High King, [[being-ularrekgarr|Ularrek Garrundeta]] of Asturath, is old. The lowland lords have begun sending their men up the road to [[place-lezkora|Lezkora]] one and two at a time, and the king has not said who is paying for the climb. The question the Crown Councilors argue most is what each lord's support will cost.

[[being-iltherozedim|Ilthero Zedimis]], the oldest of the Crown Councilors, keeps the courtesies that Lyenrik's claim turns on: those owed to the king of [[affiliation-kngdmstrth|Asturath]], who keeps the High King as his guest in the High Hall and holds the gate every elector climbs through, and those owed to the king of [[affiliation-kngdmglvrn|Galvaren]]. The Keeper of the Roll of Houses meanwhile hears the claims of houses that think they deserve a higher place on the Roll, and the houses passed over for refusing imperial offices are still trying to prove it.

On the plain the Towerkeepers keep their beacons lit and take the light-due. The crown of Lyenrik and the crown of Galvaren quarrel over the tolls on the one road between them, and each is the other's best customer.

:::secret

- **The terms.** The king's clerks have written the terms of the crown fair for the next election, so that every word is the old word and the keeping of them is Lyenrik's. Outside the king's own counsel the draft has been read by the Herald Emeritus, [[being-ervothotholm|Ervotho Tholmaris]], who brought the old king a copy, by the old king himself, and by [[being-kolsailthe|Kolsa Iltheris]], a clerk of the Court of Pleas at Torvaleth who copied it twice, refused a third copy and will swear to it ([[scenario-trmsnwrtng|The Terms in Writing]]).
- **The road.** [[being-hiltheratsol|Hilthera Tsoluregi]], the Master of Commerce, has had a road surveyed over [[place-leparrunpass|The Pass of Leparrun]] to the Élavendre border, and her factor asks the Biltzarrath for it as a toll-road for trade. She knows what her factor does not: the terms a High King swears allow the ban only against an enemy from outside Tarvénia, and a road a host can use would let a king's men into the highlands without asking ([[scenario-gftfrldrs|A Gift for the Elders]]).

:::

## Commerce and Currency {#commerce}

The Kingdom of Lyenrik uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through [[affiliation-danvar|the Danvar]]-member moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The kingdom is a post-imperial commonwealth member—it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

### The Occupation (about 60 to 458 AF)

About 60 AF the legions of the [[affiliation-vylarinmpr|Vilérian Empire]] took the central lowlands and held Lyenrik as an occupied march ([[lore-lowlandstaken|The Lowlands Taken]]). The lords were watched from a chain of watchtowers and walled towns rather than dispossessed. They built fortified manors, learned the Empire's law in its courts, and took from it a precedence that the Roll of Houses still keeps. Some took the Empire's offices and some refused them, and which houses did which is still disputed. The legion lost in [[lore-horngorgebtl|the Horn Gorge]] about 63 AF stopped the Empire at the foot of the mountains.

### The Falling Away (about 458 to 465 AF)

From about 458 AF, with the legions drawn north, the lowlands stopped paying the Empire. The mountain lords elected a High King at Lezkora to drive the garrisons out, and the Liénriki turned the Empire's watchtowers from the highlands to the coast ([[lore-tarvfallsawy|Tarvénia Falls Away]]). The kingdom of Lyenrik was founded in these years, and the house of Oltris has held its crown since.

### The Contested Crown (from about 525 AF)

[Estaril]{.name data-type="being/npc"} of Lyenrik held the High Kingship from about 525 AF, the first of several Liénriki High Kings, and the lords of Lyenrik have contested the crown at every election since. The High King has still most often been an Astúrathi lord, and the present one is.

### Reigns {#reigns}

The kings of Lyenrik as the histories name them. Where a king or a year is not recorded, the row says so.

| King                                | Reign                                                                                            | Source                              | Standing     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------- | ------------ |
| not recorded                        | the kings of the house of Oltris from the kingdom's founding, about 458 to 465 AF, before Zenoth | —                                   | not recorded |
| [[being-zenotholtr\|Zenoth Oltris]] | accession not recorded; reigns now                                                               | [[being-zenotholtr\|Zenoth Oltris]] | attested     |

## See Also {#see-also}

[[affiliation-kingdmtrvn|Kingdom of Tarvénia]]
: The loose overlord

[[place-tarvenirgn|Tarvénia Region]]
: Regional overview

[[place-leonrik|Lyenrik]]
: The land the kingdom holds

[[place-torvaleth|Torvaleth]]
: The capital and seat of the crown

[[place-ronetho|Ornetho]], [[place-enthara|Enthara]], [[place-bruthena|Bruthena]]
: The walled city at the foot of the mountains, the wine town and the castle town at the bridge

[[affiliation-kngdmstrth|Kingdom of Asturath]], [[affiliation-kngdmglvrn|Kingdom of Galvaren]]
: Sister kingdoms

[[affiliation-frctyvlthr|Free City of Valthari]], [[affiliation-frtrtryskrth|Free Territory of Eskarath]]
: Fellow Tarvenan regions
