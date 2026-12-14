---
shortcode: kingdmtrvn
name: {full: Kingdom of Tarvénia, tarv: [Tarvena]}
type: affiliation
subType: polity
description: "Loose confederation of fiercely independent petty kingdoms, city-states, and frontier territories held together by shared language and warrior culture—a political idea more than a unified state."
data:
  templatePriority: null
  english: {demonym: "Tarvenian", reading: "tar-VEE-nee-un"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      An elective crown over the three kingdoms: the lords who bring their own banners to the ban elect a High King in the High Hall at Lezkora, who calls the ban against an enemy from outside Tarvénia and judges between lords, with no standing army, no central bureaucracy and little revenue beyond his own estates.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          Cast out by a lord, a crown or a council of Tarvénia, and owed protection by none of them.
      - level: 1
        title: Unfree
        description: >-
          Bound to a lord's land, owing the lord labor and a share of the harvest, and unable to leave it without the lord's leave.
      - level: 2
        title: Freeman
        description: >-
          Free to hold land, trade and go where they will, and answerable to the courts of the lord, the crown or the town they live under.
      - level: 3
        title: Gentry
        description: >-
          Of a family of standing that holds no lordship and brings no banner of its own to the ban.
      - level: 4
        title: Knight
        description: >-
          Holding land of a lord or a king by mounted service, and riding to the ban under that lord's banner.
      - level: 5
        title: Lord
        description: >-
          Of a house that holds land in Asturath, Galvaren or Lyenrik and brings its own banner to the ban of Tarvénia. The head of the house has a place on the benches of the High Hall.
    offices:
      High King:
        description: >-
          Held by a Lord, elected in the High Hall at Lezkora by two voices in every three of the electors, and holding until death or until enough lords come up to Lezkora to put out the hearth and elect another. Swears the terms of the crown at the hall's oath stone: calls the ban only against an enemy from outside Tarvénia, judges between lords who bring him their quarrel, keeps the charter of the Free City of Valthari and the old arrangement with the Free Territory of Eskarath, and takes nothing from any lord's land that the terms do not allow.
        heldBy: 5
      Elector:
        description: >-
          Held by a Lord. A lord of Asturath, Galvaren or Lyenrik who brings his own banner to the ban and has his own place on the High Hall's benches. When the crown falls vacant he climbs to Lezkora with twelve sworn men, may name a candidate, and gives his voice aloud at the oath stone.
        heldBy: 5
      Keeper of the Hall:
        description: >-
          Held by a Freeman or above, appointed by the High King. Lives at the High Hall at Lezkora, keeps its benches, its roof, its hearth and the chest of its roll, opens it to the lords, and puts out the hearth when a High King dies.
        heldBy: 2
      Herald of the Crown:
        description: >-
          Held by a Freeman or above. Carries the crown's word to the lords, and rides to every lord with a seat in the High Hall when a High King dies.
        heldBy: 2
  seat: lezkora
  population: {actual: 3500000}
  territorial_population: {actual: 3500000}
  settlements:
    - settlement: Gandathor
      polity: affiliation-kingdmtrvn
      location: place-westernmrch
      type: village
      fortification: palisade
      stronghold: "tower"
      holder: "A baron of the Western March"
      population: {actual: 620}
      market: local
      notes: "Pass Tower. A valley village under a pass of the Western March, held from its baron's tower."
    - settlement: Oztunis
      polity: affiliation-kingdmtrvn
      location: place-westernmrch
      type: village
      fortification: none
      stronghold: "fortified manor"
      holder: "A baron of the Western March"
      population: {actual: 430}
      market: local
      notes: "Little Crag. A valley village under a crag, held from its baron's fortified house."
    - settlement: Galtsando
      polity: affiliation-kingdmtrvn
      location: place-westernmrch
      type: village
      fortification: palisade
      stronghold: "tower"
      holder: "A baron of the Western March"
      population: {actual: 350}
      market: local
      notes: "Meadow Pass. A valley village below the summer pastures the March fights over, whose palisade keeps out the raiders from the far side of the passes."
  economy: [lore-vylrncrncy, affiliation-danvar, affiliation-tevran]
  lore: [humanflk]
  parents: []
  relations:
    arldnpnthn: aligned
    kngdmstrth: aligned
    kngdmglvrn: aligned
    kingdmlnrk: aligned
    frctyvlthr: unaligned
    frtrtryskrth: unaligned
    vylarinmpr: nemesis
  packFolder: tarvenia
sohl: {system: {commonSkills: [tarvenlng]}}

# terran_analog: "Central Spain (including Andorra) and southeastern France up to the southern Alps—the senior of the four Tarvenan feudal kingdoms, holding the mountain heartland and the principal mountain passes."
---

## Overview {#overview}

The Kingdom of Tarvénia is less a unified state than a political idea—a loose confederation of fiercely independent petty kingdoms, city-states, and frontier territories held together by a shared language, a common warrior culture, and periodic external threats. The High King of Tarvénia claims sovereignty over all Tarvéni-speaking lands, but in practice each local lord, town council, and clan chief governs their own territory with minimal interference.

## Government

The High King is elected by a council of the major lords—a process that produces as much warfare as governance. The first election, about 460 AF, was held to drive out the Vilérian garrisons ([[lore-tarvfallsawy|Tarvénia Falls Away]]). The crown carries the right to call the ban (a general military levy) and to adjudicate disputes between lords, but the High King has no standing army, no central bureaucracy, and limited revenue beyond his own estates. Attempts to centralize power have historically ended with the ambitious king deposed, exiled, or dead.

The crown's officers are few. The Keeper of the Hall lives at [[place-lezkorahall|the High Hall]] at Lezkora, keeps it and its hearth, and opens it to the lords, and the crown's heralds carry the High King's word to them. The gate the electors climb through belongs to the [[affiliation-kngdmstrth|Kingdom of Asturath]], whose Warden of the Plateau Gate counts them through, and the hall's roll is kept by the [[affiliation-ordrsldwrd|Order of the Sealed Word]].

### Electing a High King

The High King is elected at [[place-lezkora|Lezkora]], in [[place-lezkorahall|the High Hall]] on the lip of its plateau, by every lord of the three kingdoms who brings his own banner to the ban of Tarvénia: the lords of Asturath, Galvaren and Lyenrik, about a hundred in all. An election has been over in a morning and has taken most of a summer, and it runs the same way every time.

1. **The hearth goes out.** When a High King dies, the Keeper of the Hall puts out the fire on the hall's hearth, and the crown's heralds ride to every lord who has a seat in the hall. The lords meet as soon as the plateau road is open, which after a winter death is not before late spring.
2. **The climb.** Each lord comes up to the plateau with twelve sworn men and no more, and the Warden of the Plateau Gate counts them through. The rest of a lord's following waits below at [[place-ardalis|Ardalis]]. The rule keeps any one lord from taking the plateau by force while the throne is empty, and it puts every elector inside a gate kept by the kingdom of Asturath.
3. **The naming.** On the first morning any lord may stand at the hall's oath stone and name a candidate, who must hold land and bring a banner to the ban. A lord may name himself.
4. **The voices.** Each lord in turn stands at the stone and names his choice aloud, and a brother of the [[affiliation-ordrsldwrd|Order of the Sealed Word]] writes it in the hall's roll. A candidate with two voices in every three is High King. If nobody has them, the lords go back into the city to bargain and return the next morning to vote again. Buying a lord's voice is ordinary and nobody hides it. A voice promised to one candidate and given to another is a broken word before witnesses, and the lord who breaks it answers for it in the hall.
5. **The terms.** The elected lord swears the terms of the crown at the stone: he calls the ban only against an enemy from outside Tarvénia, judges between lords who bring him their quarrel, keeps the charter of the [[affiliation-frctyvlthr|Free City of Valthari]] and the old arrangement with the [[affiliation-frtrtryskrth|Free Territory of Eskarath]], and takes nothing from any lord's land that the terms do not allow. Each lord then grips the new king's forearm and says the ban, the promise that his banner will come when it is called.
6. **The fire.** The new High King lights the hall's hearth with fire carried from the temple of [[affiliation-sacredforge|the Sacred Forge]] in the city, and the election is over.

The free city and the free territory have no voice in the hall. Valthari sends one of its councilors to hear the terms sworn, because its charter is one of them, and pays the new king the year's tribute; Eskarath sends the Speaker of its council for the same reason. A High King who breaks the terms is answered the way any lord who claims more than was agreed is answered, and the lords stop obeying him. If enough of them come up to Lezkora, they can put out the hearth and elect another, and the crown has been lost that way more than once.

Local governance varies wildly. Some territories are ruled by hereditary lords in fortified hilltop castles. Others are governed by town councils of merchants and master craftsmen. The councils of four such towns answer to the crown, [[affiliation-cncldrgls|Dúrgalis]] through the lord of its castle and [[affiliation-cnclhrthm|Herthema]], [[affiliation-cnclnbrls|Nebralis]] and [[affiliation-cnclthrgl|Thórgila]] directly. The mountain clans in the interior follow their own ancient customs and acknowledge the High King only when it suits them.

## Current Situation {#present}

The High King is old. The electors chose [[being-ularrekgarr|Ularrek Garrundeta]], a lord of Asturath's high valleys, because each of the greater candidates could block the others. He holds his court in the High Hall as the guest of the king of Asturath, [[being-alzemozold|Alzemo Zolduregi]], and passes through that king's gate. The king of Lyenrik, [[being-zenotholtr|Zenoth Oltris]], means to stand at the next election, and the lowland lords have begun sending their men up the road to Lezkora one and two at a time.

:::secret

- **The ledge.** The outer stone of the ledge beside the High King's chair in the High Hall has been worked with a chisel this spring, and [[being-hurdathol|Hurda Tholmaris]], the Keeper of the Hall, knows that one of the two High Kings who died on that ledge did not fall. Who worked the stone, and whether Ularrek knows, is the Game Master's to settle.
- **The terms in writing.** Zenoth Oltris's clerks have written the terms of the crown fair, so that every word is the old word and the keeping of them is Lyenrik's. The Herald Emeritus, [[being-ervothotholm|Ervotho Tholmaris]], brought the old king a copy and Ularrek has read it, and [[being-kolsailthe|Kolsa Iltheris]], a clerk of the Court of Pleas who copied it, will swear to it ([[scenario-whlhrthbrns|While the Hearth Burns]], [[scenario-trmsnwrtng|The Terms in Writing]]).

:::

## The Five Regions

The kingdom is divided into five semi-autonomous regions, each with its own government and character. All owe nominal allegiance to the High King, but in practice they run their own affairs and cooperate (or quarrel) as circumstances demand.

### The Three Kingdoms

[[affiliation-kngdmstrth|Kingdom of Asturath]]
: The mountainous heartland of Tarvénia, seat of the High King, and the spiritual core of Tarvenan independence. Asturath's mountain fortresses were never conquered by the [[affiliation-vylarinmpr|Vilérian Empire]], and the kingdom's lords consider themselves the truest heirs of the ancient Tarveni warrior tradition. The High King is traditionally (though not always) drawn from the Astúrathi nobility.

[[affiliation-kngdmglvrn|Kingdom of Galvaren]]
: The green, mist-shrouded south-western shore. Galvaren's people are seafarers, fishermen, and dreamers, with a reputation for mysticism that sits uneasily with mainstream Tarvenan skepticism of the arcane. The kingdom's fishing fleets are the largest in the western part of the [[place-ankrscntnnt|Ankaris Continent]], and its sailors are legendarily fearless—or foolhardy, depending on who you ask.

[[affiliation-kingdmlnrk|Kingdom of Lyenrik]]
: The largest and most fertile of the three kingdoms, occupying the central-southern lowlands. Lyenrik has the most conventional feudal structure, the richest farmland, and the largest population. Its lords are wealthier and more politically ambitious than their mountain and coastal counterparts, and Liénriki nobles have contested the High Kingship more often than anyone.

### The Free City

[[affiliation-frctyvlthr|Free City of Valthari]]
: A prosperous port city-state on the southern coast, governed by a council of merchant families. Valthari is the richest single settlement in Tarvénia and the kingdom's window onto the [[place-vylarianse|Vilérian Sea]] trade. The city jealously guards its independence, paying tribute to the High King in exchange for a charter that guarantees self-governance. Its merchant-captains and naval power give it political leverage far beyond its modest territory.

### The Free Territory

[[affiliation-frtrtryskrth|Free Territory of Eskarath]]
: The highland territory along the northern border with [[place-elavendre|Élavendre]], home to an ancient people who predate the Tarveni migration. The Eskárathi speak their own language alongside [[skill-tarvenlng|Tarveni]], maintain their own customs and legal traditions, and acknowledge the High King only in the loosest sense. They are fiercely independent even by Tarvenan standards—which is saying something.

### The Royal Cities

Two cities lie under none of the three kingdoms and hold their government by the High King's charter.

[[affiliation-cnclolvstr|Council of Ólvestra]]
: The chartered council of the merchant and moneylending houses of [[place-olvestria|Ólvestra]], the moneylenders' city behind the Twin Gate and the seat of the Order of the Sealed Word.

[[affiliation-tmplplthms|Temple City of Polthamis]]
: [[place-polthamis|Polthamis]], ruled by the prelate of the Great Temple of Árdavon and his chapter.

## Character

Tarvénia's culture prizes individual courage, personal honor, and independence above all else. The Tarvenan mercenary tradition is famous across Ankaris—Tarveni swordsmen and crossbowmen serve in armies from [[affiliation-vylarinmpr|Viléria]] to [[affiliation-cnfdrtntrzlnstts|Taruzel]], and mercenary service is considered an honorable career rather than a mark of desperation.

The Tarvenans are deeply skeptical of magic and of the [[affiliation-ordoarcanis|Thordimalon]] in particular. The Arcane Order maintains a few chapters in the larger cities but operates cautiously; mages who throw their weight around in Tarvénia tend to end up with a knife between their ribs. Folk healers, hedge witches, and village wise-women are tolerated and even respected, but institutionalized arcane power is viewed as just another form of tyranny.

## Commerce and Currency {#commerce}

The Kingdom of Tarvénia uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through [[affiliation-danvar|the Danvar]]-member moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The kingdom is a post-imperial commonwealth member—it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

### The Occupation (about 60 to 458 AF)

Between about 60 and 80 AF the legions of the [[affiliation-vylarinmpr|Vilérian Empire]] took Tarvénia's southern coast and central lowlands, made Valthari an imperial port and held Lyenrik as an occupied march ([[lore-lowlandstaken|The Lowlands Taken]]). The mountains of Asturath were never taken, and after the legion lost in [[lore-horngorgebtl|the Horn Gorge]] about 63 AF the Empire held the lowland approaches and left the mountains alone.

### The First High Kings (about 458 to 525 AF)

From about 458 AF the occupied lowlands stopped paying the Empire, and about 460 the mountain lords met at Lezkora and elected [Garvaneth]{.name data-type="being/npc"} of Asturath the first High King to drive the garrisons out ([[lore-tarvfallsawy|Tarvénia Falls Away]]). The garrisons were out within seven years. Garvaneth had no silver to pay the lords who had elected him, and he sold Valthari a charter of self-government for a yearly tribute. About 476 AF the second High King, [Mórezan]{.name data-type="being/npc"}, took a host down the western pass into Provénzia ([[lore-malnebris|The First Great Raid]]), and the High Kings and the lords of the Western March have gone down the passes every season the snow allows since ([[lore-summerwar|The Summer War]]).

### The Contested Crown (from about 525 AF)

The lords of Lyenrik have contested the crown more often than anyone, and [Estaril]{.name data-type="being/npc"} of Lyenrik held it from about 525 AF, the first of several Liénriki High Kings. The High King has still most often been an Astúrathi lord, and the present one is.

### The Present Reign (from about 629 AF)

About 629 AF the hearth of the High Hall went out, and the greater candidates, the king of Lyenrik, [[being-zenotholtr|Zenoth Oltris]], among them, could each block the others. The lords gave their voices instead to [[being-ularrekgarr|Ularrek Garrundeta]], an old lord of Asturath's high valleys, who swore the terms and lit the hearth ([[lore-ularrekelect|The Election of Ularrek]]). He holds the crown still, as the guest of the king of Asturath at Lezkora, and the next election is already being bought.

### Reigns {#reigns}

The High Kings as the histories name them. Every date is an "about". Where a High King or a year is not recorded, the row says so.

| High King                                 | Reign                                                                                                    | Source                                          | Standing     |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------ |
| Garvaneth of Asturath                     | elected about 460 AF, the first High King; end not recorded                                              | [[lore-tarvfallsawy\|Tarvénia Falls Away]]      | attested     |
| Mórezan                                   | the second High King, who took a host down the western pass about 476 AF; accession and end not recorded | [[lore-malnebris\|The First Great Raid]]        | attested     |
| not recorded                              | any High King after Mórezan and before about 525 AF                                                      | —                                               | not recorded |
| Estaril of Lyenrik                        | from about 525 AF, the first of several Liénriki High Kings; end not recorded                            | [[lore-hstryaureldia\|The History of Aureldia]] | attested     |
| not recorded                              | the High Kings after Estaril and before about 629 AF, several of them lords of Lyenrik                   | —                                               | not recorded |
| [[being-ularrekgarr\|Ularrek Garrundeta]] | from about 629 AF                                                                                        | [[lore-ularrekelect\|The Election of Ularrek]]  | attested     |

## See Also {#see-also}

[[place-tarvenirgn|Tarvénia Region]]
: Regional overview

[[affiliation-kngdmstrth|Kingdom of Asturath]], [[affiliation-kngdmglvrn|Kingdom of Galvaren]], [[affiliation-kingdmlnrk|Kingdom of Lyenrik]]
: The three kingdoms

[[affiliation-frctyvlthr|Free City of Valthari]]
: The city-state

[[affiliation-frtrtryskrth|Free Territory of Eskarath]]
: The highland free territory

[[affiliation-vylarinmpr|Vilérian Empire]]
: Former overlord (deeply resented)

[[affiliation-arldnpnthn|Aureldian]]
: Nominal state religion
