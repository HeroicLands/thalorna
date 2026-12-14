---
shortcode: kngdmglvrn
name: {full: Kingdom of Galvaren}
type: affiliation
subType: polity
description: "Green, mist-shrouded south-western shore of Tarvénia—seafaring kingdom of fishermen and dreamers, whose king sits at a Long Table with landed lords on one side and elected shipmasters on the other."
data:
  templatePriority: null
  english: {demonym: "Galvareni", reading: "gal-vuh-REN-ee"}
  epithet: null
  symbol: null
  governance:
    model: monarchy
    summary: >-
      Hereditary monarchy of the house of Ervothandis, governing through the Long Table, a royal council that seats the landed lords of the valleys by right and the shipmasters of the harbors by yearly election.
    ranks:
      - level: 0
        title: Outlaw
        description: >-
          Put out of the king's peace by his court: any man may refuse him shelter, and no court of the kingdom will hear him.
      - level: 1
        title: Bondman
        description: >-
          A tenant bound to a lord's valley land, owing the lord labor and a share of the harvest, and unable to leave the land or marry off it without the lord's leave.
      - level: 2
        title: Freeman
        description: >-
          Free to hold land, fish, trade and remove where he will, and answerable to the king's courts. Most freemen of the coast crew a boat on shares.
      - level: 3
        title: Shipmaster
        description: >-
          Master of a sea-going boat entered on a harbor's roll of masters, answerable for its crew and its dues, and entitled to vote in the harbor's election to the Long Table. The standing lasts while the boat sails each season.
      - level: 4
        title: Knight
        description: >-
          Holding land of a lord or of the crown for service in arms, owed in person and with a horse when the king or the High King calls the ban.
      - level: 5
        title: Lord
        description: >-
          Holding a valley lordship of the crown, with justice over its tenants and a seat at the Long Table by right of the lordship.
      - level: 6
        title: Prince of the Blood
        description: >-
          Of the royal house of Ervothandis by birth, standing above the lords in precedence and in claim to the crown.
      - level: 7
        title: Sovereign
        description: >-
          The crown of Galvaren, from which every other standing in the kingdom derives. Rules Galvaren, presides at the Long Table and answers to the High King of Tarvénia for the ban. The crown passes to the late king's eldest son, and failing sons to his eldest daughter.
    offices:
      Lord of the Table:
        description: >-
          Held by a Lord. One of the landed lords seated at the Long Table by right of a valley lordship.
        heldBy: 5
      Master of the Table:
        description: >-
          Held by a Shipmaster. One of the masters a harbor's roll elects each autumn to sit at the Long Table for a year: Durvolka elects three, Ulhera two, and each lesser harbor one.
        heldBy: 3
      Keeper of the Seal:
        description: >-
          Held by a Lord or a Knight of the king's choosing. Keeps the great seal, through which the king's writs, charters and grants of lordship are issued.
        heldBy: 4
      Keeper of the Salt:
        description: >-
          Held by a Shipmaster or a Knight of the king's choosing. Buys the kingdom's salt by sea from the south and sells it to the curing houses at the crown's price; the crown's richest revenue and its most resented office.
        heldBy: 3
      Master of the Fleet:
        description: >-
          Held by a Shipmaster. Commands the king's six galleys, and every fishing boat of the coast when the king calls the boats to war.
        heldBy: 3
      Marshal of the Ban:
        description: >-
          Held by a Lord. Musters the knights and freemen of the valleys and leads them when the High King calls the ban.
        heldBy: 5
      Warden of the Strand:
        description: >-
          Held by a Shipmaster. Holds the harbor of Durvolka for the king, collects its dues on hulls and catch, keeps its bell and harbor mouth, and judges the quarrels of the waterfront.
        heldBy: 3
      Harbor Reeve:
        description: >-
          Held by a Freeman or a Shipmaster. The king's officer in a harbor town other than Durvolka, who collects the dues on the catch, keeps the crown's salt store and sends the lamp-due to Ezkoba.
        heldBy: 2
      Warden of Wrecks:
        description: >-
          Held by a Knight. Claims for the crown what the sea brings ashore from a wreck whose owners are not living to claim it, and holds the inquest on a body the sea gives back.
        heldBy: 4
      Keeper of the Lamp:
        description: >-
          Held by a Freeman of Ezkoba. The senior of the six keepers of the Long Lamp, answerable to the crown for the lamp-due and the oil and to the town for the fire.
        heldBy: 2
  seat: durvolka
  population: {actual: 1000000}
  territorial_population: {actual: 1000000}
  settlements:
    - settlement: Korvolka
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: town
      fortification: minimal
      stronghold: null
      holder: affiliation-kngdmglvrn
      population: {actual: 2200}
      market: regional
      notes: "Cliff Harbor. A lesser harbor under a headland of bare rock, which elects one master to the Long Table and keeps the crown's salt store under its Harbor Reeve."
    - settlement: Palgorne
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: town
      fortification: minimal
      stronghold: null
      holder: affiliation-kngdmglvrn
      population: {actual: 1600}
      market: regional
      notes: "Oar Sea. A lesser harbor at the head of a drowned valley, whose herring boats work the inlet from late summer into winter."
    - settlement: Brazkalga
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: town
      fortification: minimal
      stronghold: null
      holder: affiliation-kngdmglvrn
      population: {actual: 1300}
      market: regional
      notes: "Storm Gate. A lesser harbor on a point open to the south-west gales, whose boats run for shelter up the inlet behind it."
    - settlement: Iltorne
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: town
      fortification: minimal
      stronghold: null
      holder: affiliation-kngdmglvrn
      population: {actual: 1100}
      market: regional
      notes: "White Sea. A lesser harbor behind a reef where the swell breaks white, whose boats take the tuna along the headlands in early summer."
    - settlement: Ulhersa
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: village
      fortification: none
      stronghold: null
      population: {actual: 420}
      market: local
      notes: "Fish Island. A fishing village in a cove behind a small island of seal rock."
    - settlement: Durkithra
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: village
      fortification: none
      stronghold: null
      population: {actual: 300}
      market: local
      notes: "Fog Lamp. A fishing village in a cove, where every house sets a lamp in its seaward window on the fog mornings."
    - settlement: Tsolnebra
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: village
      fortification: none
      stronghold: null
      holder: "A valley lord of Galvaren"
      population: {actual: 690}
      market: local
      notes: "Hay Valley. A valley village of hay meadows and cattle on the road from Durvolka over the hills to Lyenrik."
    - settlement: Kaldrenis
      polity: affiliation-kngdmglvrn
      location: place-galvaren
      type: village
      fortification: none
      stronghold: null
      holder: "A valley lord of Galvaren"
      population: {actual: 560}
      market: local
      notes: "Little Wood. A village of oats, rye and apple orchards where the forest opens, whose tenants owe their lord labor and a share of the harvest."
  economy: [lore-vylrncrncy, affiliation-danvar, affiliation-tevran]
  lore: [humanflk]
  parents: [kingdmtrvn]
  relations:
    arldnpnthn: aligned
    kingdmtrvn: aligned
    kngdmstrth: unaligned
    kingdmlnrk: rival
    vylarinmpr: nemesis
  packFolder: tarvenia
sohl: {system: {commonSkills: [tarvenlng]}}
---

Overlord
: [[affiliation-kingdmtrvn|Kingdom of Tarvénia]] (nominal)

Seat
: [[place-durvolka|Durvolka]]

Language
: Tarveni

Naming Convention
: [[skill-tarvenlng|Tarveni]]

Pantheon
: [[affiliation-arldnpnthn|Aureldian]], with the coast's [[affiliation-drownedroad|Drowned Road]] beside it

Government
: Hereditary monarchy with the Long Table, a council of landed lords and elected shipmasters

## Overview

The Kingdom of Galvaren holds the land of [[place-galvaren|Galvaren]], the fog-bound south-western shore of [[place-tarvenirgn|Tarvénia]]. It is a kingdom of fishermen governed half by fishermen: its king rules from the castle above the harbor of [[place-durvolka|Durvolka]], and he takes his counsel at a table where the shipmasters of the harbors sit facing the lords of the inland valleys. The Galváreni are seafarers, fishermen and storytellers, with a reputation for mysticism that sets them apart from the more pragmatic Tarvenans of the interior.

## The King and the Long Table

The crown belongs to the house of Ervothandis and passes to the late king's eldest son, or failing sons to his eldest daughter. The present king, [[being-ganothervo|Ganoth Ervothandis]], came to the throne in 632 AF. He owes the High King of Tarvénia his presence at an election and his levy when the ban is called, and he owes him nothing else. The office of Queen is held only when the crown has passed to a daughter, and it stands empty while a king reigns.

The king governs through the [Long Table]{.name data-type="affiliation/governmental"}, the royal council, which meets in the hall of the Headland at Durvolka four times a year and whenever the king summons it. The landed lords of the valleys sit along one side by right of their lordships. The shipmasters sit along the other, elected each autumn by the rolls of masters of the harbors: three from Durvolka, two from [[place-ulhera|Ulhera]], and one from each lesser harbor, about a dozen in all. A master keeps his seat for the year and stands again if he wants it.

The Table advises, and the king decides, but a king who decides against both sides of the Table at once seldom does it twice. The two sides want different things. The lords want the crown's attention for their valleys, its justice for their tenants and its peace with the [[affiliation-kingdmlnrk|Kingdom of Lyenrik]] for their cattle trade. The masters want a lower price for salt, a lighter due on the catch and a king who will send galleys against the pirates on the southern salt route. The king's own revenue comes from the masters' side of the Table: the dues on hulls and catch, the lamp-due, and above all the salt, which the crown buys by sea and sells to the curing houses at its own price. So the masters pay for the crown and the lords hold its land, and every king of Galvaren governs by keeping the two sides arguing with each other instead of with him.

## Officers of the Crown

The great officers hold their posts at the king's pleasure. The Keeper of the Seal issues the king's writs and charters. The Keeper of the Salt buys and sells the kingdom's salt, and is the most resented man on the coast. The Master of the Fleet commands the king's six galleys at Durvolka and, in war, every fishing boat the coast can put to sea. The Marshal of the Ban musters the valleys when the High King calls the ban, and a Galvaren levy is mostly valley freemen with spears and coastal men with crossbows and boat-axes.

On the coast the crown's officers are harbor officers. The Warden of the Strand holds Durvolka's harbor and judges its waterfront; a Harbor Reeve holds each lesser harbor for the king; the Warden of Wrecks claims for the crown what the sea brings ashore unclaimed; and the Keeper of the Lamp keeps the Long Lamp at [[place-ezkoba|Ezkoba]] on a due paid by every boat between Ezkoba and Durvolka. The Warden of Wrecks is the officer who most often quarrels with the harbor tellers of the Drowned Road, because a wreck's goods go to the crown only once its crew is counted dead, and the teller decides when that is.

## Character

Where the [[affiliation-kngdmstrth|Kingdom of Asturath]] looks inward to its mountains and Lyenrik to its fields, Galvaren looks outward to the sea. Galváreni sailors are legendarily fearless or foolhardy, by the account of whoever is telling it, and the kingdom produces a disproportionate number of the navigators, sea captains and explorers of the Vilérian Sea. Most of them learned their trade on an Ulhera cod boat, where a master's book of soundings, currents and landmarks lets him sail out of sight of land for days and find the same bank, or the same unknown island, again.

Its coast keeps the Drowned Road beside the pantheon's temples, and its courts take a widow's word from a harbor teller. The coast is crowded with standing stones, stone rings and passage graves older than the Tarveni migration, and the Drowned Road holds that the sea keeps its drowned, that they come home in the fog to those graves, and that a lamp in the seaward window shows them the door. Ghost stories and tales of drowned cities are taken more seriously here than anywhere else in Tarvénia, and the priests of the faiths of the [[affiliation-arldnpnthn|Aureldian Pantheon]] tolerate the coast's customs with varying degrees of patience. No other court in Tarvénia accepts a teller's calling-in as proof that a man is dead.

## Relations

Galvaren and Lyenrik are rivals and each other's best customers. Lyenrik's grain and cattle feed the coast, Galvaren's salt fish feeds Lyenrik's villages through the winter, and the two crowns quarrel every few years over the tolls on the one road between them. Galvaren depends on the southern coast for its salt, which makes the salt ships and the [[affiliation-frctyvlthr|Free City of Valthari]] that sells to them the kingdom's most important foreign concern. Asturath is distant and mountainous, and the two kingdoms have little trade and few quarrels.

## Current Situation {#present}

[[being-ganothervo|Ganoth Ervothandis]] has held the crown since 632 AF, and the Long Table is divided over salt. The Keeper of the Salt has raised the crown's price for the second year running, the curing-house mistresses of Durvolka's Strand have begun buying from a [[place-valthari|Valthari]] ship that anchors outside the bay at night, and [[being-korvaththal|Korvath Thaluris]] of [[place-ulhera|Ulhera]] is the loudest voice at the Table against the price. [[being-brazemabetsu|Brazema Betsuris]], the Master of the Fleet, wants her galleys sent against the pirates on the southern salt route, and the king, who is careful with the crown's money, has not given the order.

At [[place-ezkoba|Ezkoba]], [[being-nelmaular|Nelma Ularris]], the senior harbor teller of the [[affiliation-drownedroad|Drowned Road]], is failing and has not named who will keep the coast's rolls after her. The courts of the kingdom take a teller's calling-in as proof of death, so the choice of her successor is also a choice about who is a widow.

:::secret
The ship that anchors outside the bay at night sails from [[place-threskon|Threskon]] with the salt of the Reeve's own house, and the silver the curing-house mistresses pay for it is buying the herring crews' votes for [[being-tsalaornet|Tsala Ornetis]], who stands against the king's candidate for one of Durvolka's three seats at the Long Table. The house wants a harbor side strong enough to force the crown out of the salt trade, so that Valthari sells to the curing houses directly. Ganoth Ervothandis does not know that the crown's salt is the target ([[scenario-nghtshp|The Night Ship]]).
:::

## Commerce and Currency

The Kingdom of Galvaren uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through [[affiliation-danvar|the Danvar]]-member moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The Kingdom of Galvaren is a post-imperial commonwealth member—it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

### The Old Stones

The standing stones, stone rings and passage graves of the coast are older than the Tarveni migration, and nobody on the coast knows who raised them. The beliefs the coast built around them, that the drowned come home in the fog to the graves and that a lamp in the seaward window shows them the door, became the [[affiliation-drownedroad|Drowned Road]], which the coast has kept beside the temples of the [[affiliation-arldnpnthn|Aureldian Pantheon]] since.

### The Crown and the Table

The house of Ervothandis holds the crown, and it passes to the late king's eldest son, or failing sons to his eldest daughter. The Long Table puts the landed lords of the valleys on one side and the elected shipmasters of the harbors on the other, and every king of Galvaren has governed by keeping the two sides arguing with each other. When the occupied lowlands stopped paying the Empire and the mountain lords elected the first High King ([[lore-tarvfallsawy|Tarvénia Falls Away]]), the electors of the High King came to be the lords of the three kingdoms, and Galvaren owes an election its presence and the High King its levy when the ban is called.

### The Present Reign (from 632 AF)

Ganoth Ervothandis came to the throne in 632 AF. His reign has been a careful one, spent in keeping the crown solvent on the price of salt.

### Reigns {#reigns}

The kings of Galvaren as the histories name them. Where a king or a year is not recorded, the row says so.

| King                                     | Reign                                               | Source                                   | Standing     |
| ---------------------------------------- | --------------------------------------------------- | ---------------------------------------- | ------------ |
| not recorded                             | the kings of the house of Ervothandis before Ganoth | —                                        | not recorded |
| [[being-ganothervo\|Ganoth Ervothandis]] | from 632 AF                                         | [[being-ganothervo\|Ganoth Ervothandis]] | attested     |

## See Also

[[affiliation-kingdmtrvn|Kingdom of Tarvénia]]
: The loose overlord

[[place-tarvenirgn|Tarvénia Region]]
: Regional overview

[[place-galvaren|Galvaren]]
: The land the kingdom holds

[[place-durvolka|Durvolka]]
: The seat

[[affiliation-drownedroad|The Drowned Road]]
: The coast's folk faith and its harbor tellers

[[affiliation-kngdmstrth|Kingdom of Asturath]], [[affiliation-kingdmlnrk|Kingdom of Lyenrik]]
: Sister kingdoms

[[affiliation-frctyvlthr|Free City of Valthari]], [[affiliation-frtrtryskrth|Free Territory of Eskarath]]
: Fellow Tarvenan regions
