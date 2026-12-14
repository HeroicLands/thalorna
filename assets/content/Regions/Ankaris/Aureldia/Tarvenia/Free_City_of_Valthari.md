---
shortcode: frctyvlthr
name: {full: Free City of Valthari}
type: affiliation
subType: polity
description: "The free city-state of Tarvénia's sandy southern coast, governed by the merchant houses of the Konsezarath under a charter bought from the High King, the richest polity in Tarvénia and its window onto the Vilérian Sea trade."
data:
  templatePriority: null
  english: {demonym: "Valtharin", reading: "val-THAR-in"}
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      The Konsezarath, a council of the great merchant houses, governs the city and its coast under a royal charter bought with a yearly tribute to the High King, which guarantees its self-government, its own courts and freedom from feudal levies.
    ranks:
      - level: 0
        title: Struck from the Roll
        description: >-
          Struck from the city's roll for fraud against the city or treason to the charter: every contract the person holds is void, and the city's courts will not hear them.
      - level: 1
        title: Unfree
        description: >-
          Bound to a house or a master in service or debt-bondage, holding no property and unable to make a contract of their own.
      - level: 2
        title: Resident
        description: >-
          A _palvo_, living and laboring in the city under its protection without the freedom of it, and sent out of it for theft or violence.
      - level: 3
        title: Freeman of the City
        description: >-
          A _verosalo_, holding the freedom of the city: on its register, free to trade in its markets and to bring a case to its court at the Charter Hall.
      - level: 4
        title: Master of a Trade
        description: >-
          A Freeman enrolled as a master in one of the city's chartered trades, answerable to the trade for his work and his apprentices, and bound with it to raise militia for the walls.
    offices:
      First of the Council:
        description: >-
          Held by a Freeman of the City who holds a Councilor's seat, elected by the Konsezarath for a fixed term. Presides over the council, holds the city's seal and speaks for the city when the council has agreed what to say.
        heldBy: 3
      Chancellor:
        description: >-
          Held by a Freeman of the City who holds a Councilor's seat, named by the Konsezarath. Keeps the royal charter, the city's treaties and its letters in the charter room of the Charter Hall.
        heldBy: 3
      Treasurer:
        description: >-
          Held by a Freeman of the City who holds a Councilor's seat, named by the Konsezarath. Keeps the customs, the tolls and the loans the city raises against them.
        heldBy: 3
      Harbormaster:
        description: >-
          Held by a Freeman of the City, named by the Konsezarath. Keeps the port, its pilots and its wharves, and levies the dues on every hull that crosses the bar.
        heldBy: 3
      Master of the Mint:
        description: >-
          Held by a Freeman of the City, named by the Konsezarath. Keeps the coin struck in the city's name and the standard it is struck to.
        heldBy: 3
      Consul Abroad:
        description: >-
          Held by a Freeman of the City who is a House Factor, named by the Konsezarath. Keeps the city's seal in a foreign port, and settles there the trade disputes of the city's merchants.
        heldBy: 3
      Captain of the Watch:
        description: >-
          Held by a Freeman of the City, named by the Konsezarath. Commands the _zórala_, the watch that keeps the streets and the quays, and the militia the chartered trades raise for the walls.
        heldBy: 3
      Warden of the Weights:
        description: >-
          Held by a Freeman of the City, named by the Konsezarath. Keeps the standard measures and weights in the weighing room of the Charter Hall, fines short weight, false measure and debased coin, and forfeits the goods.
        heldBy: 3
      Guild Master:
        description: >-
          Held by a Master of a Trade, elected by the Masters of his trade. Speaks for the trade before the Konsezarath.
        heldBy: 4
      Arbitrator:
        description: >-
          Held by a Freeman of the City, sworn at the Charter Hall. Hears disputes between houses on the Arbitrators' bench under the commercial custom, and the Konsezarath enforces the ruling.
        heldBy: 3
      Reeve of Threskon:
        description: >-
          Held by a Freeman of the City who heads a house owning pans at Threskon, named by the Konsezarath each year. Governs the salt town for the city, keeps its order and takes its dues.
        heldBy: 3
      Councilor:
        description: >-
          A House Head sitting on the Konsezarath, by weight of the house behind him. Held by a Freeman of the City who heads a house.
        heldBy: 3
      House Head:
        description: >-
          The head of a merchant house, answerable for its capital and its name. A head of a house on the Roll of Great Houses votes for the seats of the Konsezarath. Held by a Freeman of the City.
        heldBy: 3
      House Factor:
        description: >-
          Managing the affairs of one of the merchant houses: its warehouses, its ships, its correspondents abroad. Held by a Freeman of the City.
        heldBy: 3
  seat: valthari
  population: {actual: 300000}
  territorial_population: {actual: 300000}
  settlements:
    - settlement: Iltothres
      polity: affiliation-frctyvlthr
      location: place-tarvenirgn
      type: village
      fortification: none
      stronghold: null
      holder: "The great houses of Valthari"
      population: {actual: 520}
      market: local
      notes: "White Salt. A village of panmen on the lagoon flats of the sandy southern coast, working pans that the great houses of Valthari own."
    - settlement: Tholnis
      polity: affiliation-frctyvlthr
      location: place-tarvenirgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 380}
      market: local
      notes: "Little Lake. A village of panmen beside a shallow lagoon behind the dunes, whose salt goes to Valthari's warehouses by cart."
    - settlement: Ulhemba
      polity: affiliation-frctyvlthr
      location: place-tarvenirgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 610}
      market: local
      notes: "Fish Square. A fishing village of the sandy coast whose boats are drawn up on the beach and whose catch goes by cart to Valthari."
    - settlement: Palgonis
      polity: affiliation-frctyvlthr
      location: place-tarvenirgn
      type: village
      fortification: none
      stronghold: null
      population: {actual: 290}
      market: local
      notes: "Little Oar. A fishing village among the dunes of the sandy coast, whose boats work the inshore water."
  economy: [affiliation-danvar, affiliation-tevran, lore-vylrncrncy]
  lore: [humanflk]
  parents: [kingdmtrvn]
  relations:
    arldnpnthn: aligned
    kingdmtrvn: aligned
    kingdmlnrk: unaligned
    vylarinmpr: unaligned
  packFolder: tarvenia
sohl: {system: {commonSkills: [tarvenlng]}}
---

Overlord
: [[affiliation-kingdmtrvn|Kingdom of Tarvénia]] (nominal; the city pays tribute for its charter of self-government)

Language
: [[skill-tarvenlng|Tarveni]], with [[skill-provnzlng|Provenzal]], [[skill-taruzelilng|Taruzeli]] and the harbor pidgin [[skill-valtarlng|Valtari]] widely spoken

Naming Convention
: [[skill-tarvenlng|Tarveni]]

Pantheon
: [[affiliation-arldnpnthn|Aureldian]]

Government
: the council of the great merchant houses, the [[affiliation-consejarath|Konsezarath]]

## Overview {#overview}

The Free City of Valthari is the [[place-tarvenirgn|Tarvénia Region]]'s great port: a wealthy, cosmopolitan city-state on the sandy southern coast where the [[place-vylarianse|Vilérian Sea]] trade meets the overland routes into the Tarvenan interior. Its government is the [[affiliation-consejarath|Konsezarath]], a council of the great merchant houses, which pays handsome tribute to the High King of [[affiliation-kingdmtrvn|Tarvénia]] for a charter guaranteeing its self-government, its own courts and its freedom from feudal levies. The first High King sold it the charter when he had no silver to pay the lords who elected him ([[lore-tarvfallsawy|Tarvénia Falls Away]]). The arrangement makes Valthari the richest single settlement in Tarvénia and the kingdom's commercial lifeline.

The Free City holds [[place-valthari|Valthari]] itself and the coast around it, with the salt town of [[place-threskon|Threskon]], about 300,000 people in all. The tension that defines it is the charter: bought from each High King in turn, it is only as safe as the next election.

## How It Is Ruled {#how-it-is-ruled}

The Konsezarath decides and the city's officers carry it out. The council is drawn from the dozen or so merchant dynasties that control the city's major trading houses, [[place-vlthrshpyrds|shipyards]] and banking operations; the heads of the houses on its Roll of Great Houses elect the councilors, and the councilors elect the First of the Council for a fixed term. Seats are fiercely contested, and Valthari politics runs on commercial alliances, marriage pacts and, occasionally, discreet assassination.

The council names the city's officers, each held from a standing in the city's register:

- **The Chancellor** keeps the charter itself, the treaties and the city's letters; **the Treasurer** keeps the customs, the tolls and the loans raised against them.
- **The Harbormaster** keeps the port, its pilots and its wharves, and levies the dues on every hull that crosses the bar.
- **The Master of the Mint** keeps the coin struck in the city's name, and **the Warden of the Weights** keeps the measures, coin and quality of the markets honest.
- **The Captain of the Watch** commands the _zórala_ (the watch of a free city) and the militia the guilds raise.
- **The Consuls Abroad** keep the city's seal in foreign ports for trade disputes there.
- **The Reeve of Threskon** governs the salt town for the city.

The Masters of a Trade elect their Guild Masters, who speak for the trades before the council. A man's standing is his place in the city's register, from the unfree and the residents (_palvo_) to the freemen, who hold the freedom of the city (_verosalo_), and the heads of the houses.

## Current Situation {#present}

The High King has not come down to his hall at [[place-lezkora|Lezkora]] for a month. When a High King dies, the next swears the terms of the crown, and the city's charter is one of them; Valthari sends a councilor to hear it sworn and pays the new king the year's tribute ([[affiliation-kingdmtrvn|Kingdom of Tarvénia]]). The Konsezarath is divided over whether to pay that and no more, or to back the lord most likely to win.

Closer to home, the seamen of the port refuse to sign on until the ship-owning houses raise the crew's share. The city's neighbors have their own grievances against its houses: the wine growers of [[place-enthara|Enthara]] are in debt to them, the King of Lyenrik will not let them dig a channel past the toll at [[place-bruthena|Bruthena]], and the crown of [[place-galvaren|Galvaren]] buys its salt from the city's coast and quarrels with its price ([[place-valthari|Valthari]], [[place-threskon|Threskon]]).

:::secret
One of the city's houses is playing its own game under the Konsezarath's argument. It holds the paper on the High King's own valley, bought from a steward who never told his lord, and means to spend it on the charter. Through the Reeve of [[place-threskon|Threskon]], who is of the same house, it sells salt to Durvolka's curing houses past the crown of Galvaren and buys the herring crews' votes with the silver. The Konsezarath knows none of it ([[scenario-whlhrthbrns|While the Hearth Burns]], [[scenario-nghtshp|The Night Ship]]).
:::

## Law {#law}

The charter gives the city its own courts, and they sit at [[place-charterhall|the Charter Hall]]. Disputes between houses go to the Arbitrators under the commercial custom, and the Konsezarath enforces their rulings. Every other case goes to the city's court in the same hall, and a foreigner's case is heard there like a freeman's.

- **Short weight, false measure or debased coin:** a fine set by the Warden of the Weights, and the goods forfeit.
- **Breach of a sworn contract:** restitution, and the Arbitrators' fee.
- **Theft or violence in the city:** a fine, the lash or the city's prison, and for a resident, expulsion.
- **Fraud against the city, or treason to the charter:** striking from the roll, which voids every contract the guilty man holds.

## Arms {#arms}

The city's charter frees it from the High King's levies, and it keeps its own forces. The city maintains a small but professional navy to protect its shipping lanes, and its marine soldiers are among the best-equipped troops in Tarvénia. The watch keeps the streets and the quays under the Captain of the Watch, and every chartered trade is bound to raise militia for the walls. In a war the houses hire: the companies that sign on in Valthari's hiring yards are the first the city calls on.

## Commerce and Currency {#commerce}

The Free City of Valthari uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through [[affiliation-danvar|the Danvar]]-member moneylenders chartered under [[affiliation-tevran|the Tevran Maldor]]. The city is a post-imperial commonwealth member: it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

Wine, olive oil, grain, wool and iron go out through the harbor; spices, silk, luxury goods and coin come in. The city's houses buy most of what [[place-leonrik|Lyenrik]] sells to the world, at prices Valthari sets, and Lyenrik pays the city's harbor dues on every cargo it ships.

## Faith {#faith}

The city keeps the faiths of the [[affiliation-arldnpnthn|Aureldian Pantheon]]. Its seamen keep the [[affiliation-pozeras|Faith of Pozeras]] of voyages and the [[affiliation-brazemas|Faith of Brazemas]] of storms, and the Taruzeli merchants keep their own temples in [[place-vlthrtrzlqrtr|the Taruzeli Quarter]].

## Holdings {#holdings}

- [[place-valthari|Valthari]], the city and its harbor, which the council governs directly.
- [[place-threskon|Threskon]], the salt town along the coast, governed by the Reeve of Threskon.

## History {#history}

The coast was imperial before it was free. The legions took the southern coast about 60 AF and made Valthari an imperial port ([[lore-lowlandstaken|The Lowlands Taken]]), and its harbor and its crowd of tongues became the city's fortune; the harbor pidgin [[skill-valtarlng|Valtari]] took its first fixed form on its quays. When the garrisons were driven out, about 458 to 465, the first High King found he had no silver to pay the lords who had elected him and sold the port a charter of self-government for a yearly tribute ([[lore-tarvfallsawy|Tarvénia Falls Away]]). The council of the merchant houses, the Konsezarath, has governed it ever since, and every High King since has sworn to keep the charter.

## Relations {#relations}

Valthari is everything the mountain lords of [[affiliation-kngdmstrth|Asturath]] distrust: wealthy, cosmopolitan and thoroughly mercantile. Culturally the city is more cosmopolitan than the rest of Tarvénia. Provenzal is widely spoken alongside Tarveni, Taruzeli merchants keep their own quarter, and the city's architecture blends Tarvenan stone-and-iron practicality with Provénzian elegance. The mountain lords consider Valthari soft and foreign-tainted; Valthari considers the mountain lords provincial and broke. Both assessments contain a grain of truth.

The city and [[affiliation-kingdmlnrk|Lyenrik]] depend on each other entirely and like each other very little: the city buys the lowlands' harvest, and Lyenrik's crown takes a toll on it at [[place-bruthena|Bruthena]]'s bridge. [[affiliation-kngdmglvrn|Galvaren]] buys its salt from the southern coast. Abroad, the city's best customers are the [[place-provenzrgn|Provénzia Region]] and the [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]], and Valthari is one of the ports where Aureldian and Midhalión traders meet on neutral ground.

## See Also {#see-also}

[[affiliation-consejarath|Konsezarath]]
: the council that governs the city

[[place-valthari|Valthari]]
: the city itself

[[place-threskon|Threskon]]
: the city's salt town

[[affiliation-kingdmtrvn|Kingdom of Tarvénia]]
: the loose overlord

[[place-tarvenirgn|Tarvénia Region]]
: regional overview

[[affiliation-kngdmstrth|Kingdom of Asturath]], [[affiliation-kngdmglvrn|Kingdom of Galvaren]], [[affiliation-kingdmlnrk|Kingdom of Lyenrik]]
: the three kingdoms

[[affiliation-frtrtryskrth|Free Territory of Eskarath]]
: fellow Tarvenan free polity

[[place-provenzrgn|Provénzia Region]], [[affiliation-cnfdrtntrzlnstts|Confederation of Taruzelian States]]
: major trading partners
